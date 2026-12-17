import { useState } from 'react';
import { Compass, Layers, Sparkles } from 'lucide-react';
import {
  ANATOMY_TRAINS_CHAINS,
  WUJI_SIX_LEVELS,
} from '../data/meridianMastery/batch3TriadSystems';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';

export function WujiFasciaPanel() {
  const [selectedLevel, setSelectedLevel] = useState<number>(6);
  const [selectedChainId, setSelectedChainId] = useState<string>('sbl');

  const activeLevel =
    WUJI_SIX_LEVELS.find((l) => l.level === selectedLevel) ?? WUJI_SIX_LEVELS[0];
  const activeChain =
    ANATOMY_TRAINS_CHAINS.find((c) => c.id === selectedChainId) ?? ANATOMY_TRAINS_CHAINS[0];

  return (
    <div className="space-y-10">
      {/* Section 1: Six-Level Wuji Plumb-Line Standing Alignment + Six Harmonies */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Interactive Vertical Plumb-Line SVG (5 cols) */}
          <div className="lg:col-span-5 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 320 315"
              className="w-full max-w-[300px] h-auto"
              role="img"
              aria-label="Six-Level Wuji standing alignment plumb line from GV-20 to KI-1"
            >
              {/* Vertical Plumb Line GV-20 -> Lower Dantian -> KI-1 */}
              <line
                x1="120"
                y1="26"
                x2="120"
                y2="290"
                stroke="#0F766E"
                strokeWidth="2.5"
                strokeDasharray="6 4"
                className="edge-flow-animated"
              />
              {/* Simple Standing Silhouette */}
              <circle cx="120" cy="44" r="14" fill="#FFFFFF" stroke="#A8A29E" strokeWidth="1.6" />
              <path
                d="M 88 86 Q 120 74, 152 86 L 146 172 L 154 274 L 136 274 L 122 186 L 118 186 L 104 274 L 86 274 L 94 172 Z"
                fill="#FFFFFF"
                fillOpacity="0.88"
                stroke="#A8A29E"
                strokeWidth="1.6"
              />

              {/* Interactive Level 1..6 Checkpoints */}
              {WUJI_SIX_LEVELS.map((lvl) => {
                const isSel = lvl.level === activeLevel.level;
                return (
                  <g
                    key={lvl.level}
                    onClick={() => setSelectedLevel(lvl.level)}
                    className="cursor-pointer"
                  >
                    <line
                      x1="120"
                      y1={lvl.y}
                      x2="176"
                      y2={lvl.y}
                      stroke={isSel ? '#0F766E' : '#D6D3CD'}
                      strokeWidth={isSel ? 2 : 1}
                    />
                    <circle
                      cx="120"
                      cy={lvl.y}
                      r={isSel ? 10 : 7}
                      fill={isSel ? '#0F766E' : '#FFFFFF'}
                      stroke="#0F766E"
                      strokeWidth="2"
                    />
                    <text
                      x="120"
                      y={lvl.y + 3.5}
                      textAnchor="middle"
                      className={`text-[9px] font-mono font-semibold ${
                        isSel ? 'fill-white' : 'fill-[#0F766E]'
                      }`}
                    >
                      {lvl.level}
                    </text>
                    <text
                      x="182"
                      y={lvl.y + 3.5}
                      className={`text-[10px] font-medium ${
                        isSel ? 'fill-[#0F766E] font-semibold' : 'fill-[#57534E]'
                      }`}
                    >
                      L{lvl.level} · {lvl.title.split(' (')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Alignment Cue + Six Harmonies (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 bg-white">
            <div>
              <p className="text-xs font-mono text-[#0F766E]">
                Chapter 1 · Wuji Axial Root (GV-20 → Lower Dantian → KI-1)
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
                Level {activeLevel.level}: {activeLevel.title}
              </h2>
            </div>

            <p className="text-sm text-[#44403C] leading-relaxed">{activeLevel.cue}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5E2DC]">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                <p className="text-xs font-semibold text-[#1C1917]">
                  Three External Harmonies (Wai San He)
                </p>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  Hands harmonize with Feet · Elbows track Knees · Shoulders move in unison with
                  Hips/Kua (zero knee torque).
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                <p className="text-xs font-semibold text-[#1C1917]">
                  Three Internal Harmonies (Nei San He)
                </p>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  Heart-Mind harmonizes with Intent (Xin ↔ Yi) · Intent leads Qi (Yi ↔ Qi) · Qi
                  expresses as Elastic Strength (Qi ↔ Li).
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {WUJI_SIX_LEVELS.slice()
                .reverse()
                .map((l) => (
                  <button
                    key={l.level}
                    type="button"
                    onClick={() => setSelectedLevel(l.level)}
                    className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                      l.level === activeLevel.level
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E]'
                    }`}
                  >
                    Level {l.level}
                  </button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Anatomy Trains Myofascial Tensegrity + 9-Palace Lattice & Vector Equilibrium */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 9 · ~80% Overlap Between Acupoints &amp; Connective Tissue Planes
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Anatomy Trains Myofascial Tensegrity Chains
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {ANATOMY_TRAINS_CHAINS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedChainId(c.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                  c.id === activeChain.id
                    ? 'bg-[#1C1917] border-[#1C1917] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E]'
                }`}
              >
                {c.meridians}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="font-display text-lg font-semibold text-[#1C1917]">
                {activeChain.chain}
              </h4>
              <span className="text-xs font-mono text-[#0F766E]">{activeChain.meridians}</span>
            </div>
            <p className="text-xs text-[#44403C] font-mono">{activeChain.path}</p>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeChain.role}</p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#0F766E]">
            <Layers className="w-3.5 h-3.5" />
            <span>3×3 Nine-Palace Lattice (9 × 2 = 18) · 4,096 Field</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[#1C1917]">
            3D Tensegrity &amp; Silk-Reeling (Chan Si Jin)
          </h3>
          <div className="space-y-3 text-xs text-[#57534E] leading-relaxed">
            <p className="flex gap-2">
              <Compass className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
              <span>
                <strong>9 Neigong Pearls (Jiu Zhu):</strong> 3 Lower (Ankle, Knee, Hip/Kua) + 3
                Axial Dantians (Sacrum, Mingmen, Thorax) + 3 Upper (Shoulder, Elbow, Wrist) × 2
                bilateral = 18 couplings.
              </span>
            </p>
            <p className="flex gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
              <span>
                <strong>9 Bagua Jiu Gong Patterns:</strong> 3 torque axes across Upper, Middle,
                and Lower San Pan basins × 2 circle directions (Tang Ni Bu, Kou Bu, Bai Bu).
              </span>
            </p>
            <p className="p-3 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-[#115E59]">
              <strong>Chapter 12 Vector Equilibrium (64 × 64 = 4,096):</strong> Continuous{' '}
              <em>Chan Si Jin</em> silk-reeling radiates equalized elastic tension from a calm
              center—stillness inside motion (<em>Dong Zhong Qiu Jing</em>).
            </p>
          </div>
        </div>
      </div>

      <AttachedPlatesStrip
        plateIds={['overlay-2-myofascial']}
        heading="Attached Myofascial Tensegrity & Meridian Chains Plate"
        compact
      />
    </div>
  );
}
