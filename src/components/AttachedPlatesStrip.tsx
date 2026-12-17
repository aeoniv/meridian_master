import { Image as ImageIcon, Maximize2 } from 'lucide-react';
import { useWorkspacePlates } from '../context/WorkspacePlatesContext';
import { PLATE_BY_ID, VisualPlateSpec } from '../data/meridianMastery/batch3VisualPlates';

interface AttachedPlatesStripProps {
  plateIds: string[];
  heading?: string;
  compact?: boolean;
}

function SingleAttachedPlateCard({
  spec,
  compact,
}: {
  spec: VisualPlateSpec;
  compact: boolean;
}) {
  const { resolvedPlates, getPlateImageUrl, openLightbox } = useWorkspacePlates();
  const resolved = resolvedPlates[spec.id];
  const imageUrl = getPlateImageUrl(spec.id);

  if (!resolved || !imageUrl) {
    return (
      <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between gap-2">
        <div className="space-y-1">
          <div className="text-[11px] font-mono text-[#78716C]">{spec.chapterRef}</div>
          <p className="text-xs font-semibold text-[#1C1917] leading-snug">{spec.title}</p>
          <p className="text-[11px] font-mono text-[#78716C] break-all">{spec.filename}</p>
        </div>
        <div className="pt-2 border-t border-[#E5E2DC] text-[11px] text-[#78716C]">
          Awaiting plate image in Visual Plates deck
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white border border-[#E5E2DC] overflow-hidden flex flex-col">
      <div
        className={`relative bg-[#FAF9F6] border-b border-[#E5E2DC] flex items-center justify-center overflow-hidden ${
          compact ? 'h-44' : 'h-56'
        }`}
      >
        <button
          type="button"
          onClick={() =>
            openLightbox({
              imageUrl,
              title: spec.title,
              subtitle: `${spec.chapterRef} · ${
                resolved.source === 'bundled' ? 'Bundled Plate' : 'Local Plate'
              }`,
              description: spec.description,
              filename: resolved.fileName,
            })
          }
          className="w-full h-full group relative cursor-zoom-in block"
          aria-label={`Inspect ${spec.title} full size`}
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
      </div>

      <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] font-mono text-[#0F766E]">{spec.chapterRef}</p>
          <p className="text-xs font-semibold text-[#1C1917] leading-snug mt-0.5">{spec.title}</p>
        </div>
        <p className="text-[11px] font-mono text-[#78716C] truncate pt-1">{resolved.fileName}</p>
      </div>
    </div>
  );
}

export function AttachedPlatesStrip({
  plateIds,
  heading = 'Referenced Triad Visual Plates',
  compact = false,
}: AttachedPlatesStripProps) {
  const { isLoadingPlates, resolvedPlates } = useWorkspacePlates();

  const specs = plateIds
    .map((id) => PLATE_BY_ID[id])
    .filter((s): s is VisualPlateSpec => Boolean(s));

  if (specs.length === 0) return null;

  const loadedCount = specs.filter((s) => Boolean(resolvedPlates[s.id])).length;

  return (
    <div className="bg-white border border-[#E5E2DC] rounded-2xl p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-[#0F766E] shrink-0" />
          <div>
            <h3 className="font-display text-sm sm:text-base font-semibold text-[#1C1917]">
              {heading}
            </h3>
            <p className="text-[11px] text-[#78716C] font-mono">
              {specs.map((s) => s.filename).join(' · ')}
            </p>
          </div>
        </div>
        {!isLoadingPlates && (
          <span className="text-xs font-mono text-[#0F766E] tabular-nums shrink-0">
            {loadedCount} / {specs.length} loaded
          </span>
        )}
      </div>

      {isLoadingPlates ? (
        <div className="h-24 rounded-xl bg-[#EFECE6] animate-pulse" />
      ) : (
        <div
          className={`grid grid-cols-1 ${
            specs.length === 2
              ? 'sm:grid-cols-2'
              : specs.length >= 3
              ? 'sm:grid-cols-2 lg:grid-cols-3'
              : ''
          } gap-4`}
        >
          {specs.map((spec) => (
            <SingleAttachedPlateCard key={spec.id} spec={spec} compact={compact} />
          ))}
        </div>
      )}
    </div>
  );
}
