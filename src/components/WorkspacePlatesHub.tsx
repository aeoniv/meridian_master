import { DragEvent, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FolderOpen,
  Image as ImageIcon,
  Maximize2,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  UnmatchedLocalImage,
  useWorkspacePlates,
} from '../context/WorkspacePlatesContext';
import {
  EXTENDED_HEXAGRAM_PLATES,
  TRIAD_DRIVE_FOLDER_NAME,
  TRIAD_VISUAL_PLATES,
  VisualPlateCategory,
  VisualPlateSpec,
} from '../data/meridianMastery/batch3VisualPlates';

type GalleryFilter =
  | 'all'
  | 'loaded'
  | VisualPlateCategory
  | 'unmatched'
  | 'extra-bundled';

function PlateGalleryCard({ spec }: { spec: VisualPlateSpec }) {
  const { resolvedPlates, getPlateImageUrl, openLightbox } = useWorkspacePlates();
  const resolved = resolvedPlates[spec.id];
  const imageUrl = getPlateImageUrl(spec.id);

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden flex flex-col">
      <div className="h-44 bg-[#FAF9F6] border-b border-[#E5E2DC] flex items-center justify-center overflow-hidden relative">
        {imageUrl && resolved ? (
          <button
            type="button"
            onClick={() =>
              openLightbox({
                imageUrl,
                title: spec.title,
                subtitle: `${spec.chapterRef} · ${
                  resolved.source === 'bundled' ? 'Bundled in App' : 'Saved Locally'
                }`,
                description: spec.description,
                filename: resolved.fileName,
              })
            }
            className="w-full h-full group relative cursor-zoom-in block"
          >
            <img
              src={imageUrl}
              alt={spec.title}
              className="w-full h-full object-contain bg-[#FAF9F6]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#1C1917]/80 text-white text-[11px] opacity-90 group-hover:opacity-100">
              <Maximize2 className="w-3 h-3" />
              Zoom
            </span>
          </button>
        ) : (
          <div className="p-4 text-center space-y-1">
            <ImageIcon className="w-5 h-5 text-[#A8A29E] mx-auto" />
            <p className="text-[11px] font-medium text-[#78716C]">Awaiting image file</p>
            <p className="text-[10px] font-mono text-[#A8A29E] break-all">{spec.filename}</p>
          </div>
        )}
      </div>

      <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
            <span className="text-[#0F766E]">{spec.chapterRef}</span>
            <span className={resolved ? 'text-[#0F766E] font-semibold' : 'text-[#A8A29E]'}>
              {resolved ? (resolved.source === 'bundled' ? 'Bundled' : 'Loaded') : 'Pending'}
            </span>
          </div>
          <h4 className="text-xs font-semibold text-[#1C1917] leading-snug mt-0.5">
            {spec.title}
          </h4>
          <p className="text-[11px] text-[#57534E] leading-relaxed mt-1 line-clamp-2">
            {spec.description}
          </p>
        </div>
        <p className="text-[10px] font-mono text-[#78716C] truncate pt-1 border-t border-[#F0EDE8]">
          {resolved?.fileName ?? spec.filename}
        </p>
      </div>
    </div>
  );
}

function UnmatchedUploadCard({
  item,
  missingPlates,
}: {
  item: UnmatchedLocalImage;
  missingPlates: VisualPlateSpec[];
}) {
  const { assignLocalImageToPlate, openLightbox } = useWorkspacePlates();
  const [selectedPlateId, setSelectedPlateId] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAssign = async () => {
    if (!selectedPlateId) return;
    setSaving(true);
    try {
      await assignLocalImageToPlate(selectedPlateId, item.id);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden flex flex-col">
      <button
        type="button"
        onClick={() =>
          openLightbox({
            imageUrl: item.previewUrl,
            title: item.fileName,
            subtitle: 'Uploaded local image',
            filename: item.fileName,
          })
        }
        className="h-44 bg-[#FAF9F6] border-b border-[#E5E2DC] cursor-zoom-in block w-full"
      >
        <img
          src={item.previewUrl}
          alt={item.fileName}
          className="w-full h-full object-contain bg-[#FAF9F6]"
        />
      </button>
      <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-xs font-mono font-medium text-[#1C1917] truncate">{item.fileName}</p>
          <p className="text-[11px] text-[#78716C] mt-0.5">Assign to a Triad plate slot</p>
        </div>
        {missingPlates.length > 0 && (
          <div className="pt-2 border-t border-[#F0EDE8] flex items-center gap-1.5">
            <select
              value={selectedPlateId}
              onChange={(e) => setSelectedPlateId(e.target.value)}
              aria-label={`Assign ${item.fileName} to a Triad plate slot`}
              className="flex-1 min-w-0 px-2 py-1 text-[11px] bg-[#FAF9F6] border border-[#E5E2DC] rounded-md text-[#1C1917] focus:outline-none focus:border-[#0F766E]"
            >
              <option value="">Select plate slot…</option>
              {missingPlates.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.chapterRef} · {p.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!selectedPlateId || saving}
              onClick={() => void handleAssign()}
              className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#0F766E] text-white hover:bg-[#115E59] disabled:opacity-40 cursor-pointer shrink-0"
            >
              {saving ? 'Saving…' : 'Assign'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function WorkspacePlatesHub() {
  const {
    isLoadingPlates,
    resolvedPlates,
    bundledCount,
    localImportedCount,
    totalLoadedCount,
    unmatchedLocalImages,
    extraBundledImages,
    importNotice,
    isImportingLocal,
    importLocalFiles,
    clearLocalImportedPlates,
    openLightbox,
  } = useWorkspacePlates();

  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [search, setSearch] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const folderInputRef = useRef<HTMLInputElement | null>(null);

  const totalCanonical = TRIAD_VISUAL_PLATES.length;
  const extendedFoundPlates = useMemo(
    () => EXTENDED_HEXAGRAM_PLATES.filter((p) => Boolean(resolvedPlates[p.id])),
    [resolvedPlates]
  );

  const missingPlates = useMemo(
    () => TRIAD_VISUAL_PLATES.filter((p) => !resolvedPlates[p.id]),
    [resolvedPlates]
  );

  const filteredPlates = useMemo(() => {
    const q = search.trim().toLowerCase();
    const baseList =
      filter === 'extended-hex-card'
        ? extendedFoundPlates
        : filter === 'loaded'
        ? [...TRIAD_VISUAL_PLATES, ...extendedFoundPlates]
        : TRIAD_VISUAL_PLATES;

    return baseList.filter((p) => {
      if (filter === 'loaded' && !resolvedPlates[p.id]) return false;
      if (
        filter !== 'all' &&
        filter !== 'loaded' &&
        filter !== 'unmatched' &&
        filter !== 'extra-bundled' &&
        filter !== 'extended-hex-card' &&
        p.category !== filter
      ) {
        return false;
      }
      if (!q) return true;
      return `${p.title} ${p.filename} ${p.chapterRef} ${p.description}`
        .toLowerCase()
        .includes(q);
    });
  }, [filter, search, resolvedPlates, extendedFoundPlates]);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      void importLocalFiles(e.dataTransfer.files);
    }
  };

  if (isLoadingPlates) {
    return (
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-8 space-y-4">
        <div className="h-6 w-56 rounded bg-[#EFECE6] animate-pulse" />
        <div className="h-28 rounded-xl bg-[#EFECE6] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Zero-Login Visual Plate Deck Header & Local Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`bg-white border rounded-2xl p-5 space-y-4 transition-colors ${
          isDragging ? 'border-[#0F766E] bg-[#F0FDFA]/50' : 'border-[#E5E2DC]'
        }`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#0F766E]">
              <span className="font-semibold tabular-nums">
                {totalLoadedCount} / {totalCanonical} Triad Visual Plates Loaded
              </span>
              {bundledCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{bundledCount} bundled in app</span>
                </>
              )}
              {localImportedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{localImportedCount} saved locally</span>
                </>
              )}
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">
              No login required. Drop image files here or select your downloaded{' '}
              <span className="font-mono text-[#1C1917]">{TRIAD_DRIVE_FOLDER_NAME}</span> folder to
              attach all 52 referenced Blueprint plates (plus any extra 64-hexagram cards) directly
              inside the app.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void importLocalFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <input
              ref={folderInputRef}
              type="file"
              accept="image/*"
              multiple
              {...({ webkitdirectory: '', directory: '' } as Record<string, string>)}
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void importLocalFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />

            <button
              type="button"
              disabled={isImportingLocal}
              onClick={() => folderInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] disabled:opacity-50 cursor-pointer"
            >
              <FolderOpen className="w-3.5 h-3.5" />
              {isImportingLocal ? 'Loading…' : 'Load Plate Folder'}
            </button>
            <button
              type="button"
              disabled={isImportingLocal}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#1C1917] hover:border-[#0F766E] hover:text-[#0F766E] disabled:opacity-50 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Select Images
            </button>

            {localImportedCount > 0 &&
              (confirmClear ? (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#FECACA] bg-[#FEF2F2] text-xs">
                  <span className="text-[#991B1B] font-medium">Clear local?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmClear(false);
                      void clearLocalImportedPlates();
                    }}
                    className="px-2 py-0.5 rounded bg-[#991B1B] text-white font-medium cursor-pointer"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="px-2 py-0.5 rounded border border-[#E5E2DC] bg-white text-[#57534E] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-white text-[#78716C] hover:text-[#991B1B] hover:border-[#FECACA] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear Local
                </button>
              ))}
          </div>
        </div>

        {importNotice && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center gap-2 text-xs text-[#115E59]">
            <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0" />
            <span>{importNotice}</span>
          </div>
        )}
      </div>

      {/* Filter & Search Bar + Complete 52-Plate Gallery */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-5 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `All ${totalCanonical} Referenced` },
                { id: 'loaded', label: `Loaded (${totalLoadedCount})` },
                { id: 'chapter-plate', label: 'Plates 1–3' },
                { id: 'mo-pai-deck', label: 'Mo Pai (5)' },
                { id: 'celestial-12-phase', label: '12-Phase Deck' },
                { id: 'empirical-overlay', label: 'Overlays 1–3' },
                { id: 'system-reference', label: 'Plates 10A–10E' },
                { id: 'hexagram-card', label: '20 Hex Cards' },
                { id: 'appendix-telemetry', label: 'Appendix A (4)' },
                ...(extendedFoundPlates.length > 0
                  ? [
                      {
                        id: 'extended-hex-card' as const,
                        label: `Extended Deck (${extendedFoundPlates.length})`,
                      },
                    ]
                  : []),
                ...(extraBundledImages.length > 0
                  ? [
                      {
                        id: 'extra-bundled' as const,
                        label: `Additional Plates (${extraBundledImages.length})`,
                      },
                    ]
                  : []),
                ...(unmatchedLocalImages.length > 0
                  ? [
                      {
                        id: 'unmatched' as const,
                        label: `Unmatched Uploads (${unmatchedLocalImages.length})`,
                      },
                    ]
                  : []),
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#1C1917] border-[#1C1917] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filter !== 'unmatched' && filter !== 'extra-bundled' && (
            <div className="relative w-full lg:w-64">
              <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by plate name or chapter…"
                className="w-full pl-8 pr-3 py-1.5 text-xs bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          )}
        </div>

        {filter === 'unmatched' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unmatchedLocalImages.map((item) => (
              <UnmatchedUploadCard key={item.id} item={item} missingPlates={missingPlates} />
            ))}
          </div>
        ) : filter === 'extra-bundled' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {extraBundledImages.map((img) => (
              <div
                key={img.fileName}
                className="bg-white border border-[#E5E2DC] rounded-xl overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    openLightbox({
                      imageUrl: img.url,
                      title: img.fileName,
                      subtitle: 'Bundled visual plate',
                      filename: img.fileName,
                    })
                  }
                  className="h-44 bg-[#FAF9F6] border-b border-[#E5E2DC] cursor-zoom-in block w-full"
                >
                  <img
                    src={img.url}
                    alt={img.fileName}
                    className="w-full h-full object-contain bg-[#FAF9F6]"
                  />
                </button>
                <div className="p-3">
                  <p className="text-xs font-mono font-medium text-[#1C1917] truncate">
                    {img.fileName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : filteredPlates.length === 0 ? (
          <div className="p-8 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] text-center space-y-1.5">
            <FolderOpen className="w-6 h-6 text-[#A8A29E] mx-auto" />
            <p className="text-sm font-semibold text-[#1C1917]">No visual plates match this filter</p>
            <p className="text-xs text-[#57534E]">
              {filter === 'loaded'
                ? 'No plate images are loaded yet. Drop images above or share a public Drive link so they can be bundled permanently into the app.'
                : 'Try clearing your search query or switching categories.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPlates.map((spec) => (
              <PlateGalleryCard key={spec.id} spec={spec} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
