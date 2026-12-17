import { useState } from 'react';
import { ArrowRight, Compass, Hand } from 'lucide-react';
import { parsePointToAtlasTarget } from '../data/meridianMastery/batch3Hexagrams';
import {
  BAGUA_TRIGRAMS,
  NINE_BAOPUZI_SEALS,
} from '../data/meridianMastery/batch3TriadSystems';
import { MeridianCode } from '../types/meridian';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';

interface BaguaCompassPanelProps {
  mode: 'compass' | 'liang-yi';
  onJumpToPoint?: (meridian: MeridianCode, pointCode: string) => void;
}

export function BaguaCompassPanel({
  mode,
  onJumpToPoint,
}: BaguaCompassPanelProps) {
  const [selectedTrigramId, setSelectedTrigramId] = useState<string>('zhen');
  const [selectedSealIdx, setSelectedSealIdx] = useState<number>(0);

  // Liang Yi bottom-to-top 3-bit builder state (L1, L2, L3)
  const [liangBits, setLiangBits] = useState<[0 | 1, 0 | 1, 0 | 1]>([1, 0, 1]);

  const activeTrigram =
    BAGUA_TRIGRAMS.find((t) => t.id === selectedTrigramId) ?? BAGUA_TRIGRAMS[0];
  const activeSeal = NINE_BAOPUZI_SEALS[selectedSealIdx] ?? NINE_BAOPUZI_SEALS[0];

  if (mode === 'liang-yi') {
    const bitString = `${liangBits[0]}${liangBits[1]}${liangBits[2]}`;
    const matched =
      BAGUA_TRIGRAMS.find((t) => t.bits === bitString) ?? BAGUA_TRIGRAMS[0];

    const toggleLine = (idx: 0 | 1 | 2) => {
      setLiangBits((prev) => {
        const next: [0 | 1, 0 | 1, 0 | 1] = [...prev];
        next[idx] = prev[idx] === 1 ? 0 : 1;
        return next;
      });
    };

    return (
      <div className="space-y-8">
        <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Interactive Bottom-to-Top Trigram Builder */}
            <div className="lg:col-span-5 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#0F766E] font-semibold">
                  Bottom → Top Invariant (L1 → L3)
                </span>
                <span className="text-[#78716C] tabular-nums">{bitString}</span>
              </div>

              <div className="space-y-3 py-2">
                {([2, 1, 0] as const).map((lineIdx) => {
                  const isYang = liangBits[lineIdx] === 1;
                  const role =
                    lineIdx === 0
                      ? 'L1 · Earth (Foundation)'
                      : lineIdx === 1
                      ? 'L2 · Human (Center)'
                      : 'L3 · Heaven (Expression)';
                  return (
                    <button
                      key={lineIdx}
                      type="button"
                      onClick={() => toggleLine(lineIdx)}
                      className="w-full p-3.5 rounded-xl bg-white border border-[#E5E2DC] hover:border-[#0F766E] transition-colors flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-xs font-mono text-[#57534E]">{role}</span>
                      <div className="flex items-center gap-3">
                        {isYang ? (
                          <span className="w-24 h-3 rounded bg-[#0F766E] inline-block" />
                        ) : (
                          <span className="w-24 flex justify-between">
                            <span className="w-10 h-3 rounded bg-[#1C1917] inline-block" />
                            <span className="w-10 h-3 rounded bg-[#1C1917] inline-block" />
                          </span>
                        )}
                        <span className="text-xs font-mono font-semibold text-[#1C1917] w-20 text-right">
                          {isYang ? 'Open Palm' : 'Hollow Fist'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#78716C] text-center">
                Click any line to toggle Yang (Open Palm ⚊) vs. Yin (Hollow Fist ⚋)
              </p>
            </div>

            {/* Matched Trigram & Shi/Wei/Bian Strategic Guidance */}
            <div className="lg:col-span-7 p-6 sm:p-8 space-y-5 bg-white">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-[#0F766E]">
                    Chapter 2 · Liang Yi Embodied Polarity Drill
                  </p>
                  <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
                    {matched.symbol} {matched.name} · {matched.element} ({matched.polarity})
                  </h2>
                </div>
                <span className="text-xs font-mono text-[#78716C]">
                  Luo Shu #{matched.luoShu}
                </span>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed">
                <strong>Embodied Hand Cue:</strong> {matched.handDrillCue}
              </p>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5 text-xs text-[#57534E] leading-relaxed">
                <p className="font-semibold text-[#1C1917]">
                  Worked Strategic Lens: Timing (Shi 時) · Position (Wei 位) · Adaptation (Bian 變)
                </p>
                <p>
                  When a project stalls from unchecked expansion (excess Qian ☰), anchor Line 3 with{' '}
                  <strong>Gen (☶ Mountain — Yin·Yin·Yang)</strong> to establish a clean, rooted
                  boundary before consolidating deliverables.
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E5E2DC]">
                {BAGUA_TRIGRAMS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() =>
                      setLiangBits([
                        Number(t.bits[0]) as 0 | 1,
                        Number(t.bits[1]) as 0 | 1,
                        Number(t.bits[2]) as 0 | 1,
                      ])
                    }
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer ${
                      t.bits === bitString
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E]'
                    }`}
                  >
                    {t.symbol} {t.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Compass Mode: Octagonal Later Heaven / Luo Shu Bagua + 8 Mother Palms + 9 Baopuzi Seals
  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Octagonal Compass SVG (6 cols) */}
          <div className="lg:col-span-6 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 420 400"
              className="w-full max-w-[400px] h-auto"
              role="img"
              aria-label="Later Heaven Luo Shu Octagonal Bagua Compass with 4 Fu-Qi coupled chords"
            >
              {/* Outer Octagon Ring */}
              <circle
                cx="210"
                cy="200"
                r="142"
                fill="#FFFFFF"
                fillOpacity="0.9"
                stroke="#D6D3CD"
                strokeWidth="1.5"
              />
              <circle cx="210" cy="200" r="54" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1.5" />

              {/* 4 Fu-Qi Coupled Chords */}
              {[
                ['li', 'kun'],
                ['dui', 'kan'],
                ['qian', 'gen'],
                ['zhen', 'xun'],
              ].map(([aId, bId]) => {
                const a = BAGUA_TRIGRAMS.find((t) => t.id === aId)!;
                const b = BAGUA_TRIGRAMS.find((t) => t.id === bId)!;
                const aRad = ((a.angleDeg - 90) * Math.PI) / 180;
                const bRad = ((b.angleDeg - 90) * Math.PI) / 180;
                const activeChord =
                  activeTrigram.id === aId || activeTrigram.id === bId;
                return (
                  <line
                    key={`${aId}-${bId}`}
                    x1={210 + Math.cos(aRad) * 118}
                    y1={200 + Math.sin(aRad) * 118}
                    x2={210 + Math.cos(bRad) * 118}
                    y2={200 + Math.sin(bRad) * 118}
                    stroke={activeChord ? '#B45309' : '#D6D3CD'}
                    strokeWidth={activeChord ? 2.6 : 1.1}
                    strokeDasharray="5 4"
                  />
                );
              })}

              {/* Center Taiji / Luo Shu 5 */}
              <text x="210" y="195" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-display font-semibold">
                Luo Shu 5
              </text>
              <text x="210" y="211" textAnchor="middle" className="fill-[#78716C] text-[9px] font-mono">
                Later Heaven
              </text>

              {/* 8 Trigram Nodes */}
              {BAGUA_TRIGRAMS.map((t) => {
                const rad = ((t.angleDeg - 90) * Math.PI) / 180;
                const nx = 210 + Math.cos(rad) * 124;
                const ny = 200 + Math.sin(rad) * 124;
                const isSel = t.id === activeTrigram.id;
                return (
                  <g
                    key={t.id}
                    onClick={() => setSelectedTrigramId(t.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSel ? 30 : 25}
                      fill={isSel ? '#0F766E' : '#FFFFFF'}
                      stroke={isSel ? '#115E59' : '#A8A29E'}
                      strokeWidth={isSel ? 2.5 : 1.5}
                    />
                    <text
                      x={nx}
                      y={ny - 5}
                      textAnchor="middle"
                      className={`text-[14px] ${isSel ? 'fill-white' : 'fill-[#1C1917]'}`}
                    >
                      {t.symbol}
                    </text>
                    <text
                      x={nx}
                      y={ny + 10}
                      textAnchor="middle"
                      className={`text-[8.5px] font-mono font-semibold ${
                        isSel ? 'fill-[#CCFBF1]' : 'fill-[#57534E]'
                      }`}
                    >
                      {t.name.split(' ')[0]} · {t.luoShu}
                    </text>
                  </g>
                );
              })}

              <text x="210" y="388" textAnchor="middle" className="fill-[#78716C] text-[9.5px]">
                Dashed lines link the 4 classical Fu-Qi (Host–Guest) Extraordinary Vessel pairs
              </text>
            </svg>
          </div>

          {/* Right Trigram, Mother Palm & Extraordinary Vessel Deck (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#0F766E] font-semibold inline-flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5" />
                  {activeTrigram.direction} · Luo Shu #{activeTrigram.luoShu} · Bits{' '}
                  {activeTrigram.bits}
                </span>
                <span className="text-[#78716C]">{activeTrigram.family}</span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {activeTrigram.symbol} {activeTrigram.name} — {activeTrigram.motherPalm}
                </h2>
                <p className="text-xs text-[#57534E] mt-1">
                  {activeTrigram.element} ({activeTrigram.polarity}) · Zang-Fu:{' '}
                  {activeTrigram.zangFu} · {activeTrigram.bodyPart}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2 text-xs">
                <p className="text-[#44403C] leading-relaxed">
                  <strong className="text-[#1C1917]">Bagua Mother Palm Intent:</strong>{' '}
                  {activeTrigram.martialQuality}
                </p>
                <p className="text-[#44403C] leading-relaxed">
                  <strong className="text-[#1C1917]">{activeTrigram.vessel} Protocol:</strong>{' '}
                  {activeTrigram.vesselProtocol}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-xs">
                <span className="text-[#115E59]">
                  <strong>Confluent Point:</strong> {activeTrigram.confluentPoint} (
                  {activeTrigram.confluentName}) · Fu-Qi Partner: {activeTrigram.coupledPartner}
                </span>
                {onJumpToPoint && (
                  <button
                    type="button"
                    onClick={() => {
                      const t = parsePointToAtlasTarget(activeTrigram.confluentPoint);
                      onJumpToPoint(t.meridian, t.pointCode);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    Open in Atlas <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Nine Baopuzi Hand Seals (Kuji-In) */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 7 · Octagonal Circuit + Center (臨兵鬥者皆陣列在前)
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              The Nine Baopuzi Hand Seals (Kuji-In)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#78716C] tabular-nums">
            Seal {activeSeal.no} of 9
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
          {NINE_BAOPUZI_SEALS.map((seal, idx) => (
            <button
              key={seal.no}
              type="button"
              onClick={() => setSelectedSealIdx(idx)}
              className={`p-2.5 rounded-xl border text-center transition-colors cursor-pointer ${
                idx === selectedSealIdx
                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                  : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#0F766E]/40'
              }`}
            >
              <div className="text-lg font-semibold">{seal.char}</div>
              <div
                className={`text-[10px] font-mono truncate ${
                  idx === selectedSealIdx ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                }`}
              >
                {seal.pinyin.split(' ')[0]}
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#E5E2DC]">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
              <Hand className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>
                {activeSeal.no}. {activeSeal.char} {activeSeal.pinyin} — {activeSeal.mudra}
              </span>
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeSeal.form}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1.5">
            <div className="text-xs font-semibold text-[#115E59]">Meditative / Neidan Focus</div>
            <p className="text-xs text-[#115E59] leading-relaxed">{activeSeal.focus}</p>
          </div>
        </div>
      </div>

      <AttachedPlatesStrip
        plateIds={['plate-3-seals-valves', 'plate-10b-shuo-gua']}
        heading="Attached Bagua Mandala & Canonical Seals Plates"
        compact
      />
    </div>
  );
}
