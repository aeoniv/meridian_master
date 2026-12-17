import { useState } from 'react';
import { Flame, Scale, Snowflake, TrendingDown, TrendingUp } from 'lucide-react';
import {
  CLINICAL_SIGNS_TABLE,
  EIGHT_PRINCIPAL_PATTERNS,
  YIN_YANG_ASPECTS,
  YIN_YANG_CORRESPONDENCES,
  YIN_YANG_IMBALANCES,
} from '../data/meridianMastery/foundations';
import { BaguaCompassPanel } from './BaguaCompassPanel';

export function YinYangEightPatternsLab() {
  const [subView, setSubView] = useState<'yinyang' | 'liang-yi'>('yinyang');
  const [selectedImbalanceId, setSelectedImbalanceId] = useState<string>('balanced');
  const [selectedAspectId, setSelectedAspectId] = useState<string>(YIN_YANG_ASPECTS[0].id);
  const [selectedPatternId, setSelectedPatternId] = useState<string>(EIGHT_PRINCIPAL_PATTERNS[0].id);
  const [tableTab, setTableTab] = useState<'clinical' | 'correspondences'>('clinical');

  const imbalance =
    YIN_YANG_IMBALANCES.find((i) => i.id === selectedImbalanceId) ?? YIN_YANG_IMBALANCES[0];
  const aspect = YIN_YANG_ASPECTS.find((a) => a.id === selectedAspectId) ?? YIN_YANG_ASPECTS[0];
  const pattern =
    EIGHT_PRINCIPAL_PATTERNS.find((p) => p.id === selectedPatternId) ?? EIGHT_PRINCIPAL_PATTERNS[0];

  const isHeatDominant = imbalance.yangLevel > imbalance.yinLevel;
  const isColdDominant = imbalance.yinLevel > imbalance.yangLevel;
  const tiltDeg = Math.max(-18, Math.min(18, (imbalance.yangLevel - imbalance.yinLevel) * 0.45));

  return (
    <div className="space-y-8">
      {/* Section Header */}
      <div className="border-b border-[#E5E2DC] pb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">
            Relativity of Polarity · Four Aspects, Eight Criteria &amp; Liang Yi Trigrams
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Yin-Yang &amp; Eight Principal Patterns
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Yin-Yang is a theory of relativity dating back to 700 BC—like fractals (Li), microcosm
            mirrors macrocosm. Compare the four imbalance states, differentiate Ba Gang patterns,
            or build 3-line Liang Yi trigrams from bottom to top.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSubView('yinyang')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'yinyang'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Yin-Yang &amp; Eight Patterns
          </button>
          <button
            type="button"
            onClick={() => setSubView('liang-yi')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'liang-yi'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Liang Yi &amp; 8 Trigram Drills
          </button>
        </div>
      </div>

      {subView === 'liang-yi' ? (
        <BaguaCompassPanel mode="liang-yi" />
      ) : (
        <>
          {/* Interactive Yin-Yang Mutual Consumption Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5E2DC] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-base font-semibold text-[#1C1917]">
              Mutual Consumption · Four Clinical Imbalance States
            </h2>
            <span className="text-xs font-mono text-[#57534E] tabular-nums">
              Baseline Equilibrium = 50 / 50
            </span>
          </div>

          {/* Interactive State Selector */}
          <div className="px-5 pt-4 flex flex-wrap gap-1.5">
            {YIN_YANG_IMBALANCES.map((state) => {
              const isSelected = state.id === imbalance.id;
              return (
                <button
                  key={state.id}
                  type="button"
                  onClick={() => setSelectedImbalanceId(state.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  {state.name}
                </button>
              );
            })}
          </div>

          {/* Live SVG Meter Visualization */}
          <div className="p-5 sm:p-6">
            <div className="canvas-grid-bg rounded-xl border border-[#E5E2DC] p-5">
              <svg
                viewBox="0 0 480 220"
                className="w-full h-auto"
                role="img"
                aria-label={`Yin and Yang balance chart showing ${imbalance.name}`}
              >
                {/* Equilibrium Baseline */}
                <line
                  x1="36"
                  y1="115"
                  x2="444"
                  y2="115"
                  stroke="#78716C"
                  strokeWidth="1.25"
                  strokeDasharray="5 5"
                />
                <text x="444" y="109" textAnchor="end" className="fill-[#78716C] text-[10px] font-mono">
                  Healthy Baseline (50%)
                </text>

                {/* Yin Column */}
                <g transform="translate(88, 0)">
                  <rect
                    x="0"
                    y="30"
                    width="88"
                    height="160"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="4"
                    y={190 - (imbalance.yinLevel / 100) * 156}
                    width="80"
                    height={(imbalance.yinLevel / 100) * 156}
                    rx="5"
                    fill="#1D4ED8"
                    fillOpacity="0.86"
                    className="transition-all duration-500"
                  />
                  <text x="44" y="208" textAnchor="middle" className="fill-[#1C1917] text-[12px] font-semibold">
                    Yin · Cooling / Substance
                  </text>
                  <text x="44" y="22" textAnchor="middle" className="fill-[#1D4ED8] text-[12px] font-mono font-semibold">
                    {imbalance.yinLevel}%
                  </text>
                </g>

                {/* Central Tilting Balance Beam & Taiji */}
                <g transform="translate(240, 115)">
                  <g
                    transform={`rotate(${tiltDeg})`}
                    className="transition-transform duration-500"
                  >
                    <line x1="-42" y1="0" x2="42" y2="0" stroke="#44403C" strokeWidth="2" />
                    <circle cx="-42" cy="0" r="4" fill="#1D4ED8" />
                    <circle cx="42" cy="0" r="4" fill="#B91C1C" />
                  </g>
                  <circle r="20" fill="#FFFFFF" stroke="#1C1917" strokeWidth="1.5" />
                  <path
                    d="M 0 -20 A 20 20 0 0 1 0 20 A 10 10 0 0 1 0 0 A 10 10 0 0 0 0 -20 Z"
                    fill="#1C1917"
                  />
                  <circle cx="0" cy="-10" r="3" fill="#FFFFFF" />
                  <circle cx="0" cy="10" r="3" fill="#1C1917" />
                </g>

                {/* Yang Column */}
                <g transform="translate(304, 0)">
                  <rect
                    x="0"
                    y="30"
                    width="88"
                    height="160"
                    rx="8"
                    fill="#FFFFFF"
                    stroke="#CBD5E1"
                    strokeWidth="1.25"
                  />
                  <rect
                    x="4"
                    y={190 - (imbalance.yangLevel / 100) * 156}
                    width="80"
                    height={(imbalance.yangLevel / 100) * 156}
                    rx="5"
                    fill="#B91C1C"
                    fillOpacity="0.86"
                    className="transition-all duration-500"
                  />
                  <text x="44" y="208" textAnchor="middle" className="fill-[#1C1917] text-[12px] font-semibold">
                    Yang · Warming / Activity
                  </text>
                  <text x="44" y="22" textAnchor="middle" className="fill-[#B91C1C] text-[12px] font-mono font-semibold">
                    {imbalance.yangLevel}%
                  </text>
                </g>
              </svg>
            </div>

            {/* Dual-coded state summary */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="sm:col-span-3 flex flex-wrap items-center gap-3 pb-3 border-b border-[#E5E2DC]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1C1917]">
                  {isHeatDominant ? (
                    <Flame className="w-4 h-4 text-[#B91C1C]" />
                  ) : isColdDominant ? (
                    <Snowflake className="w-4 h-4 text-[#1D4ED8]" />
                  ) : (
                    <Scale className="w-4 h-4 text-[#0F766E]" />
                  )}
                  {imbalance.name}
                </span>
                <span className="text-xs text-[#78716C]">·</span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#57534E]">
                  {imbalance.id.startsWith('weakness') ? (
                    <TrendingDown className="w-3.5 h-3.5 text-[#B45309]" />
                  ) : imbalance.id.startsWith('preponderance') ? (
                    <TrendingUp className="w-3.5 h-3.5 text-[#B91C1C]" />
                  ) : null}
                  {imbalance.id === 'balanced' ? 'Homeostasis' : imbalance.category}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#78716C] mb-1">Mechanism</p>
                <p className="text-[#44403C] leading-relaxed">{imbalance.mechanism}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#78716C] mb-1">Clinical Presentation</p>
                <p className="text-[#44403C] leading-relaxed">{imbalance.clinicalPicture}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#78716C] mb-1">Treatment Strategy</p>
                <p className="text-[#1C1917] font-medium leading-relaxed">
                  {imbalance.treatmentPrinciple}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Four Aspects of Yin-Yang */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Four Aspects of Yin-Yang
            </h2>
            <p className="text-xs text-[#57534E] mt-0.5">
              Select each philosophical law to see its anatomical or clinical example.
            </p>
          </div>

          <div className="space-y-2">
            {YIN_YANG_ASPECTS.map((item) => {
              const isSelected = item.id === aspect.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedAspectId(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#F0FDFA] border-[#0F766E]'
                      : 'bg-white border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1C1917]">{item.title}</span>
                    <span className="text-xs text-[#57534E]">{item.subtitle}</span>
                  </div>
                  {isSelected && (
                    <div className="mt-2.5 pt-2.5 border-t border-[#CCFBF1] space-y-2 text-sm">
                      <p className="text-[#44403C] leading-relaxed">{item.summary}</p>
                      <p className="text-xs text-[#115E59] font-medium leading-relaxed">
                        Clinical example: {item.clinicalExample}
                      </p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Eight Principal Patterns Interactive Diagnostic Matrix */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-[#E5E2DC] pb-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1C1917]">
              Eight Principal Patterns (Ba Gang)
            </h2>
            <p className="text-sm text-[#57534E] mt-0.5">
              Four polar diagnostic pairs that classify depth, quantity of force, and thermal quality under Yin and Yang.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {EIGHT_PRINCIPAL_PATTERNS.map((p) => {
              const isSelected = p.id === pattern.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPatternId(p.id)}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  {p.yinPole} / {p.yangPole}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Yin Pole Column */}
          <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF]/45 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#1E3A8A]">
                {pattern.yinPole}
              </h3>
              <span className="text-xs font-mono text-[#1D4ED8]">Yin Pole · {pattern.dimension}</span>
            </div>
            <p className="text-sm text-[#334155] leading-relaxed">{pattern.yinDescription}</p>
            <ul className="space-y-1.5 pt-2 border-t border-[#DBEAFE] text-sm text-[#1E293B]">
              {pattern.yinSigns.map((sign) => (
                <li key={sign} className="flex items-start gap-2">
                  <span className="text-[#1D4ED8] font-bold">·</span>
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Yang Pole Column */}
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2]/45 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-[#7F1D1D]">
                {pattern.yangPole}
              </h3>
              <span className="text-xs font-mono text-[#B91C1C]">Yang Pole · {pattern.dimension}</span>
            </div>
            <p className="text-sm text-[#44403C] leading-relaxed">{pattern.yangDescription}</p>
            <ul className="space-y-1.5 pt-2 border-t border-[#FEE2E2] text-sm text-[#1C1917]">
              {pattern.yangSigns.map((sign) => (
                <li key={sign} className="flex items-start gap-2">
                  <span className="text-[#B91C1C] font-bold">·</span>
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Clinical Signs & Correspondences Comparator Table */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E2DC] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              {tableTab === 'clinical'
                ? 'Yin vs. Yang Clinical Signs Comparator'
                : 'Yin vs. Yang Universal & Anatomical Correspondences'}
            </h2>
          </div>
          <div className="inline-flex rounded-lg border border-[#E5E2DC] p-0.5 bg-[#FAF9F6]">
            <button
              type="button"
              onClick={() => setTableTab('clinical')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                tableTab === 'clinical'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Clinical Signs
            </button>
            <button
              type="button"
              onClick={() => setTableTab('correspondences')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                tableTab === 'correspondences'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Correspondences
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
                <th className="py-3 px-4 font-semibold text-[#57534E] w-48">
                  {tableTab === 'clinical' ? 'Clinical Sign' : 'Category'}
                </th>
                <th className="py-3 px-4 font-semibold text-[#1D4ED8]">Yin Presentation</th>
                <th className="py-3 px-4 font-semibold text-[#B91C1C]">Yang Presentation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE8]">
              {tableTab === 'clinical'
                ? CLINICAL_SIGNS_TABLE.map((row) => (
                    <tr key={row.domain} className="hover:bg-[#FAF9F6]/60">
                      <td className="py-2.5 px-4 font-medium text-[#1C1917]">{row.domain}</td>
                      <td className="py-2.5 px-4 text-[#44403C]">{row.yinSign}</td>
                      <td className="py-2.5 px-4 text-[#44403C]">{row.yangSign}</td>
                    </tr>
                  ))
                : YIN_YANG_CORRESPONDENCES.map((row) => (
                    <tr key={row.category} className="hover:bg-[#FAF9F6]/60">
                      <td className="py-2.5 px-4 font-medium text-[#1C1917]">{row.category}</td>
                      <td className="py-2.5 px-4 text-[#44403C]">{row.yin}</td>
                      <td className="py-2.5 px-4 text-[#44403C]">{row.yang}</td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
