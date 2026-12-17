import { useState } from 'react';
import { ArrowRight, Clock, Flame, Snowflake, Sun } from 'lucide-react';
import { parsePointToAtlasTarget } from '../data/meridianMastery/batch3Hexagrams';
import {
  NINE_CORE_ZANGFU_PATTERNS,
  ORGAN_CLOCK_12,
  SOLAR_TERMS_24,
} from '../data/meridianMastery/batch3TriadSystems';
import { getPlateForClockBranch } from '../data/meridianMastery/batch3VisualPlates';
import { MeridianCode } from '../types/meridian';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';

interface OrganClockPanelProps {
  mode: 'clock' | 'zangfu';
  onJumpToPoint: (meridian: MeridianCode, pointCode: string) => void;
  onSelectPairId: (pairId: string) => void;
}

export function OrganClockPanel({
  mode,
  onJumpToPoint,
  onSelectPairId,
}: OrganClockPanelProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(0); // 03:00-05:00 Lung Yin
  const [selectedSeasonId, setSelectedSeasonId] = useState<string>('spring');

  const activeSlot = ORGAN_CLOCK_12[selectedIdx] ?? ORGAN_CLOCK_12[0];
  const activeSeason =
    SOLAR_TERMS_24.find((s) => s.id === selectedSeasonId) ?? SOLAR_TERMS_24[0];

  if (mode === 'zangfu') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-[#0F766E]">
                9 Core Zang-Fu Axes × 2 Polarities = 18 Clinical Patterns
              </p>
              <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
                Zang-Fu Pattern Differentiation &amp; Embodied Pairings
              </h2>
            </div>
            <span className="text-xs text-[#78716C]">
              Formulas shown strictly for educational Jun-Chen-Zuo-Shi literacy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {NINE_CORE_ZANGFU_PATTERNS.map((item) => (
              <div
                key={item.pattern}
                className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#1C1917]">
                      {item.pattern}
                    </h3>
                  </div>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    <strong className="text-[#1C1917]">Signs:</strong> {item.signs}
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed">
                    <strong className="text-[#0F766E]">Practice &amp; Points:</strong>{' '}
                    {item.pairing}
                  </p>
                </div>
                <div className="pt-2.5 border-t border-[#E5E2DC] text-[11px] font-mono text-[#78716C]">
                  Formula Archetype: {item.formula}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Interactive 24-Hour Sovereign Organ Clock SVG + Solar Terms
  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Circular Dodecagon Clock SVG (7 cols) */}
          <div className="lg:col-span-7 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col items-center justify-center">
            <svg
              viewBox="0 0 460 440"
              className="w-full max-w-[440px] h-auto"
              role="img"
              aria-label="24-Hour TCM Organ Clock with 12 Earthly Branches and 12 Sovereign Hexagrams"
            >
              {/* Martial Fire (Left Ascent) vs Civil Fire (Right Descent) Semi-Arcs */}
              <path
                d="M 230 400 A 180 180 0 0 1 230 40"
                fill="none"
                stroke="#B45309"
                strokeWidth="3"
                strokeDasharray="6 5"
                opacity="0.55"
              />
              <path
                d="M 230 40 A 180 180 0 0 1 230 400"
                fill="none"
                stroke="#0F766E"
                strokeWidth="3"
                strokeDasharray="6 5"
                opacity="0.55"
              />

              {/* Outer & Inner Rings */}
              <circle cx="230" cy="220" r="154" fill="#FFFFFF" fillOpacity="0.9" stroke="#D6D3CD" strokeWidth="1.5" />
              <circle cx="230" cy="220" r="76" fill="#FAF9F6" stroke="#E5E2DC" strokeWidth="1.5" />

              {/* Center Four Timeless Vessels */}
              <text x="230" y="198" textAnchor="middle" className="fill-[#1C1917] text-[10px] font-mono font-semibold">
                #1 Qian · #2 Kun
              </text>
              <text x="230" y="216" textAnchor="middle" className="fill-[#0F766E] text-[11px] font-display font-semibold">
                24h Organ Clock
              </text>
              <text x="230" y="234" textAnchor="middle" className="fill-[#57534E] text-[9.5px] font-mono">
                #29 Kan · #30 Li
              </text>
              <text x="230" y="250" textAnchor="middle" className="fill-[#78716C] text-[9px] font-mono">
                #63 / #64 Axis
              </text>

              {/* Arc Labels */}
              <text x="32" y="220" textAnchor="middle" transform="rotate(-90 32 220)" className="fill-[#B45309] text-[9.5px] font-mono font-semibold">
                MARTIAL FIRE ASCENT (JIN YANG HUO)
              </text>
              <text x="428" y="220" textAnchor="middle" transform="rotate(90 428 220)" className="fill-[#0F766E] text-[9.5px] font-mono font-semibold">
                CIVIL FIRE DESCENT (TUI YIN FU)
              </text>

              {/* 12 Interactive Branch Nodes (placed so Wu/11-13 is top 12 o'clock and Zi/23-01 is bottom 6 o'clock!) */}
              {ORGAN_CLOCK_12.map((slot, idx) => {
                // Index 4 (Wu, 11-13 HT) = -90 deg (top); each step +30 deg clockwise
                const angleDeg = -90 + (idx - 4) * 30;
                const rad = (angleDeg * Math.PI) / 180;
                const nx = 230 + Math.cos(rad) * 120;
                const ny = 220 + Math.sin(rad) * 120;
                const isSel = idx === selectedIdx;
                const isMuyu = slot.firePhase === 'Muyu (Bathing)';
                const isMartial = slot.firePhase === 'Martial Fire (Ascent)';

                const ringColor = isMuyu
                  ? '#1D4ED8'
                  : isMartial
                  ? '#B45309'
                  : '#0F766E';

                return (
                  <g
                    key={slot.branch}
                    onClick={() => setSelectedIdx(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={nx}
                      cy={ny}
                      r={isSel ? 27 : 22}
                      fill={isSel ? ringColor : '#FFFFFF'}
                      stroke={ringColor}
                      strokeWidth={isSel ? 2.5 : 1.5}
                    />
                    <text
                      x={nx}
                      y={ny - 4}
                      textAnchor="middle"
                      className={`text-[10.5px] font-mono font-semibold ${
                        isSel ? 'fill-white' : 'fill-[#1C1917]'
                      }`}
                    >
                      {slot.meridianCode}
                    </text>
                    <text
                      x={nx}
                      y={ny + 8}
                      textAnchor="middle"
                      className={`text-[8px] font-mono ${
                        isSel ? 'fill-white/90' : 'fill-[#78716C]'
                      }`}
                    >
                      {slot.branch} {slot.hanzi}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Right Active Circadian Slot Deck (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#0F766E] font-semibold tabular-nums">
                  {activeSlot.window} · {activeSlot.branch} ({activeSlot.hanzi})
                </span>
                <span className="text-[#78716C]">{activeSlot.division}</span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {activeSlot.meridianName} ({activeSlot.meridianCode})
                </h2>
                <p className="text-xs text-[#57534E] mt-1">
                  Sovereign Hexagram: <strong>{activeSlot.sovereignHexName}</strong> ·{' '}
                  {activeSlot.extraordinaryVessel}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#B45309]">
                {activeSlot.firePhase === 'Martial Fire (Ascent)' ? (
                  <Flame className="w-3.5 h-3.5" />
                ) : activeSlot.firePhase === 'Muyu (Bathing)' ? (
                  <Sun className="w-3.5 h-3.5 text-[#1D4ED8]" />
                ) : (
                  <Snowflake className="w-3.5 h-3.5 text-[#0F766E]" />
                )}
                <span>{activeSlot.firePhase}</span>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-[#78716C]">Horary Point (Ben Xue)</span>
                  <button
                    type="button"
                    onClick={() => {
                      const t = parsePointToAtlasTarget(activeSlot.horaryPoint);
                      onJumpToPoint(t.meridian, t.pointCode);
                    }}
                    className="font-mono font-semibold text-[#0F766E] hover:underline cursor-pointer"
                  >
                    {activeSlot.horaryPoint} ({activeSlot.horaryName}) →
                  </button>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#78716C]">Entry–Exit Loop ({activeSlot.whoCount} pts)</span>
                  <span className="font-mono text-[#1C1917] text-right">
                    {activeSlot.entryExit}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#78716C]">Emotional Alchemy</span>
                  <span className="font-medium text-[#1C1917]">{activeSlot.emotionToVirtue}</span>
                </div>
              </div>

              <p className="text-sm text-[#44403C] leading-relaxed">
                <strong>Cultivation Alignment:</strong> {activeSlot.cultivationAlignment}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onSelectPairId(activeSlot.organPairId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] cursor-pointer"
              >
                Open {activeSlot.meridianName} Organ Pair
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono text-[#78716C] inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                12 Branches
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 24 Solar Terms (Jieqi) Seasonal Rhythm */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#78716C]">Circannual Alignment · 24 Jieqi</p>
            <h3 className="font-display text-xl font-semibold text-[#1C1917]">
              The 24 Solar Terms
            </h3>
          </div>
          <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg self-start">
            {SOLAR_TERMS_24.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSeasonId(s.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize cursor-pointer ${
                  s.id === activeSeason.id
                    ? 'bg-white text-[#1C1917] shadow-sm'
                    : 'text-[#57534E]'
                }`}
              >
                {s.id}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {activeSeason.terms.map((term) => (
            <div
              key={term}
              className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] text-xs font-medium text-[#1C1917]"
            >
              {term}
            </div>
          ))}
        </div>

        <p className="text-xs text-[#44403C] bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl px-4 py-3 leading-relaxed">
          <strong>{activeSeason.season}:</strong> {activeSeason.focus}
        </p>
      </div>

      {/* Attached Google Docs & Drive Plates for Active Hour & 24h Sovereign Clock */}
      {(() => {
        const phasePlate = getPlateForClockBranch(selectedIdx);
        return (
          <AttachedPlatesStrip
            plateIds={['plate-2-huohou-clock', ...(phasePlate ? [phasePlate.id] : [])]}
            heading={`Attached Visual Plates · ${activeSlot.meridianName} (${activeSlot.window}) & Huohou Clock`}
            compact
          />
        );
      })()}
    </div>
  );
}
