import { useState } from 'react';
import {
  Activity,
  CloudRain,
  Eye,
  Flame,
  HeartPulse,
  Snowflake,
  Sparkles,
  Sun,
  Wind,
} from 'lucide-react';
import {
  ELEMENT_BY_ID,
  FOUR_EXAMINATIONS,
  FUNDAMENTAL_SUBSTANCES,
  JING_VS_QI_TABLE,
  LIFESTYLE_FACTORS,
  SEVEN_EMOTIONS,
  SIX_PERNICIOUS_INFLUENCES,
} from '../data/meridianMastery/foundations';
import { FundamentalSubstance, SevenEmotionItem } from '../types/meridian';
import { BreathSoundsChannelsPanel } from './BreathSoundsChannelsPanel';

function EmotionQiVectorSvg({ item }: { item: SevenEmotionItem }) {
  const el = ELEMENT_BY_ID[item.element];
  return (
    <svg
      viewBox="0 0 260 220"
      className="w-full max-w-[260px] h-auto mx-auto"
      role="img"
      aria-label={`Qi movement diagram for ${item.emotion}: ${item.qiEffect}`}
    >
      <defs>
        <marker
          id="qi-vec-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill={el.hex} />
        </marker>
      </defs>

      {/* Subtle Sacred Geometry / Geomen Torso Silhouette */}
      <circle cx="130" cy="40" r="18" fill="#FFFFFF" stroke="#D6D3CD" strokeWidth="1.5" />
      <path
        d="M 88 74 C 95 62, 165 62, 172 74 L 166 178 C 164 192, 96 192, 94 178 Z"
        fill="#FFFFFF"
        stroke="#D6D3CD"
        strokeWidth="1.5"
      />
      <line x1="130" y1="58" x2="130" y2="188" stroke="#E7E5E0" strokeWidth="1" strokeDasharray="3 3" />

      {/* Vector illustrations per emotion */}
      {item.qiVector === 'ascend' && (
        <g>
          <path
            d="M 112 162 L 112 52"
            stroke={el.hex}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
          <path
            d="M 130 170 L 130 34"
            stroke={el.hex}
            strokeWidth="3"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
          <path
            d="M 148 162 L 148 52"
            stroke={el.hex}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
        </g>
      )}

      {item.qiVector === 'descend' && (
        <g>
          <path
            d="M 112 72 L 112 178"
            stroke={el.hex}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
          <path
            d="M 130 62 L 130 192"
            stroke={el.hex}
            strokeWidth="3"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
          <path
            d="M 148 72 L 148 178"
            stroke={el.hex}
            strokeWidth="2.5"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
        </g>
      )}

      {item.qiVector === 'scatter' && (
        <g>
          {[
            [130, 106, 74, 72],
            [130, 106, 186, 72],
            [130, 106, 68, 126],
            [130, 106, 192, 126],
            [130, 106, 94, 162],
            [130, 106, 166, 162],
          ].map(([x1, y1, x2, y2], idx) => (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={el.hex}
              strokeWidth="2.25"
              strokeDasharray="5 5"
              className="edge-flow-animated"
              markerEnd="url(#qi-vec-arrow)"
            />
          ))}
          <circle cx="130" cy="106" r="10" fill={el.softBg} stroke={el.hex} strokeWidth="2" />
        </g>
      )}

      {item.qiVector === 'knot' && (
        <g>
          <path
            d="M 130 124 C 154 96, 162 152, 130 132 C 98 152, 106 96, 130 124 Z"
            fill="none"
            stroke={el.hex}
            strokeWidth="3"
            strokeDasharray="6 4"
            className="edge-flow-animated"
          />
          <circle cx="130" cy="126" r="24" fill="none" stroke={el.hex} strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="130" cy="126" r="6" fill={el.hex} />
        </g>
      )}

      {item.qiVector === 'chaotic' && (
        <g>
          <path
            d="M 102 88 L 154 102 L 104 124 L 160 144 L 112 168"
            fill="none"
            stroke={el.hex}
            strokeWidth="2.75"
            strokeDasharray="6 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
          <path
            d="M 156 80 L 110 112 L 152 132"
            fill="none"
            stroke="#B91C1C"
            strokeWidth="2"
            strokeDasharray="4 4"
            className="edge-flow-animated"
            markerEnd="url(#qi-vec-arrow)"
          />
        </g>
      )}

      {item.qiVector === 'weaken' && (
        <g>
          <circle cx="130" cy="108" r="32" fill={el.softBg} stroke={el.hex} strokeWidth="1.25" strokeDasharray="4 5" />
          <circle cx="130" cy="108" r="19" fill="none" stroke={el.hex} strokeWidth="1.75" strokeDasharray="3 4" />
          <path
            d="M 108 108 L 122 108 M 152 108 L 138 108 M 130 86 L 130 100 M 130 130 L 130 116"
            stroke={el.hex}
            strokeWidth="2"
            markerEnd="url(#qi-vec-arrow)"
          />
        </g>
      )}

      <text x="130" y="210" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
        {item.qiEffect}
      </text>
    </svg>
  );
}

function EvilIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'wind':
      return <Wind className={className} />;
    case 'cold':
      return <Snowflake className={className} />;
    case 'heat':
      return <Flame className={className} />;
    case 'dampness':
      return <CloudRain className={className} />;
    case 'dryness':
      return <Sparkles className={className} />;
    default:
      return <Sun className={className} />;
  }
}

export function SubstancesEtiologyCanvas() {
  const [subView, setSubView] = useState<'substances' | 'breath-sounds' | 'six-channels'>(
    'substances'
  );
  const [selectedSubstanceId, setSelectedSubstanceId] =
    useState<FundamentalSubstance['id']>('qi');
  const [selectedEmotionId, setSelectedEmotionId] = useState<string>(SEVEN_EMOTIONS[1].id);
  const [selectedEvilId, setSelectedEvilId] = useState<string>(SIX_PERNICIOUS_INFLUENCES[0].id);

  const activeSubstance =
    FUNDAMENTAL_SUBSTANCES.find((s) => s.id === selectedSubstanceId) ?? FUNDAMENTAL_SUBSTANCES[0];
  const activeEmotion =
    SEVEN_EMOTIONS.find((e) => e.id === selectedEmotionId) ?? SEVEN_EMOTIONS[0];
  const activeEvil =
    SIX_PERNICIOUS_INFLUENCES.find((e) => e.id === selectedEvilId) ?? SIX_PERNICIOUS_INFLUENCES[0];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-[#E5E2DC] pb-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">
            Three Treasures · Five Fundamental Substances · Breath, Sounds &amp; Six Channels
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Fundamental Substances &amp; Etiology
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Trace how Qi, Blood, Jing, Shen, and Body Fluids sustain vitality—and practice live
            diaphragmatic breath pacing, Six Healing Sounds (Liu Zi Jue), and Six Channels (Liu
            Jing) staging.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white self-start lg:self-auto">
          {(
            [
              { id: 'substances', label: 'Substances & Etiology' },
              { id: 'breath-sounds', label: 'Breath Pacer & 6 Sounds' },
              { id: 'six-channels', label: 'Six Channels (Liu Jing)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubView(tab.id)}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                subView === tab.id
                  ? 'bg-[#0F766E] text-white'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subView !== 'substances' ? (
        <BreathSoundsChannelsPanel mode={subView} />
      ) : (
        <>
          {/* PART 1: Three Treasures & 5 Fundamental Substances */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Three Treasures + Substances SVG Map */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5E2DC] bg-[#FAF9F6]">
            <h2 className="font-display text-base font-semibold text-[#1C1917]">
              Three Treasures &amp; Five Substances Map
            </h2>
            <p className="text-xs text-[#57534E]">
              Click any substance node to inspect sources, functions, and disharmonies
            </p>
          </div>

          <div className="canvas-grid-bg p-4">
            <svg
              viewBox="0 0 380 340"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Interactive Three Treasures and Five Fundamental Substances diagram"
            >
              {/* Three Treasures Triad Triangle */}
              <polygon
                points="190,58 84,218 296,218"
                fill="#0F766E"
                fillOpacity="0.06"
                stroke="#0F766E"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
              <text x="190" y="168" textAnchor="middle" className="fill-[#0F766E] text-[10px] font-semibold">
                THREE TREASURES
              </text>
              <text x="190" y="182" textAnchor="middle" className="fill-[#57534E] text-[9px]">
                Jing · Qi · Shen
              </text>

              {/* Connecting lines to Blood & Body Fluids */}
              <line x1="84" y1="218" x2="122" y2="288" stroke="#A8A29E" strokeWidth="1.25" />
              <line x1="296" y1="218" x2="258" y2="288" stroke="#A8A29E" strokeWidth="1.25" />
              <line x1="122" y1="288" x2="258" y2="288" stroke="#A8A29E" strokeWidth="1.25" strokeDasharray="4 4" />

              {(
                [
                  { id: 'shen', label: 'Shen', sub: 'Spirit · Yang', x: 190, y: 58, r: 36 },
                  { id: 'jing', label: 'Jing', sub: 'Essence · Root', x: 84, y: 218, r: 36 },
                  { id: 'qi', label: 'Qi', sub: 'Energy · Yang', x: 296, y: 218, r: 36 },
                  { id: 'blood', label: 'Blood', sub: 'Dense Qi · Yin', x: 122, y: 288, r: 32 },
                  { id: 'fluids', label: 'Fluids', sub: 'Jin Ye · Yin', x: 258, y: 288, r: 32 },
                ] as const
              ).map((node) => {
                const isSelected = selectedSubstanceId === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedSubstanceId(node.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedSubstanceId(node.id);
                      }
                    }}
                  >
                    <circle
                      r={node.r}
                      fill={isSelected ? '#0F766E' : '#FFFFFF'}
                      stroke={isSelected ? '#0F766E' : '#44403C'}
                      strokeWidth={isSelected ? 2.5 : 1.5}
                    />
                    <text
                      y="-2"
                      textAnchor="middle"
                      className={`text-[13px] font-semibold ${
                        isSelected ? 'fill-white' : 'fill-[#1C1917]'
                      }`}
                    >
                      {node.label}
                    </text>
                    <text
                      y="13"
                      textAnchor="middle"
                      className={`text-[9px] ${
                        isSelected ? 'fill-white/90' : 'fill-[#57534E]'
                      }`}
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Jing vs Qi quick table */}
          <div className="p-4 border-t border-[#E5E2DC] bg-[#FAF9F6]">
            <p className="text-xs font-semibold text-[#1C1917] mb-2">
              Jing vs. Qi Quick Comparison
            </p>
            <div className="space-y-1.5 text-xs">
              {JING_VS_QI_TABLE.map((row) => (
                <div key={row.dimension} className="grid grid-cols-12 gap-2 py-1 border-b border-[#E5E2DC]/60 last:border-0">
                  <span className="col-span-3 font-medium text-[#57534E]">{row.dimension}</span>
                  <span className="col-span-4 text-[#1C1917]">{row.jing}</span>
                  <span className="col-span-5 text-[#44403C]">{row.qi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Substance Detail Inspector */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E2DC] pb-4">
            <div>
              <p className="text-xs font-medium text-[#0F766E]">
                {activeSubstance.polarity}
                {activeSubstance.inThreeTreasures ? ' · One of the Three Treasures' : ''}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                {activeSubstance.name}{' '}
                <span className="font-normal text-[#78716C]">({activeSubstance.chineseName})</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FUNDAMENTAL_SUBSTANCES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSubstanceId(s.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md border cursor-pointer transition-colors ${
                    s.id === activeSubstance.id
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-white text-[#57534E] border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-[#44403C] leading-relaxed">{activeSubstance.summary}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <h3 className="text-xs font-semibold text-[#78716C] mb-2">
                Sources &amp; Key Organs
              </h3>
              <ul className="space-y-1.5 text-sm text-[#1C1917]">
                {activeSubstance.sourcesOrOrgans.map((src) => (
                  <li key={src} className="flex items-start gap-2">
                    <span className="text-[#0F766E] font-bold">·</span>
                    <span>{src}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-[#78716C] mb-2">Core Functions</h3>
              <ul className="space-y-1.5 text-sm text-[#1C1917]">
                {activeSubstance.keyFunctions.map((fn) => (
                  <li key={fn} className="flex items-start gap-2">
                    <span className="text-[#0F766E] font-bold">·</span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E2DC] space-y-2.5">
            <h3 className="text-xs font-semibold text-[#78716C]">Disharmony Patterns</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeSubstance.disharmonies.map((d) => (
                <div key={d.name} className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC]">
                  <p className="text-sm font-semibold text-[#1C1917]">{d.name}</p>
                  <p className="mt-1 text-xs text-[#57534E] leading-relaxed">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#E5E2DC] space-y-1">
            {activeSubstance.clinicalPearls.map((pearl) => (
              <p key={pearl} className="text-xs text-[#115E59] font-medium">
                Clinical pearl: {pearl}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* PART 2: Etiology — Seven Emotions Qi Vector Simulator & Six Pernicious Influences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Seven Emotions Qi Movement Visualizer */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <HeartPulse className="w-4 h-4 text-[#0F766E]" />
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Seven Emotions · How Emotion Moves Qi
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SEVEN_EMOTIONS.map((item) => {
              const isSelected = item.id === activeEmotion.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedEmotionId(item.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C1917] text-white border-[#1C1917]'
                      : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  {item.emotion.split(' ')[0]} ({item.organ})
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2">
            <div className="sm:col-span-5 canvas-grid-bg rounded-xl border border-[#E5E2DC] p-2">
              <EmotionQiVectorSvg item={activeEmotion} />
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <p className="text-xs font-mono text-[#57534E]">
                Organ: {activeEmotion.organ} · Element: {ELEMENT_BY_ID[activeEmotion.element].name}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                {activeEmotion.emotion}
              </h3>
              <p className="text-sm font-semibold text-[#0F766E]">{activeEmotion.qiEffect}</p>
              <p className="text-sm text-[#44403C] leading-relaxed">{activeEmotion.description}</p>
            </div>
          </div>
        </div>

        {/* Six Pernicious Influences ("Six Evils") */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#0F766E]" />
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Six Pernicious Influences (“Six Evils”)
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {SIX_PERNICIOUS_INFLUENCES.map((evil) => {
              const isSelected = evil.id === activeEvil.id;
              return (
                <button
                  key={evil.id}
                  type="button"
                  onClick={() => setSelectedEvilId(evil.id)}
                  className={`flex flex-col items-center justify-center gap-1 py-2 px-1.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E]'
                  }`}
                >
                  <EvilIcon id={evil.id} className="w-4 h-4" />
                  <span className="truncate max-w-full">{evil.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                {activeEvil.name}
              </h3>
              <span className="text-xs font-mono text-[#57534E]">
                {activeEvil.polarity} · {activeEvil.season} · {ELEMENT_BY_ID[activeEvil.element].name}
              </span>
            </div>

            <p className="text-sm text-[#44403C] leading-relaxed">{activeEvil.nature}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E5E2DC] text-xs">
              <div>
                <p className="font-semibold text-[#1C1917] mb-1">External Invasion Signs</p>
                <p className="text-[#57534E] leading-relaxed">{activeEvil.externalSigns}</p>
              </div>
              <div>
                <p className="font-semibold text-[#1C1917] mb-1">Internal Organ Relation</p>
                <p className="text-[#57534E] leading-relaxed">{activeEvil.internalRelation}</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#78716C] italic">
            “Meridian distortion can affect an organ and an organ imbalance will reflect in the meridian.”
          </p>
        </div>
      </div>

      {/* PART 3: Four Examinations & Lifestyle Factors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#0F766E]" />
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              The Four Examinations (Diagnostic Inquiry)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {FOUR_EXAMINATIONS.map((exam) => (
              <div key={exam.step} className="p-4 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6]">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {exam.step}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#1C1917]">
                    {exam.name}
                  </h3>
                </div>
                <p className="mt-1 text-xs font-medium text-[#57534E]">{exam.focus}</p>
                <p className="mt-2 text-xs text-[#44403C] leading-relaxed">{exam.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-3.5">
          <h2 className="font-display text-lg font-semibold text-[#1C1917]">
            Lifestyle &amp; Other Etiological Factors
          </h2>
          <p className="text-xs text-[#57534E]">
            “The wise doctor treats disease before it arises.” — Nei Jing
          </p>
          <ul className="divide-y divide-[#F0EDE8] text-sm">
            {LIFESTYLE_FACTORS.map((f) => (
              <li key={f.title} className="py-2 first:pt-0 last:pb-0">
                <span className="font-semibold text-[#1C1917]">{f.title}: </span>
                <span className="text-[#57534E]">{f.detail}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
        </>
      )}
    </div>
  );
}
