import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { X } from 'lucide-react';
import { matchFilenameToPlate } from '../data/meridianMastery/batch3VisualPlates';
import {
  clearAllImportedPlates,
  loadAllImportedPlates,
  saveImportedPlate,
} from '../services/localPlateVault';

export interface LightboxPlate {
  imageUrl: string;
  title: string;
  subtitle?: string;
  description?: string;
  filename?: string;
}

export interface ResolvedPlateAsset {
  plateId: string;
  source: 'bundled' | 'local';
  fileName: string;
  imageUrl: string;
  importedAt?: number;
}

export interface UnmatchedLocalImage {
  id: string;
  fileName: string;
  previewUrl: string;
  file: File;
}

interface WorkspacePlatesContextValue {
  isLoadingPlates: boolean;
  resolvedPlates: Record<string, ResolvedPlateAsset>;
  bundledCount: number;
  localImportedCount: number;
  totalLoadedCount: number;
  unmatchedLocalImages: UnmatchedLocalImage[];
  extraBundledImages: Array<{ fileName: string; url: string }>;
  importNotice: string | null;
  isImportingLocal: boolean;

  getPlateImageUrl: (plateId: string) => string | undefined;
  refreshBundledPlates: () => Promise<void>;
  importLocalFiles: (files: FileList | File[]) => Promise<void>;
  assignLocalImageToPlate: (plateId: string, itemId: string) => Promise<void>;
  clearLocalImportedPlates: () => Promise<void>;
  openLightbox: (item: LightboxPlate) => void;
}

const WorkspacePlatesContext = createContext<WorkspacePlatesContextValue | null>(null);

const IMAGE_FILE_RE = /\.(jpg|jpeg|png|webp|gif|svg)$/i;

export function WorkspacePlatesProvider({ children }: { children: ReactNode }) {
  const [isLoadingPlates, setIsLoadingPlates] = useState(true);
  const [bundledPlates, setBundledPlates] = useState<Record<string, ResolvedPlateAsset>>({});
  const [extraBundledImages, setExtraBundledImages] = useState<
    Array<{ fileName: string; url: string }>
  >([]);
  const [localPlates, setLocalPlates] = useState<Record<string, ResolvedPlateAsset>>({});
  const [unmatchedLocalImages, setUnmatchedLocalImages] = useState<UnmatchedLocalImage[]>([]);
  const [importNotice, setImportNotice] = useState<string | null>(null);
  const [isImportingLocal, setIsImportingLocal] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxPlate | null>(null);

  const localBlobUrlsRef = useRef<Record<string, string>>({});
  const unmatchedBlobUrlsRef = useRef<Record<string, string>>({});

  const revokeLocalBlobs = useCallback(() => {
    for (const url of Object.values(localBlobUrlsRef.current)) {
      URL.revokeObjectURL(url);
    }
    localBlobUrlsRef.current = {};
  }, []);

  const revokeUnmatchedBlobs = useCallback(() => {
    for (const url of Object.values(unmatchedBlobUrlsRef.current)) {
      URL.revokeObjectURL(url);
    }
    unmatchedBlobUrlsRef.current = {};
  }, []);

  const fetchBundledPlates = useCallback(async () => {
    try {
      const res = await fetch('/api/plates');
      if (!res.ok) return;
      const data = (await res.json()) as { files?: Array<{ fileName: string; url: string }> };
      const files = Array.isArray(data.files) ? data.files : [];

      const matched: Record<string, ResolvedPlateAsset> = {};
      const extra: Array<{ fileName: string; url: string }> = [];

      for (const f of files) {
        const spec = matchFilenameToPlate(f.fileName);
        if (spec) {
          if (!matched[spec.id]) {
            matched[spec.id] = {
              plateId: spec.id,
              source: 'bundled',
              fileName: f.fileName,
              imageUrl: f.url,
            };
          }
        } else {
          extra.push(f);
        }
      }

      setBundledPlates(matched);
      setExtraBundledImages(extra);
    } catch (err) {
      console.warn('Could not fetch bundled plates list:', err);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    const hydrate = async () => {
      try {
        const [, storedRecords] = await Promise.all([
          fetchBundledPlates(),
          loadAllImportedPlates(),
        ]);

        if (cancelled) return;

        const nextLocal: Record<string, ResolvedPlateAsset> = {};
        const nextUrls: Record<string, string> = {};

        for (const rec of storedRecords) {
          const objectUrl = URL.createObjectURL(rec.blob);
          nextUrls[rec.plateId] = objectUrl;
          nextLocal[rec.plateId] = {
            plateId: rec.plateId,
            source: 'local',
            fileName: rec.fileName,
            imageUrl: objectUrl,
            importedAt: rec.importedAt,
          };
        }

        localBlobUrlsRef.current = nextUrls;
        setLocalPlates(nextLocal);
      } finally {
        if (!cancelled) setIsLoadingPlates(false);
      }
    };

    void hydrate();

    return () => {
      cancelled = true;
      revokeLocalBlobs();
      revokeUnmatchedBlobs();
    };
  }, [fetchBundledPlates, revokeLocalBlobs, revokeUnmatchedBlobs]);

  const persistLocalPlate = useCallback(async (plateId: string, file: File) => {
    const importedAt = Date.now();
    await saveImportedPlate({
      plateId,
      fileName: file.name,
      mimeType: file.type || 'image/jpeg',
      blob: file,
      source: 'local',
      importedAt,
    });

    const prevUrl = localBlobUrlsRef.current[plateId];
    if (prevUrl) {
      URL.revokeObjectURL(prevUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    localBlobUrlsRef.current[plateId] = nextUrl;

    setLocalPlates((prev) => ({
      ...prev,
      [plateId]: {
        plateId,
        source: 'local',
        fileName: file.name,
        imageUrl: nextUrl,
        importedAt,
      },
    }));
  }, []);

  const importLocalFiles = useCallback(
    async (fileInput: FileList | File[]) => {
      const files = Array.from(fileInput).filter(
        (f) => f.type.startsWith('image/') || IMAGE_FILE_RE.test(f.name)
      );
      if (files.length === 0) {
        setImportNotice('No image files (.jpg, .png, .webp, .svg) were found in your selection.');
        return;
      }

      setIsImportingLocal(true);
      setImportNotice(null);

      let matchedCount = 0;
      const newlyUnmatched: UnmatchedLocalImage[] = [];

      try {
        for (const file of files) {
          const spec = matchFilenameToPlate(file.name);
          if (spec) {
            await persistLocalPlate(spec.id, file);
            matchedCount++;
          } else {
            const id = `unmatched-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            const previewUrl = URL.createObjectURL(file);
            unmatchedBlobUrlsRef.current[id] = previewUrl;
            newlyUnmatched.push({
              id,
              fileName: file.name,
              previewUrl,
              file,
            });
          }
        }

        if (newlyUnmatched.length > 0) {
          setUnmatchedLocalImages((prev) => [...newlyUnmatched, ...prev]);
        }

        if (matchedCount > 0 && newlyUnmatched.length > 0) {
          setImportNotice(
            `Loaded ${matchedCount} matching plate${matchedCount === 1 ? '' : 's'} into the app (${newlyUnmatched.length} custom-named image${newlyUnmatched.length === 1 ? '' : 's'} ready to assign below).`
          );
        } else if (matchedCount > 0) {
          setImportNotice(
            `Loaded ${matchedCount} Triad visual plate${matchedCount === 1 ? '' : 's'} into the app.`
          );
        } else {
          setImportNotice(
            `Found ${newlyUnmatched.length} image${newlyUnmatched.length === 1 ? '' : 's'} with custom filenames — open "Unmatched Uploads" below to assign them to any plate slot.`
          );
        }
      } finally {
        setIsImportingLocal(false);
      }
    },
    [persistLocalPlate]
  );

  const assignLocalImageToPlate = useCallback(
    async (plateId: string, itemId: string) => {
      const target = unmatchedLocalImages.find((item) => item.id === itemId);
      if (!target) return;
      await persistLocalPlate(plateId, target.file);
      const oldPreview = unmatchedBlobUrlsRef.current[itemId];
      if (oldPreview) {
        URL.revokeObjectURL(oldPreview);
        delete unmatchedBlobUrlsRef.current[itemId];
      }
      setUnmatchedLocalImages((prev) => prev.filter((item) => item.id !== itemId));
    },
    [unmatchedLocalImages, persistLocalPlate]
  );

  const clearLocalImportedPlates = useCallback(async () => {
    await clearAllImportedPlates();
    revokeLocalBlobs();
    setLocalPlates({});
    setImportNotice('Cleared browser-saved local uploads.');
  }, [revokeLocalBlobs]);

  // Bundled app plates (/public/plates) take precedence if present, supplemented by local browser vault
  const resolvedPlates = useMemo<Record<string, ResolvedPlateAsset>>(
    () => ({
      ...localPlates,
      ...bundledPlates,
    }),
    [localPlates, bundledPlates]
  );

  const bundledCount = Object.keys(bundledPlates).length;
  const localImportedCount = Object.keys(localPlates).length;
  const totalLoadedCount = Object.keys(resolvedPlates).length;

  const getPlateImageUrl = useCallback(
    (plateId: string): string | undefined => resolvedPlates[plateId]?.imageUrl,
    [resolvedPlates]
  );

  return (
    <WorkspacePlatesContext.Provider
      value={{
        isLoadingPlates,
        resolvedPlates,
        bundledCount,
        localImportedCount,
        totalLoadedCount,
        unmatchedLocalImages,
        extraBundledImages,
        importNotice,
        isImportingLocal,
        getPlateImageUrl,
        refreshBundledPlates: fetchBundledPlates,
        importLocalFiles,
        assignLocalImageToPlate,
        clearLocalImportedPlates,
        openLightbox: setLightboxItem,
      }}
    >
      {children}

      {/* Full-Resolution Archival Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-white border-b border-[#E5E2DC] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#1C1917] truncate">
                  {lightboxItem.title}
                </h3>
                {lightboxItem.subtitle && (
                  <p className="text-xs font-mono text-[#78716C] truncate">
                    {lightboxItem.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-lg border border-[#E5E2DC] bg-white text-[#57534E] hover:text-[#1C1917] cursor-pointer shrink-0"
                aria-label="Close plate preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#1C1917]/5 flex items-center justify-center">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="max-w-full max-h-[68vh] object-contain rounded-lg border border-[#E5E2DC] bg-white"
              />
            </div>

            {(lightboxItem.description || lightboxItem.filename) && (
              <div className="px-5 py-3 bg-white border-t border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <p className="text-[#44403C] leading-relaxed">{lightboxItem.description}</p>
                {lightboxItem.filename && (
                  <span className="font-mono text-[#78716C] shrink-0">
                    {lightboxItem.filename}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </WorkspacePlatesContext.Provider>
  );
}

export function useWorkspacePlates() {
  const ctx = useContext(WorkspacePlatesContext);
  if (!ctx) {
    throw new Error('useWorkspacePlates must be used within WorkspacePlatesProvider');
  }
  return ctx;
}
