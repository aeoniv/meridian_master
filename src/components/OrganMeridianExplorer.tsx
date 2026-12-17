import { useState } from 'react';
import { ArrowUpRight, BookOpen, Brain, CheckCircle2, Clock, Grid3x3, Sparkles } from 'lucide-react';
import { ELEMENT_BY_ID } from '../data/meridianMastery/foundations';
import { ORGAN_PAIRS } from '../data/meridianMastery/organPairs';
import { MeridianCode } from '../types/meridian';
import { OrganClockPanel } from './OrganClockPanel';

export type OrganExplorerLens = 'classical' | 'hammer' | 'clock' | 'zangfu';

interface OrganMeridianExplorerProps {
  selectedPairId: string;
  onSelectPairId: (pairId: string) => void;
  onJumpToPoint: (meridian: MeridianCode, pointCode: string) => void;
  initialLens?: OrganExplorerLens;
}

export function OrganMeridianExplorer({
  selectedPairId,
  onSelectPairId,
  onJumpToPoint,
  initialLens = 'classical',
}: OrganMeridianExplorerProps) {
  const [lens, setLens] = useState<OrganExplorerLens>(initialLens);
  const activePair = ORGAN_PAIRS.find((p) => p.id === selectedPairId) ?? ORGAN_PAIRS[0];
  const el = ELEMENT_BY_ID[activePair.element];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E2DC] pb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">
            Twelve Primary Meridians · Yin/Yang Organ Coupling &amp; Hammer Psychology
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Classical Organ Pairs &amp; Hammer Profiles
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Each Yin (Zang) organ provides the primary vital function while its paired Yang (Fu) organ stores, moves, and supports it. Switch between Classical TCM functions and Dr. Leon Hammer’s developmental psychology.
          </p>
        </div>

        {/* Lens Switcher */}
        <div className="flex flex-wrap rounded-xl border border-[#E5E2DC] p-1 bg-white self-start md:self-auto gap-0.5">
          <button
            type="button"
            onClick={() => setLens('classical')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              lens === 'classical'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Classical Functions
          </button>
          <button
            type="button"
            onClick={() => setLens('hammer')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              lens === 'hammer'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            Hammer Psychology
          </button>
          <button
            type="button"
            onClick={() => setLens('clock')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              lens === 'clock'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            24h Organ Clock
          </button>
          <button
            type="button"
            onClick={() => setLens('zangfu')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              lens === 'zangfu'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Grid3x3 className="w-3.5 h-3.5" />
            9 Zang-Fu Patterns
          </button>
        </div>
      </div>

      {lens === 'clock' || lens === 'zangfu' ? (
        <OrganClockPanel
          mode={lens}
          onJumpToPoint={onJumpToPoint}
          onSelectPairId={(pairId) => {
            onSelectPairId(pairId);
            setLens('classical');
          }}
        />
      ) : (
        <>
          {/* Six Organ Pair Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {ORGAN_PAIRS.map((pair) => {
          const pairEl = ELEMENT_BY_ID[pair.element];
          const isSelected = pair.id === activePair.id;
          return (
            <button
              key={pair.id}
              type="button"
              onClick={() => onSelectPairId(pair.id)}
              className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-white border-[#1C1917] shadow-xs'
                  : 'bg-white/80 border-[#E5E2DC] hover:border-[#A8A29E]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="font-mono text-xs font-semibold text-[#1C1917]">
                  {pair.yinOrgan.code} / {pair.yangOrgan.code}
                </span>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: pairEl.hex }}
                />
              </div>
              <p className="mt-1.5 text-xs font-semibold text-[#1C1917] leading-snug">
                {pair.pairTitle}
              </p>
              <p className="mt-0.5 text-[11px] text-[#78716C]">
                {pairEl.name} · {pairEl.emotion}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Organ Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Coupling Diagram + Essentials + Linked Acupoints */}
        <div className="lg:col-span-4 space-y-5">
          {/* Interactive Yin-Yang Organ Coupling Graphic */}
          <div className="bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
            <div
              className="px-5 py-4 border-b border-[#E5E2DC]"
              style={{ backgroundColor: el.softBg }}
            >
              <p className="text-xs font-semibold" style={{ color: el.hex }}>
                {el.name} Element · {el.season} · {el.emotion}
              </p>
              <h2 className="mt-0.5 font-display text-xl font-semibold text-[#1C1917]">
                {activePair.pairTitle}
              </h2>
              <p className="text-xs text-[#57534E] mt-1">{activePair.subtitle}</p>
            </div>

            <div className="p-5 space-y-4">
              {/* Visual Coupling SVG */}
              <svg
                viewBox="0 0 300 112"
                className="w-full h-auto"
                role="img"
                aria-label={`${activePair.yinOrgan.name} and ${activePair.yangOrgan.name} interior-exterior meridian pairing`}
              >
                <defs>
                  <marker
                    id="pair-arrow"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="5"
                    markerHeight="5"
                    orient="auto"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={el.hex} />
                  </marker>
                </defs>
                {/* Yin Node */}
                <rect
                  x="8"
                  y="14"
                  width="114"
                  height="84"
                  rx="12"
                  fill={el.softBg}
                  stroke={el.hex}
                  strokeWidth="1.75"
                />
                <text x="65" y="38" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
                  YIN · ZANG
                </text>
                <text x="65" y="59" textAnchor="middle" className="fill-[#1C1917] text-[15px] font-bold">
                  {activePair.yinOrgan.code}
                </text>
                <text x="65" y="79" textAnchor="middle" className="fill-[#44403C] text-[11px] font-medium">
                  {activePair.yinOrgan.name}
                </text>

                {/* Bidirectional Coupling Arrows */}
                <path
                  d="M 126 45 L 172 45"
                  stroke={el.hex}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  className="edge-flow-animated"
                  markerEnd="url(#pair-arrow)"
                />
                <path
                  d="M 174 67 L 128 67"
                  stroke={el.hex}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  className="edge-flow-animated"
                  markerEnd="url(#pair-arrow)"
                />

                {/* Yang Node */}
                <rect
                  x="178"
                  y="14"
                  width="114"
                  height="84"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#44403C"
                  strokeWidth="1.5"
                />
                <text x="235" y="38" textAnchor="middle" className="fill-[#57534E] text-[10px] font-mono">
                  YANG · FU
                </text>
                <text x="235" y="59" textAnchor="middle" className="fill-[#1C1917] text-[15px] font-bold">
                  {activePair.yangOrgan.code}
                </text>
                <text x="235" y="79" textAnchor="middle" className="fill-[#44403C] text-[11px] font-medium">
                  {activePair.yangOrgan.name}
                </text>
              </svg>

              <div className="space-y-2 text-xs text-[#44403C] leading-relaxed">
                <p>
                  <strong className="text-[#1C1917]">{activePair.yinOrgan.name}:</strong>{' '}
                  {activePair.yinOrgan.role}
                </p>
                <p>
                  <strong className="text-[#1C1917]">{activePair.yangOrgan.name}:</strong>{' '}
                  {activePair.yangOrgan.role}
                </p>
              </div>

              {(activePair.peakHours || activePair.sideOfBody) && (
                <div className="pt-3 border-t border-[#E5E2DC] space-y-1.5 text-xs text-[#57534E]">
                  {activePair.peakHours && (
                    <p className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      <span>Peak flow: {activePair.peakHours}</span>
                    </p>
                  )}
                  {activePair.sideOfBody && (
                    <p className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                      <span>Laterality: {activePair.sideOfBody}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Linked Key Acupoints Jump Box */}
          <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold text-[#1C1917]">
                Key Acupoints for This Pair
              </h3>
              <span className="text-[11px] text-[#78716C]">Open in Atlas</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activePair.linkedPointCodes.map((pt) => {
                const meridian = pt.split(' ')[0] as MeridianCode;
                return (
                  <button
                    key={pt}
                    type="button"
                    onClick={() => onJumpToPoint(meridian, pt)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#0F766E] hover:text-[#0F766E] text-xs font-mono font-medium text-[#1C1917] cursor-pointer transition-colors tabular-nums"
                  >
                    {pt}
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Main Area: Classical Functions OR Hammer Profile */}
        <div className="lg:col-span-8 space-y-5">
          {lens === 'classical' ? (
            <>
              {/* Most Important Things to Remember */}
              <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-3.5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#0F766E]" />
                  <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                    Most Important Things to Remember
                  </h3>
                </div>
                <ol className="space-y-2.5 text-sm text-[#1C1917]">
                  {activePair.keyRememberPoints.map((pt, idx) => (
                    <li key={pt} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0F766E] mt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{pt}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Classical Functions List */}
              <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
                <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                  Classical Meridian Functions ({activePair.yinOrgan.name})
                </h3>
                <div className="divide-y divide-[#F0EDE8]">
                  {activePair.classicalFunctions.map((fn) => (
                    <div key={fn.title} className="py-4 first:pt-0 last:pb-0 space-y-1.5">
                      <h4 className="font-semibold text-base text-[#1C1917]">{fn.title}</h4>
                      <p className="text-sm text-[#44403C] leading-relaxed">{fn.summary}</p>
                      {fn.symptoms && (
                        <p className="text-xs text-[#991B1B] italic pt-1">
                          Common disharmony signs: {fn.symptoms}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Paired Yang Organ Section */}
              <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-2.5">
                <p className="text-xs font-mono text-[#78716C]">
                  Paired Yang (Fu) Organ · {activePair.yangOrgan.code}
                </p>
                <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                  {activePair.yangOrganDetail.title}
                </h3>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {activePair.yangOrganDetail.summary}
                </p>
                <p className="text-xs text-[#991B1B] italic">
                  Disharmony signs: {activePair.yangOrganDetail.symptoms}
                </p>
                {activePair.yangOrganDetail.psychologicalNote && (
                  <p className="text-sm text-[#115E59] font-medium pt-2 border-t border-[#E5E2DC]">
                    Psychological role: {activePair.yangOrganDetail.psychologicalNote}
                  </p>
                )}
              </div>
            </>
          ) : activePair.hammerProfile ? (
            <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-6">
              <div className="border-b border-[#E5E2DC] pb-4">
                <p className="text-xs font-medium" style={{ color: el.hex }}>
                  Dr. Leon Hammer Developmental &amp; Psychological Lens
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                  {activePair.hammerProfile.title}
                </h3>
                <p className="mt-1 text-sm text-[#57534E]">
                  {activePair.hammerProfile.elementEmotion}
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#1C1917] leading-relaxed">
                {activePair.hammerProfile.coreTheme}
              </p>

              {/* Yin vs Yang Developmental Expressions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                  <h4 className="text-xs font-mono font-semibold text-[#1D4ED8]">
                    {activePair.yinOrgan.code} YIN EXPRESSION
                  </h4>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {activePair.hammerProfile.yinAspect}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                  <h4 className="text-xs font-mono font-semibold text-[#B91C1C]">
                    {activePair.yinOrgan.code} YANG EXPRESSION
                  </h4>
                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {activePair.hammerProfile.yangAspect}
                  </p>
                </div>
              </div>

              {/* Imbalance Patterns */}
              <div className="space-y-2.5">
                <h4 className="font-display text-base font-semibold text-[#1C1917]">
                  Psychological &amp; Clinical Imbalance Patterns
                </h4>
                <ul className="space-y-2.5 text-sm text-[#44403C]">
                  {activePair.hammerProfile.imbalancePatterns.map((pattern) => (
                    <li
                      key={pattern}
                      className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] leading-relaxed"
                    >
                      {pattern}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Quotes */}
              <div className="pt-4 border-t border-[#E5E2DC] space-y-2">
                {activePair.hammerProfile.clinicalQuotes.map((quote) => (
                  <blockquote key={quote} className="text-sm italic text-[#115E59] leading-relaxed">
                    {quote}
                  </blockquote>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E5E2DC] p-6 sm:p-8 space-y-3">
              <p className="text-xs font-mono text-[#78716C]">Batch 1 Status · Metal Element</p>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                Hammer Profile for Lungs &amp; Large Intestine
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed max-w-xl">
                Batch 1 includes Dr. Hammer profiles for Spleen/Stomach, Heart/Small Intestine, Kidney/Bladder, Pericardium/Triple Heater, and Liver/Gall Bladder. Once the Lungs/LI Hammer document arrives in Batch 2 or 3, it will appear right here automatically.
              </p>
              <button
                type="button"
                onClick={() => setLens('classical')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer pt-1"
              >
                Return to Classical Lungs &amp; LI Functions
              </button>
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
}
