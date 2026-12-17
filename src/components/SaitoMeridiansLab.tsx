import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Compass, Sparkles } from 'lucide-react';
import {
  ARM_HEXAGRAM_STRIPS,
  EMBRYOLOGY_STAGES,
  MERIDIAN_HIERARCHY,
  SAITO_KIDNEY_ANKLE_POINTS,
  SIX_CURIOUS_ORGANS,
  STAGNATION_CASCADE,
} from '../data/meridianMastery/batch2GeometryScience';
import { MeridianCode } from '../types/meridian';
import { WujiFasciaPanel } from './WujiFasciaPanel';

interface SaitoMeridiansLabProps {
  onJumpToOrganPairById: (pairId: string) => void;
  onJumpToPoint: (meridian: MeridianCode, pointCode: string) => void;
}

type SandboxTab = 'saito' | 'hexagram' | 'embryology';

export function SaitoMeridiansLab({
  onJumpToOrganPairById,
  onJumpToPoint,
}: SaitoMeridiansLabProps) {
  const [subView, setSubView] = useState<'saito' | 'wuji-fascia'>('saito');
  const [sandboxTab, setSandboxTab] = useState<SandboxTab>('saito');
  const [meridianModel, setMeridianModel] = useState<'classical' | 'saito'>('saito');
  const [showCoreVectors, setShowCoreVectors] = useState(true);
  const [selectedPointCode, setSelectedPointCode] = useState<string>('KI 4');

  const [selectedStripId, setSelectedStripId] = useState<'upper' | 'middle' | 'lower'>('middle');
  const [embryoIdx, setEmbryoIdx] = useState<number>(3);

  const [cascadeStep, setCascadeStep] = useState<number>(0);
  const [selectedCuriousId, setSelectedCuriousId] = useState<string>('brain');

  const activePoint =
    SAITO_KIDNEY_ANKLE_POINTS.find((p) => p.code === selectedPointCode) ??
    SAITO_KIDNEY_ANKLE_POINTS[0];
  const activeStrip =
    ARM_HEXAGRAM_STRIPS.find((s) => s.id === selectedStripId) ?? ARM_HEXAGRAM_STRIPS[1];
  const activeEmbryo = EMBRYOLOGY_STAGES[embryoIdx] ?? EMBRYOLOGY_STAGES[0];
  const activeCascade = STAGNATION_CASCADE[cascadeStep] ?? STAGNATION_CASCADE[0];
  const activeCurious =
    SIX_CURIOUS_ORGANS.find((o) => o.id === selectedCuriousId) ?? SIX_CURIOUS_ORGANS[0];

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#E5E2DC] pb-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
            <span>Fractal &amp; Science Track</span>
            <span aria-hidden="true">·</span>
            <span>Songlines, Meridians &amp; Myofascial Tensegrity</span>
            <span aria-hidden="true">·</span>
            <span>Three-Band Meridians · Anatomy Trains</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            3-Band Meridians, Wuji Root &amp; Fascia
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Explore why classical meridian maps run in jagged lines, how three parallel energy bands
            form a six-point arm hexagram, or switch to the Six-Level Wuji plumb line, Anatomy
            Trains tensegrity chains, and the 3×3 Nine-Palace lattice.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSubView('saito')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'saito'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            3-Band Meridians &amp; Curious Organs
          </button>
          <button
            type="button"
            onClick={() => setSubView('wuji-fascia')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'wuji-fascia'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Wuji Root, 9-Palace &amp; Fascia
          </button>
        </div>
      </section>

      {subView === 'wuji-fascia' ? (
        <WujiFasciaPanel />
      ) : (
        <>
          {/* Primary Two-Zone Interactive Sandbox */}
      <section className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        {/* Sandbox Mode Bar */}
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
            {(
              [
                { id: 'saito', label: '3-Band Ankle Map' },
                { id: 'hexagram', label: '3-Strip Arm Hexagram' },
                { id: 'embryology', label: 'Embryology (1 → 8 Cells)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSandboxTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  sandboxTab === tab.id
                    ? 'bg-white text-[#1C1917] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-[#78716C] font-mono tabular-nums">
            {sandboxTab === 'saito' && 'Kidney Ankle Loop · KI 3 – KI 6'}
            {sandboxTab === 'hexagram' && '6-Point Limb Cross-Section · 3 Burners'}
            {sandboxTab === 'embryology' && `Stage ${embryoIdx + 1} of 4 · ${activeEmbryo.cells}`}
          </div>
        </div>

        {/* Two-Zone Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Stage (7 cols) */}
          <div className="lg:col-span-7 canvas-grid-bg p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E5E2DC]">
            {sandboxTab === 'saito' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-1 p-1 bg-white/90 border border-[#E5E2DC] rounded-lg">
                    <button
                      type="button"
                      onClick={() => setMeridianModel('classical')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        meridianModel === 'classical'
                          ? 'bg-[#1C1917] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      Classical 1-Line (Jagged)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMeridianModel('saito')}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        meridianModel === 'saito'
                          ? 'bg-[#0F766E] text-white'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      3-Parallel Energy Bands
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowCoreVectors((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      showCoreVectors
                        ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E]'
                        : 'bg-white border-[#E5E2DC] text-[#57534E]'
                    }`}
                  >
                    <Compass className="w-3.5 h-3.5" />
                    Core-Intention Vectors: {showCoreVectors ? 'On' : 'Off'}
                  </button>
                </div>

                {/* Interactive Kidney Ankle SVG */}
                <svg
                  viewBox="0 0 500 340"
                  className="w-full h-auto max-h-[360px]"
                  role="img"
                  aria-label="Comparison of Classical jagged Kidney ankle meridian versus three-band parallel meridian wave model"
                >
                  {/* Medial Ankle & Heel Silhouette */}
                  <path
                    d="M 155 24 L 155 155 C 145 190, 128 228, 122 260 C 120 278, 138 292, 180 292 L 322 292 C 350 292, 362 272, 354 242 C 344 210, 336 175, 334 140 L 334 24"
                    fill="#FFFFFF"
                    fillOpacity="0.82"
                    stroke="#D6D3CD"
                    strokeWidth="2"
                  />

                  {/* Medial Malleolus (Ankle Bone) */}
                  <ellipse
                    cx="196"
                    cy="140"
                    rx="28"
                    ry="24"
                    fill="#F5F3EE"
                    stroke="#A8A29E"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text
                    x="196"
                    y="143"
                    textAnchor="middle"
                    className="fill-[#78716C] text-[10px] font-medium"
                  >
                    Ankle Bone
                  </text>

                  {/* Core-Intention Radial Spokes (Gravity toward center) */}
                  {showCoreVectors && (
                    <g opacity="0.55">
                      <circle
                        cx="250"
                        cy="168"
                        r="10"
                        fill="#0F766E"
                        fillOpacity="0.15"
                        stroke="#0F766E"
                        strokeWidth="1.2"
                      />
                      <text
                        x="250"
                        y="171"
                        textAnchor="middle"
                        className="fill-[#0F766E] text-[8px] font-mono font-semibold"
                      >
                        CORE
                      </text>
                      {SAITO_KIDNEY_ANKLE_POINTS.map((pt) => (
                        <line
                          key={`vec-${pt.code}`}
                          x1={pt.saitoX}
                          y1={pt.saitoY}
                          x2="250"
                          y2="168"
                          stroke="#0F766E"
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                        />
                      ))}
                    </g>
                  )}

                  {/* Saito 3-Parallel Bands */}
                  {meridianModel === 'saito' && (
                    <g>
                      {/* Band 3 (Anterior / Superficial) */}
                      <path
                        d="M 196 36 L 196 274"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="10"
                        strokeOpacity="0.16"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 196 36 L 196 274"
                        fill="none"
                        stroke="#0284C7"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        className="edge-flow-animated"
                      />

                      {/* Band 2 (Center / Middle) */}
                      <path
                        d="M 251 36 L 251 274"
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="14"
                        strokeOpacity="0.18"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 251 36 L 251 274"
                        fill="none"
                        stroke="#0F766E"
                        strokeWidth="2.5"
                        strokeDasharray="6 6"
                        className="edge-flow-animated"
                      />

                      {/* Band 1 (Posterior / Deep) */}
                      <path
                        d="M 304 36 L 304 274"
                        fill="none"
                        stroke="#6366F1"
                        strokeWidth="10"
                        strokeOpacity="0.16"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 304 36 L 304 274"
                        fill="none"
                        stroke="#4F46E5"
                        strokeWidth="2"
                        strokeDasharray="6 6"
                        className="edge-flow-animated"
                      />

                      <text x="196" y="29" textAnchor="middle" className="fill-[#0284C7] text-[10px] font-mono">
                        Band 3
                      </text>
                      <text x="251" y="29" textAnchor="middle" className="fill-[#0F766E] text-[10px] font-mono font-semibold">
                        Band 2
                      </text>
                      <text x="304" y="29" textAnchor="middle" className="fill-[#4F46E5] text-[10px] font-mono">
                        Band 1
                      </text>
                    </g>
                  )}

                  {/* Classical Jagged Path (always subtle in Saito mode, dominant in Classical mode) */}
                  <path
                    d="M 250 48 L 250 132 L 304 176 L 252 224 L 196 184 L 188 268"
                    fill="none"
                    stroke={meridianModel === 'classical' ? '#B45309' : '#78716C'}
                    strokeWidth={meridianModel === 'classical' ? '3' : '1.4'}
                    strokeDasharray={meridianModel === 'classical' ? 'none' : '4 4'}
                    strokeLinejoin="round"
                    opacity={meridianModel === 'classical' ? 0.95 : 0.45}
                  />

                  {/* Clickable Acupoints */}
                  {SAITO_KIDNEY_ANKLE_POINTS.map((pt) => {
                    const isSelected = pt.code === activePoint.code;
                    return (
                      <g
                        key={pt.code}
                        onClick={() => setSelectedPointCode(pt.code)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={pt.saitoX}
                          cy={pt.saitoY}
                          r={isSelected ? 15 : 11}
                          fill={isSelected ? '#0F766E' : '#FFFFFF'}
                          stroke={isSelected ? '#115E59' : '#1C1917'}
                          strokeWidth={isSelected ? 2.5 : 1.75}
                        />
                        <text
                          x={pt.saitoX}
                          y={pt.saitoY + 3.5}
                          textAnchor="middle"
                          className={`text-[9.5px] font-mono font-semibold pointer-events-none ${
                            isSelected ? 'fill-white' : 'fill-[#1C1917]'
                          }`}
                        >
                          {pt.code.replace('KI ', '')}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bottom Wave Density Profile */}
                  <g transform="translate(80, 302)">
                    <text x="0" y="10" className="fill-[#78716C] text-[9.5px] font-mono">
                      Wave Density Across Meridian Width:
                    </text>
                    <path
                      d="M 90 28 Q 116 4, 142 26 T 171 10 T 200 26 Q 224 4, 246 28"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="2"
                    />
                    <text x="116" y="36" textAnchor="middle" className="fill-[#0284C7] text-[8.5px] font-mono">
                      High
                    </text>
                    <text x="171" y="36" textAnchor="middle" className="fill-[#0F766E] text-[8.5px] font-mono">
                      Peak
                    </text>
                    <text x="224" y="36" textAnchor="middle" className="fill-[#4F46E5] text-[8.5px] font-mono">
                      High
                    </text>
                  </g>
                </svg>
              </div>
            )}

            {sandboxTab === 'hexagram' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                  <span>Click any meridian strip to inspect the 6-point arm cross-section</span>
                  <span className="font-mono text-[#0F766E]">Triple Heater 3-Fold Fractal</span>
                </div>

                <svg
                  viewBox="0 0 500 330"
                  className="w-full h-auto max-h-[360px]"
                  role="img"
                  aria-label="Six-point Arm Hexagram showing Lung-Large Intestine, Pericardium-Triple Heater, and Heart-Small Intestine strips"
                >
                  {/* Energy Plane Extensions beyond Skin */}
                  <line x1="65" y1="88" x2="435" y2="88" stroke="#D6D3CD" strokeDasharray="4 4" />
                  <line x1="45" y1="165" x2="455" y2="165" stroke="#D6D3CD" strokeDasharray="4 4" />
                  <line x1="65" y1="242" x2="435" y2="242" stroke="#D6D3CD" strokeDasharray="4 4" />

                  {/* Limb Boundary Circle */}
                  <circle
                    cx="250"
                    cy="165"
                    r="112"
                    fill="#FFFFFF"
                    fillOpacity="0.88"
                    stroke="#D6D3CD"
                    strokeWidth="2"
                  />

                  {/* Interlocking Star of David / Hexagram */}
                  <polygon
                    points="250,53 347,221 153,221"
                    fill="#0F766E"
                    fillOpacity="0.06"
                    stroke="#0F766E"
                    strokeWidth="1.6"
                  />
                  <polygon
                    points="250,277 153,109 347,109"
                    fill="#B45309"
                    fillOpacity="0.06"
                    stroke="#B45309"
                    strokeWidth="1.6"
                  />

                  {/* Three Horizontal Yin-Yang Strips */}
                  {ARM_HEXAGRAM_STRIPS.map((strip, idx) => {
                    const yPos = idx === 0 ? 109 : idx === 1 ? 165 : 221;
                    const xLeft = idx === 1 ? 138 : 153;
                    const xRight = idx === 1 ? 362 : 347;
                    const isSelected = strip.id === activeStrip.id;

                    return (
                      <g
                        key={strip.id}
                        onClick={() => setSelectedStripId(strip.id)}
                        className="cursor-pointer"
                      >
                        <line
                          x1={xLeft}
                          y1={yPos}
                          x2={xRight}
                          y2={yPos}
                          stroke={strip.color}
                          strokeWidth={isSelected ? 5 : 2.5}
                          opacity={isSelected ? 1 : 0.45}
                        />
                        {/* Yin Inner Node */}
                        <circle
                          cx={xLeft}
                          cy={yPos}
                          r={isSelected ? 22 : 18}
                          fill={isSelected ? strip.color : '#FFFFFF'}
                          stroke={strip.color}
                          strokeWidth="2"
                        />
                        <text
                          x={xLeft}
                          y={yPos + 4}
                          textAnchor="middle"
                          className={`text-[11px] font-mono font-semibold ${
                            isSelected ? 'fill-white' : 'fill-[#1C1917]'
                          }`}
                        >
                          {strip.yinCode}
                        </text>

                        {/* Yang Outer Node */}
                        <circle
                          cx={xRight}
                          cy={yPos}
                          r={isSelected ? 22 : 18}
                          fill={isSelected ? strip.color : '#FFFFFF'}
                          stroke={strip.color}
                          strokeWidth="2"
                        />
                        <text
                          x={xRight}
                          y={yPos + 4}
                          textAnchor="middle"
                          className={`text-[11px] font-mono font-semibold ${
                            isSelected ? 'fill-white' : 'fill-[#1C1917]'
                          }`}
                        >
                          {strip.yangCode}
                        </text>
                      </g>
                    );
                  })}

                  {/* Labels */}
                  <text x="90" y="42" textAnchor="middle" className="fill-[#57534E] text-[11px] font-semibold">
                    Yin (Inner Arm)
                  </text>
                  <text x="410" y="42" textAnchor="middle" className="fill-[#57534E] text-[11px] font-semibold">
                    Yang (Outer Arm)
                  </text>
                  <text x="250" y="314" textAnchor="middle" className="fill-[#78716C] text-[10.5px]">
                    Planes of energy pass through and extend beyond the skin surface
                  </text>
                </svg>
              </div>
            )}

            {sandboxTab === 'embryology' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {EMBRYOLOGY_STAGES.map((stage, i) => (
                    <button
                      key={stage.cells}
                      type="button"
                      onClick={() => setEmbryoIdx(i)}
                      className={`px-3 py-1.5 text-xs font-mono font-medium rounded-lg border transition-colors cursor-pointer ${
                        embryoIdx === i
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-white border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {stage.cells}
                    </button>
                  ))}
                </div>

                <svg
                  viewBox="0 0 500 320"
                  className="w-full h-auto max-h-[340px]"
                  role="img"
                  aria-label={`Embryological geometry stage: ${activeEmbryo.title}`}
                >
                  {/* Outer Aura Field */}
                  <circle
                    cx="250"
                    cy="155"
                    r="116"
                    fill="#FFFFFF"
                    fillOpacity="0.8"
                    stroke="#E5E2DC"
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />

                  {embryoIdx === 0 && (
                    <g>
                      <circle cx="250" cy="155" r="70" fill="#0F766E" fillOpacity="0.14" stroke="#0F766E" strokeWidth="2.5" />
                      <circle cx="250" cy="155" r="12" fill="#0F766E" />
                    </g>
                  )}

                  {embryoIdx === 1 && (
                    <g>
                      <circle cx="212" cy="155" r="56" fill="#0F766E" fillOpacity="0.12" stroke="#0F766E" strokeWidth="2" />
                      <circle cx="288" cy="155" r="56" fill="#0F766E" fillOpacity="0.12" stroke="#0F766E" strokeWidth="2" />
                      {/* Chong / REN / DU Central Axis */}
                      <line x1="250" y1="36" x2="250" y2="274" stroke="#B45309" strokeWidth="3.5" strokeDasharray="6 4" className="edge-flow-animated" />
                      <text x="262" y="52" className="fill-[#B45309] text-[10.5px] font-mono font-semibold">
                        Chong Mai · REN / DU Axis
                      </text>
                    </g>
                  )}

                  {embryoIdx === 2 && (
                    <g>
                      <polygon
                        points="250,58 344,218 156,218"
                        fill="#0F766E"
                        fillOpacity="0.12"
                        stroke="#0F766E"
                        strokeWidth="2.4"
                      />
                      <line x1="250" y1="58" x2="250" y2="165" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
                      <line x1="156" y1="218" x2="250" y2="165" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
                      <line x1="344" y1="218" x2="250" y2="165" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
                      {[
                        [250, 58],
                        [156, 218],
                        [344, 218],
                        [250, 165],
                      ].map(([cx, cy], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r="14" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
                      ))}
                    </g>
                  )}

                  {embryoIdx === 3 && (
                    <g>
                      {/* Upward Tetrahedron */}
                      <polygon
                        points="250,48 352,216 148,216"
                        fill="#0F766E"
                        fillOpacity="0.1"
                        stroke="#0F766E"
                        strokeWidth="2.2"
                      />
                      {/* Downward Tetrahedron */}
                      <polygon
                        points="250,262 148,94 352,94"
                        fill="#B45309"
                        fillOpacity="0.1"
                        stroke="#B45309"
                        strokeWidth="2.2"
                      />
                      {/* Central Axis */}
                      <line x1="250" y1="36" x2="250" y2="274" stroke="#1C1917" strokeWidth="1.5" strokeDasharray="4 4" />
                      {/* 8 Cell Vertices */}
                      {[
                        [250, 48],
                        [352, 216],
                        [148, 216],
                        [250, 262],
                        [148, 94],
                        [352, 94],
                        [215, 155],
                        [285, 155],
                      ].map(([cx, cy], idx) => (
                        <circle key={idx} cx={cx} cy={cy} r="8.5" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2" />
                      ))}
                    </g>
                  )}

                  <text x="250" y="302" textAnchor="middle" className="fill-[#57534E] text-[11px] font-mono">
                    {activeEmbryo.geometry}
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* Right Concept & Action Deck (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
            {sandboxTab === 'saito' && (
              <>
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] mb-1">
                      Three-Band Meridian Geometry
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      Why Meridians Run in Jagged Lines
                    </h2>
                    <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                      Energy naturally flows in <strong>3 parallel bands</strong> across a
                      meridian’s width (high and low wave density reflecting 3 depths of
                      imbalance). Classical TCM charts collapse those three streams into one line,
                      forcing the line to jag across the ankle to reach KI 3, 4, 5, and 6.
                    </p>
                  </div>

                  {/* Selected Point Readout */}
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-[#1C1917]">
                        {activePoint.code}
                      </span>
                      <span className="text-xs font-mono text-[#0F766E]">
                        Meridian Band {activePoint.band} of 3
                      </span>
                    </div>
                    <p className="text-sm text-[#44403C] leading-relaxed">{activePoint.note}</p>
                    <button
                      type="button"
                      onClick={() => onJumpToPoint(activePoint.meridian, activePoint.code)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer pt-1"
                    >
                      Inspect {activePoint.code} in Acupoint Atlas
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Core Intention Clinical Principle */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Core-Intention Geometric Touch Principle
                    </p>
                    <p className="text-sm text-[#57534E] leading-relaxed">
                      Touch lightly with intention directed toward the{' '}
                      <strong>center/core</strong>—like spokes meeting at Earth’s center of
                      gravity. Surface lines are only skin-level imprints of deeper energetic
                      planes.
                    </p>
                  </div>
                </div>

                {/* Quick Point Picker */}
                <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#78716C]">Select ankle point:</span>
                  <div className="flex items-center gap-1.5">
                    {SAITO_KIDNEY_ANKLE_POINTS.map((pt) => (
                      <button
                        key={pt.code}
                        type="button"
                        onClick={() => setSelectedPointCode(pt.code)}
                        className={`px-2.5 py-1 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
                          pt.code === activePoint.code
                            ? 'bg-[#0F766E] border-[#0F766E] text-white'
                            : 'bg-white border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        {pt.code}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {sandboxTab === 'hexagram' && (
              <>
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] mb-1">
                      {activeStrip.burnerEcho}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      {activeStrip.label}
                    </h2>
                    <p className="text-sm text-[#57534E] mt-2 leading-relaxed">
                      {activeStrip.positionDescription}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#1C1917] font-semibold">
                        {activeStrip.yinCode} ({activeStrip.yinName}) ↔ {activeStrip.yangCode} (
                        {activeStrip.yangName})
                      </span>
                    </div>
                    <p className="text-sm text-[#44403C] leading-relaxed">
                      {activeStrip.clinicalInsight}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onJumpToOrganPairById(activeStrip.organPairId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors cursor-pointer"
                    >
                      Open {activeStrip.yinCode}/{activeStrip.yangCode} Organ Pair
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToPoint(activeStrip.yinCode, activeStrip.samplePoint)
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
                    >
                      View {activeStrip.samplePoint} in Atlas
                    </button>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex flex-wrap gap-1.5">
                  {ARM_HEXAGRAM_STRIPS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedStripId(s.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        s.id === activeStrip.id
                          ? 'bg-[#1C1917] border-[#1C1917] text-white'
                          : 'bg-white border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {s.yinCode}–{s.yangCode}
                    </button>
                  ))}
                </div>
              </>
            )}

            {sandboxTab === 'embryology' && (
              <>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] mb-1">
                      Embryological Formation · {activeEmbryo.cells}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      {activeEmbryo.title}
                    </h2>
                    <p className="text-xs text-[#78716C] mt-1 font-medium">
                      {activeEmbryo.meridianLink}
                    </p>
                  </div>

                  <p className="text-sm text-[#44403C] leading-relaxed">{activeEmbryo.detail}</p>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Historical Note · Katsupaku (1341)
                    </p>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      In <em>An Elucidation of Fourteen Meridians</em> (1341), Katsupaku unified
                      the 12 Primary channels with REN (front) and DU (back) from the 8
                      Extraordinary core. <strong>JingLuo</strong> literally means “threads that
                      connect like a net.”
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setEmbryoIdx((i) => Math.max(0, i - 1))}
                    disabled={embryoIdx === 0}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E2DC] text-[#1C1917] disabled:opacity-40 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Previous
                  </button>
                  <span className="text-xs font-mono text-[#78716C] tabular-nums">
                    {embryoIdx + 1} / {EMBRYOLOGY_STAGES.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEmbryoIdx((i) => Math.min(EMBRYOLOGY_STAGES.length - 1, i + 1))
                    }
                    disabled={embryoIdx === EMBRYOLOGY_STAGES.length - 1}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#0F766E] text-white disabled:opacity-40 cursor-pointer"
                  >
                    Next Stage
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: 6-Step Stagnation Cascade & Volcano Pathology Metaphor */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs text-[#78716C]">
              Pathology Pathway · 4 Classical Functions of Meridians
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              How Emotional Stagnation Cascades into Physical Illness
            </h2>
          </div>
          <p className="text-xs font-mono text-[#0F766E] tabular-nums">
            Step {activeCascade.step} of 6
          </p>
        </div>

        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-6">
          {/* Interactive Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {STAGNATION_CASCADE.map((item, idx) => {
              const isCurrent = idx === cascadeStep;
              const isPassed = idx < cascadeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setCascadeStep(idx)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : isPassed
                      ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]'
                      : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E] hover:border-[#D6D3CD]'
                  }`}
                >
                  <div className="text-[11px] font-mono tabular-nums opacity-80">
                    0{item.step}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 leading-snug">{item.label}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2 border-t border-[#E5E2DC]">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                0{activeCascade.step}. {activeCascade.label}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">{activeCascade.mechanism}</p>
              <p className="text-xs text-[#57534E] bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg px-3.5 py-2.5">
                {activeCascade.somaticNote}
              </p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setCascadeStep((s) => Math.max(0, s - 1))}
                  disabled={cascadeStep === 0}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E2DC] text-[#1C1917] disabled:opacity-40 cursor-pointer"
                >
                  Previous Step
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCascadeStep((s) => Math.min(STAGNATION_CASCADE.length - 1, s + 1))
                  }
                  disabled={cascadeStep === STAGNATION_CASCADE.length - 1}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#1C1917] text-white disabled:opacity-40 cursor-pointer"
                >
                  Next Step
                </button>
              </div>
            </div>

            {/* Volcano Pathology Cross-Section SVG */}
            <div className="lg:col-span-5 canvas-grid-bg rounded-xl border border-[#E5E2DC] p-4">
              <svg
                viewBox="0 0 320 175"
                className="w-full h-auto"
                role="img"
                aria-label="Volcano pathology metaphor showing deep internal heat rising to surface skin eruptions"
              >
                <path
                  d="M 24 148 L 116 48 L 204 48 L 296 148 Z"
                  fill="#F5F3EE"
                  stroke="#A8A29E"
                  strokeWidth="1.5"
                />
                {/* Deep Heat Chamber */}
                <ellipse
                  cx="160"
                  cy="132"
                  rx="54"
                  ry="18"
                  fill="#DC2626"
                  fillOpacity={0.18 + cascadeStep * 0.12}
                  stroke="#DC2626"
                  strokeWidth="1.5"
                />
                {/* Rising Meridian Vent */}
                <path
                  d="M 160 120 L 160 44"
                  stroke="#DC2626"
                  strokeWidth={2 + cascadeStep * 0.7}
                  strokeDasharray="5 4"
                  className="edge-flow-animated"
                />
                {/* Surface Eruption */}
                {cascadeStep >= 4 && (
                  <g>
                    <circle cx="160" cy="38" r="8" fill="#DC2626" fillOpacity="0.25" />
                    <circle cx="144" cy="30" r="4" fill="#DC2626" fillOpacity="0.45" />
                    <circle cx="176" cy="28" r="4.5" fill="#D97706" fillOpacity="0.5" />
                  </g>
                )}
                <text x="160" y="18" textAnchor="middle" className="fill-[#1C1917] text-[10px] font-semibold">
                  Exterior Skin (Boils · Cysts · Pain)
                </text>
                <text x="160" y="135" textAnchor="middle" className="fill-[#991B1B] text-[9.5px] font-mono font-semibold">
                  Interior Organ Excess
                </text>
                <text x="160" y="166" textAnchor="middle" className="fill-[#78716C] text-[9px]">
                  Volcano Metaphor: Surface signs trace back to deep internal flow
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Meridian Hierarchy & Six Curious Organs */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: 12/8/16 Channel Architecture */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <p className="text-xs text-[#78716C]">System Overview · 12 / 8 / 16 Channels</p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Channel Architecture
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl divide-y divide-[#E5E2DC]">
            {MERIDIAN_HIERARCHY.map((item) => (
              <div key={item.id} className="p-5 flex items-start gap-4">
                <span className="font-mono text-2xl font-semibold text-[#0F766E] tabular-nums w-10 shrink-0">
                  {item.count}
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[#1C1917]">{item.name}</h3>
                  <p className="text-xs font-medium text-[#44403C]">{item.role}</p>
                  <p className="text-xs text-[#78716C] leading-relaxed">{item.clinicalDetail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Interactive Six Curious Organs */}
        <div className="lg:col-span-7 space-y-5">
          <div>
            <p className="text-xs text-[#78716C]">
              Yang Hollow Form · Yin Storing Function
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              The Six Curious Organs
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SIX_CURIOUS_ORGANS.map((organ) => {
                const isSelected = organ.id === activeCurious.id;
                return (
                  <button
                    key={organ.id}
                    type="button"
                    onClick={() => setSelectedCuriousId(organ.id)}
                    className={`px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#0F766E]/40'
                    }`}
                  >
                    <div className="text-sm font-semibold">{organ.name}</div>
                    <div
                      className={`text-[11px] truncate ${
                        isSelected ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                      }`}
                    >
                      {organ.classicalTitle}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  {activeCurious.name} — {activeCurious.classicalTitle}
                </h3>
                <span className="text-xs font-mono text-[#0F766E]">
                  Governed by {activeCurious.governedBy}
                </span>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed">{activeCurious.nature}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
                  <p className="text-xs font-semibold text-[#1C1917]">Clinical Signs</p>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {activeCurious.clinicalSigns}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1">
                  <p className="text-xs font-semibold text-[#115E59] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Clinical Strategy
                  </p>
                  <p className="text-xs text-[#115E59] leading-relaxed">
                    {activeCurious.treatmentApproach}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
