import { useMemo, useState } from 'react';
import { AlertTriangle, Ban, MapPin, Search, Sparkles } from 'lucide-react';
import { ACUPOINTS, MERIDIAN_CATALOG } from '../data/meridianMastery/acupoints';
import { parsePointToAtlasTarget } from '../data/meridianMastery/batch3Hexagrams';
import { ELEMENT_BY_ID } from '../data/meridianMastery/foundations';
import { AcupointEntry, MeridianCode } from '../types/meridian';
import { WhoNeuroDosingPanel } from './WhoNeuroDosingPanel';

interface AcupointAtlasProps {
  initialMeridian?: MeridianCode | 'ALL';
  initialSearch?: string;
}

const CATEGORY_FILTERS = [
  'All Categories',
  'Yuan-Source',
  'He-Sea',
  'Luo-Connecting',
  'Jing-Well',
  'Back-Shu',
  'Front-Mu',
  'Confluent',
] as const;

export function AcupointAtlas({
  initialMeridian = 'ALL',
  initialSearch = '',
}: AcupointAtlasProps) {
  const [subView, setSubView] = useState<'atlas' | 'distal-6-line' | 'who-neuro'>('atlas');
  const [selectedMeridian, setSelectedMeridian] = useState<MeridianCode | 'ALL'>(initialMeridian);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [focusOnly, setFocusOnly] = useState(false);
  const [contraindicatedOnly, setContraindicatedOnly] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('All Categories');
  const [selectedPointCode, setSelectedPointCode] = useState<string>(
    initialSearch || 'ST 36'
  );

  const handleSelectDistalPoint = (rawCode: string) => {
    const parsed = parsePointToAtlasTarget(rawCode);
    setSelectedMeridian(parsed.meridian);
    setSearchQuery(parsed.pointCode);
    setSelectedPointCode(parsed.pointCode);
    setFocusOnly(false);
    setContraindicatedOnly(false);
    setCategoryFilter('All Categories');
    setSubView('atlas');
  };

  const filteredPoints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ACUPOINTS.filter((pt) => {
      if (selectedMeridian !== 'ALL' && pt.meridian !== selectedMeridian) return false;
      if (focusOnly && !pt.isMeredithFocus) return false;
      if (contraindicatedOnly && !pt.pregnancyContraindicated && !pt.noNeedling) return false;
      if (categoryFilter !== 'All Categories') {
        const matchesCat = pt.categories.some((c) =>
          c.toLowerCase().includes(categoryFilter.toLowerCase())
        );
        if (!matchesCat) return false;
      }
      if (q) {
        const haystack = [
          pt.code,
          pt.name ?? '',
          pt.meridianName,
          pt.location,
          ...pt.categories,
          ...pt.indications,
          pt.clinicalNote ?? '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [selectedMeridian, searchQuery, focusOnly, contraindicatedOnly, categoryFilter]);

  const activePoint: AcupointEntry | undefined =
    filteredPoints.find((p) => p.code === selectedPointCode) ?? filteredPoints[0];

  const activeColor =
    activePoint && activePoint.element !== 'extraordinary'
      ? ELEMENT_BY_ID[activePoint.element].hex
      : '#0F766E';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-[#E5E2DC] pb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">
            12 Primary Meridians + Du &amp; Ren · WHO 6-Line Distal Vector &amp; Neuroanatomy
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Interactive Acupoint Atlas
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Filter all key points from the Meridian Mastery atlas, map the 12-meridian L1–L6
            distal transport matrix, or inspect WHO neuroanatomy and ST-36 electrical dosing
            interlocks.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2">
          <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white">
            {(
              [
                { id: 'atlas', label: '14-Meridian Atlas' },
                { id: 'distal-6-line', label: '6-Line Distal Vector (L1–L6)' },
                { id: 'who-neuro', label: 'WHO Neuroanatomy & Dosing' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubView(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  subView === tab.id
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {subView === 'atlas' && (
            <div className="text-xs font-mono text-[#57534E] tabular-nums">
              Showing {filteredPoints.length} of {ACUPOINTS.length} key points
            </div>
          )}
        </div>
      </div>

      {subView !== 'atlas' ? (
        <WhoNeuroDosingPanel mode={subView} onSelectPointCode={handleSelectDistalPoint} />
      ) : (
        <>
          {/* Meridian Filter Rail */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedMeridian('ALL')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
            selectedMeridian === 'ALL'
              ? 'bg-[#1C1917] text-white border-[#1C1917]'
              : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
          }`}
        >
          All 14 Meridians
        </button>
        {MERIDIAN_CATALOG.map((m) => {
          const isSelected = selectedMeridian === m.code;
          const dotColor = m.element === 'extraordinary' ? '#0F766E' : ELEMENT_BY_ID[m.element].hex;
          return (
            <button
              key={m.code}
              type="button"
              onClick={() => setSelectedMeridian(m.code)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer transition-colors tabular-nums ${
                isSelected
                  ? 'bg-[#0F766E] text-white border-[#0F766E]'
                  : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: isSelected ? '#FFFFFF' : dotColor }}
              />
              <span className="font-mono font-semibold">{m.code}</span>
              <span className={isSelected ? 'text-white/80' : 'text-[#78716C]'}>
                ({m.totalPoints})
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Safety Controls */}
      <div className="bg-white rounded-xl border border-[#E5E2DC] p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search code, symptom, organ, or location (e.g. sciatica, Shen, nausea, BL 56 1/2)..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#0F766E]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filter by point category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-2 text-xs font-medium bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg text-[#1C1917] focus:outline-none focus:border-[#0F766E]"
          >
            {CATEGORY_FILTERS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setFocusOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
              focusOnly
                ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Core Focus Points
          </button>

          <button
            type="button"
            onClick={() => setContraindicatedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border cursor-pointer transition-colors ${
              contraindicatedOnly
                ? 'bg-[#B91C1C] text-white border-[#B91C1C]'
                : 'bg-white text-[#991B1B] border-[#FECACA] hover:border-[#B91C1C]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            Safety Flags
          </button>
        </div>
      </div>

      {/* Main Split: Point Directory + Detail Inspector & Geomen Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Point Cards List */}
        <div className="lg:col-span-7 space-y-2.5 max-h-[680px] overflow-y-auto pr-1">
          {filteredPoints.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E5E2DC] p-8 text-center space-y-2">
              <p className="font-display text-base font-semibold text-[#1C1917]">
                No acupoints match your current filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedMeridian('ALL');
                  setSearchQuery('');
                  setFocusOnly(false);
                  setContraindicatedOnly(false);
                  setCategoryFilter('All Categories');
                }}
                className="text-sm font-medium text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            filteredPoints.map((pt) => {
              const isSelected = activePoint?.code === pt.code;
              const elColor =
                pt.element === 'extraordinary' ? '#0F766E' : ELEMENT_BY_ID[pt.element].hex;

              return (
                <button
                  key={pt.code}
                  type="button"
                  onClick={() => setSelectedPointCode(pt.code)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-white border-[#0F766E] shadow-xs'
                      : 'bg-white border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-sm font-bold px-2 py-0.5 rounded-md tabular-nums"
                        style={{
                          backgroundColor: isSelected ? elColor : '#FAF9F6',
                          color: isSelected ? '#FFFFFF' : '#1C1917',
                          border: `1px solid ${isSelected ? elColor : '#E5E2DC'}`,
                        }}
                      >
                        {pt.code}
                      </span>
                      <span className="font-semibold text-sm text-[#1C1917]">
                        {pt.name ?? pt.meridianName}
                      </span>
                      {pt.isMeredithFocus && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6D28D9]">
                          <Sparkles className="w-3 h-3" />
                          Focus
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      {pt.pregnancyContraindicated && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Avoid in Pregnancy
                        </span>
                      )}
                      {pt.noNeedling && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#B91C1C]">
                          <Ban className="w-3.5 h-3.5" />
                          No Needling
                        </span>
                      )}
                      <span className="text-[#78716C]">{pt.meridianName}</span>
                    </div>
                  </div>

                  <p className="mt-2 text-xs text-[#57534E] line-clamp-1">
                    {pt.categories.join(' · ')} — {pt.indications[0]}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Active Acupoint Inspector + Geomen Body Geometry Reference */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-20">
          {activePoint && (
            <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
              <div className="border-b border-[#E5E2DC] pb-4">
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#57534E]">
                  <span style={{ color: activeColor }}>
                    {activePoint.meridianName} Meridian · {activePoint.polarity}
                  </span>
                  {activePoint.isMeredithFocus && (
                    <span className="inline-flex items-center gap-1 text-[#6D28D9] font-semibold">
                      <Sparkles className="w-3.5 h-3.5" />
                      Core Focus Point
                    </span>
                  )}
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] tabular-nums">
                  {activePoint.code}{' '}
                  {activePoint.name && (
                    <span className="font-normal text-[#57534E]">· {activePoint.name}</span>
                  )}
                </h2>
                <p className="mt-1 text-xs font-mono text-[#78716C]">
                  {activePoint.categories.join(' · ')}
                </p>
              </div>

              {/* Safety Warning Banner (Dual-Coded Icon + Text) */}
              {(activePoint.pregnancyContraindicated || activePoint.noNeedling) && (
                <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#7F1D1D] leading-relaxed">
                    <p className="font-semibold">
                      {activePoint.pregnancyContraindicated
                        ? 'Clinical Precaution: Contraindicated in Pregnancy'
                        : 'Clinical Precaution: Do Not Needle (Warmth / Moxa Only)'}
                    </p>
                    {activePoint.clinicalNote && <p className="mt-0.5">{activePoint.clinicalNote}</p>}
                  </div>
                </div>
              )}

              {/* Anatomical Location */}
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#78716C]">
                  <MapPin className="w-3.5 h-3.5 text-[#0F766E]" />
                  Anatomical Location
                </p>
                <p className="text-sm text-[#1C1917] leading-relaxed">{activePoint.location}</p>
              </div>

              {/* Clinical Indications */}
              <div className="space-y-1.5 pt-3 border-t border-[#E5E2DC]">
                <p className="text-xs font-semibold text-[#78716C]">Primary Clinical Indications</p>
                <ul className="space-y-1.5 text-sm text-[#44403C]">
                  {activePoint.indications.map((ind) => (
                    <li key={ind} className="flex items-start gap-2">
                      <span className="text-[#0F766E] font-bold">·</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activePoint.clinicalNote &&
                !activePoint.pregnancyContraindicated &&
                !activePoint.noNeedling && (
                  <p className="text-xs text-[#115E59] font-medium pt-3 border-t border-[#E5E2DC] leading-relaxed">
                    Study note: {activePoint.clinicalNote}
                  </p>
                )}
            </div>
          )}

          {/* Midline Axis & Three Burners */}
          <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-[#1C1917]">
                Midline Axis &amp; Three Burners
              </h3>
              <span className="text-[11px] font-mono text-[#78716C]">Ren / Du Axis</span>
            </div>
            <div className="canvas-grid-bg rounded-xl border border-[#E5E2DC] p-3">
              <svg
                viewBox="0 0 340 165"
                className="w-full h-auto"
                role="img"
                aria-label="Midline diagram showing 7 aligned centers and Three Burners"
              >
                {/* Sacred geometry diamond frame */}
                <polygon
                  points="85,12 145,82 85,152 25,82"
                  fill="#FFFFFF"
                  stroke="#D6D3CD"
                  strokeWidth="1.25"
                />
                <line x1="85" y1="12" x2="85" y2="152" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="3 3" />

                {/* 7 Aligned Centers (Geomen Template) */}
                {[26, 46, 66, 86, 106, 126, 144].map((cy, idx) => (
                  <circle
                    key={cy}
                    cx="85"
                    cy={cy}
                    r={idx === 2 || idx === 4 ? 5 : 4}
                    fill={idx === 2 ? '#B91C1C' : idx === 4 ? '#B45309' : idx === 5 ? '#1D4ED8' : '#0F766E'}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                  />
                ))}

                {/* Three Burners Callouts */}
                <g className="text-[10px]">
                  <line x1="128" y1="48" x2="162" y2="48" stroke="#A8A29E" strokeWidth="1" />
                  <text x="168" y="45" className="fill-[#1C1917] font-semibold">
                    Upper Burner (REN 17)
                  </text>
                  <text x="168" y="58" className="fill-[#57534E]">
                    Heart &amp; Lungs · Mist &amp; Shen
                  </text>

                  <line x1="145" y1="86" x2="162" y2="86" stroke="#A8A29E" strokeWidth="1" />
                  <text x="168" y="83" className="fill-[#1C1917] font-semibold">
                    Middle Burner (REN 8 / LV 13)
                  </text>
                  <text x="168" y="96" className="fill-[#57534E]">
                    Spleen, Stomach, LV/GB · Digestion
                  </text>

                  <line x1="124" y1="126" x2="162" y2="126" stroke="#A8A29E" strokeWidth="1" />
                  <text x="168" y="123" className="fill-[#1C1917] font-semibold">
                    Lower Burner (DU 4 / REN 3–4)
                  </text>
                  <text x="168" y="136" className="fill-[#57534E]">
                    Kidney, Bladder &amp; Ming Men
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
