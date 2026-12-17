import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  FlipHorizontal,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  getCuoGua,
  getHexByBits,
  getHuGua,
  getZongGua,
  HEXAGRAMS_64,
  NINE_CONSULTATION_DOMAINS,
  ORACLE_VALENCE_GROUPS,
  parsePointToAtlasTarget,
  SIXTY_JIAZI,
} from '../data/meridianMastery/batch3Hexagrams';
import { TRIAD_12_CHAPTERS } from '../data/meridianMastery/batch3TriadSystems';
import {
  getPlateForHexagram,
  TRIAD_VISUAL_PLATES,
} from '../data/meridianMastery/batch3VisualPlates';
import { useWorkspacePlates } from '../context/WorkspacePlatesContext';
import { MeridianCode } from '../types/meridian';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';
import { WorkspacePlatesHub } from './WorkspacePlatesHub';

export type TriadLabTab = 'hexagrams' | 'matrix' | 'jiazi' | 'plates';

interface TriadHexagramLabProps {
  onJumpToPoint: (meridian: MeridianCode, pointCode: string) => void;
  onJumpToOrganClock: () => void;
  initialTab?: TriadLabTab;
}

type LabTab = TriadLabTab;

function HexagramSvgLines({
  bits,
  onToggleLine,
}: {
  bits: string;
  onToggleLine?: (lineIdx: number) => void;
}) {
  // bits[0] = L1 (bottom), bits[5] = L6 (top)
  return (
    <svg
      viewBox="0 0 260 216"
      className="w-full max-w-[260px] h-auto mx-auto"
      role="img"
      aria-label={`Hexagram lines ${bits}`}
    >
      {[5, 4, 3, 2, 1, 0].map((lineIdx, rowIdx) => {
        const isYang = bits[lineIdx] === '1';
        const y = 22 + rowIdx * 31;
        const isCenter = lineIdx === 1 || lineIdx === 4; // L2 & L5 Zhong centrality
        const isCorrect =
          (isYang && lineIdx % 2 === 0) || (!isYang && lineIdx % 2 === 1);

        return (
          <g
            key={lineIdx}
            onClick={() => onToggleLine?.(lineIdx)}
            className={onToggleLine ? 'cursor-pointer group' : ''}
          >
            {/* Hover hit zone */}
            <rect
              x="28"
              y={y - 10}
              width="204"
              height="24"
              rx="6"
              fill={isCenter ? '#F0FDFA' : 'transparent'}
              stroke={isCenter ? '#99F6E4' : 'transparent'}
              strokeWidth="1"
            />
            <text
              x="16"
              y={y + 6}
              textAnchor="middle"
              className="fill-[#78716C] text-[10px] font-mono tabular-nums"
            >
              L{lineIdx + 1}
            </text>

            {isYang ? (
              <rect
                x="42"
                y={y - 4}
                width="148"
                height="11"
                rx="3"
                fill="#0F766E"
              />
            ) : (
              <>
                <rect
                  x="42"
                  y={y - 4}
                  width="64"
                  height="11"
                  rx="3"
                  fill="#1C1917"
                />
                <rect
                  x="126"
                  y={y - 4}
                  width="64"
                  height="11"
                  rx="3"
                  fill="#1C1917"
                />
              </>
            )}

            <text
              x="202"
              y={y + 5}
              className="fill-[#57534E] text-[9px] font-mono"
            >
              {isYang ? 'Yang' : 'Yin'}
              {isCenter ? ' · Mid' : ''}
              {isCorrect ? ' ✓' : ''}
            </text>
          </g>
        );
      })}
      {/* Upper / Lower Trigram divider */}
      <line
        x1="34"
        y1="108"
        x2="228"
        y2="108"
        stroke="#D6D3CD"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
    </svg>
  );
}

export function TriadHexagramLab({
  onJumpToPoint,
  onJumpToOrganClock,
  initialTab = 'hexagrams',
}: TriadHexagramLabProps) {
  const { resolvedPlates } = useWorkspacePlates();
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);
  const [selectedHexNum, setSelectedHexNum] = useState<number>(42); // #42 Yi (Fu-Qi Wood exemplar)
  const [hexSearch, setHexSearch] = useState('');
  const [hexFilter, setHexFilter] = useState<'all' | 'fuqi' | 'dualt1'>('all');

  const [selectedChapter, setSelectedChapter] = useState<number>(10);
  const [jiaziFilter, setJiaziFilter] = useState<'all' | 'Generating' | 'Controlling' | 'Same'>(
    'all'
  );
  const [jiaziSearch, setJiaziSearch] = useState('');

  const activeHex =
    HEXAGRAMS_64.find((h) => h.number === selectedHexNum) ?? HEXAGRAMS_64[0];
  const cuoHex = getCuoGua(activeHex);
  const zongHex = getZongGua(activeHex);
  const huHex = getHuGua(activeHex);

  const handleToggleBit = (lineIdx: number) => {
    const chars = activeHex.bits.split('');
    chars[lineIdx] = chars[lineIdx] === '1' ? '0' : '1';
    const next = getHexByBits(chars.join(''));
    if (next) setSelectedHexNum(next.number);
  };

  const handlePointClick = (rawCode: string) => {
    const target = parsePointToAtlasTarget(rawCode);
    onJumpToPoint(target.meridian, target.pointCode);
  };

  const filteredHexagrams = useMemo(() => {
    const q = hexSearch.trim().toLowerCase();
    return HEXAGRAMS_64.filter((h) => {
      if (hexFilter === 'fuqi' && !h.isFuQi) return false;
      if (hexFilter === 'dualt1' && !h.isDualT1) return false;
      if (!q) return true;
      return (
        String(h.number) === q ||
        h.name.toLowerCase().includes(q) ||
        h.english.toLowerCase().includes(q) ||
        h.wuShu.toLowerCase().includes(q) ||
        h.lgbfUpper.toLowerCase().includes(q) ||
        h.lgbfLower.toLowerCase().includes(q) ||
        h.hostMeridian.toLowerCase().includes(q)
      );
    });
  }, [hexSearch, hexFilter]);

  const filteredJiazi = useMemo(() => {
    const q = jiaziSearch.trim().toLowerCase();
    return SIXTY_JIAZI.filter((j) => {
      if (jiaziFilter !== 'all' && j.relation !== jiaziFilter) return false;
      if (!q) return true;
      return (
        String(j.no) === q ||
        j.ganzhi.toLowerCase().includes(q) ||
        j.stemElement.toLowerCase().includes(q) ||
        j.branchElement.toLowerCase().includes(q) ||
        j.image.toLowerCase().includes(q)
      );
    });
  }, [jiaziFilter, jiaziSearch]);

  const activeChapter =
    TRIAD_12_CHAPTERS.find((c) => c.chapter === selectedChapter) ?? TRIAD_12_CHAPTERS[0];

  // Ying Resonance pairs: L1<->L4, L2<->L5, L3<->L6
  const yingPairs = [
    { pair: 'L1 ↔ L4', resonant: activeHex.bits[0] !== activeHex.bits[3] },
    { pair: 'L2 ↔ L5', resonant: activeHex.bits[1] !== activeHex.bits[4] },
    { pair: 'L3 ↔ L6', resonant: activeHex.bits[2] !== activeHex.bits[5] },
  ];
  const hammingWeight = activeHex.bits.split('').filter((b) => b === '1').length;

  return (
    <div className="space-y-10">
      {/* Editorial Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#E5E2DC] pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
            <span>Triad Blueprint (Motion · Mind · Medicine)</span>
            <span aria-hidden="true">·</span>
            <span>64 Hexagrams · 12 Geometric Primitives · 60 Jiazi</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Triad 64-Hexagram Bijection &amp; Geometric Matrix
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Toggle individual hexagram lines bottom-to-top to compute Cuo, Zong, and Hu Gua
            transformations alongside Ling Gui Ba Fa confluent pairs and Wu Shu command points, or
            explore the 12-chapter geometric escalation (`1 → 4,096`) and 60 Jiazi cycle.
          </p>
        </div>

        <button
          type="button"
          onClick={onJumpToOrganClock}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6] self-start lg:self-auto whitespace-nowrap cursor-pointer"
        >
          <Clock className="w-3.5 h-3.5 text-[#0F766E]" />
          Open 24h Sovereign Organ Clock
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* Top Section Switcher */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6] rounded-xl w-fit">
        {(
          [
            { id: 'hexagrams', label: '64-Hexagram Meridian Lab' },
            { id: 'matrix', label: '12-Chapter Matrix (1 → 4,096)' },
            { id: 'jiazi', label: '60 Jiazi Gears & Oracle Lexicon' },
            { id: 'plates', label: `Visual Plates (${TRIAD_VISUAL_PLATES.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#1C1917] shadow-sm'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 4: GOOGLE DOCS & DRIVE VISUAL PLATES HUB */}
      {activeTab === 'plates' && <WorkspacePlatesHub />}

      {/* TAB 1: 64-HEXAGRAM MERIDIAN BIJECTION & BITWISE BUILDER */}
      {activeTab === 'hexagrams' && (
        <div className="space-y-8">
          {/* Two-Zone Interactive Builder & Readout */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Interactive Line Builder (5 cols) */}
              <div className="lg:col-span-5 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col justify-between gap-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[#0F766E] tabular-nums">
                    #{activeHex.number} · {activeHex.bits}
                  </span>
                  <span className="font-mono text-[#78716C] tabular-nums">
                    Hamming Shell {hammingWeight} / 6 Yang
                  </span>
                </div>

                <div>
                  <HexagramSvgLines bits={activeHex.bits} onToggleLine={handleToggleBit} />
                  <p className="text-center text-[11px] text-[#78716C] mt-2">
                    Click any line (L1 bottom → L6 top) to flip Yin/Yang live · ✓ = Correct (Zheng)
                  </p>
                </div>

                {/* Ying Resonance Bar */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-[#E5E2DC]">
                  {yingPairs.map((y) => (
                    <div
                      key={y.pair}
                      className="p-2 rounded-lg bg-white border border-[#E5E2DC] text-center"
                    >
                      <div className="text-[10px] font-mono text-[#78716C]">{y.pair}</div>
                      <div
                        className={`text-[11px] font-semibold mt-0.5 ${
                          y.resonant ? 'text-[#0F766E]' : 'text-[#A8A29E]'
                        }`}
                      >
                        {y.resonant ? '● Resonant' : '○ Same Pole'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Canonical & Neuroanatomical Bijection Panel (7 cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 bg-white">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E]">
                      Upper: {activeHex.upperTrigram} / Lower: {activeHex.lowerTrigram} · Host:{' '}
                      {activeHex.hostMeridian}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-0.5">
                      #{activeHex.number} {activeHex.name} ({activeHex.english})
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    {activeHex.isFuQi && (
                      <span className="text-[#B45309] font-semibold">★ Fu-Qi Coupled Pair</span>
                    )}
                    {activeHex.isDualT1 && (
                      <span className="text-[#0F766E] font-semibold">◆ Dual-T1 Empirical Node</span>
                    )}
                  </div>
                </div>

                {/* Three Orthogonal Routing Axes */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <div className="text-[11px] text-[#78716C]">
                      Axis A · Ling Gui Ba Fa (Master + Host)
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handlePointClick(activeHex.lgbfUpper)}
                        className="font-mono text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        {activeHex.lgbfUpper}
                      </button>
                      <span className="text-xs text-[#A8A29E]">+</span>
                      <button
                        type="button"
                        onClick={() => handlePointClick(activeHex.lgbfLower)}
                        className="font-mono text-sm font-semibold text-[#0F766E] hover:underline cursor-pointer"
                      >
                        {activeHex.lgbfLower}
                      </button>
                    </div>
                    <p className="text-[11px] text-[#57534E]">
                      8 Extraordinary Vessel Confluent pair
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <div className="text-[11px] text-[#78716C]">Axis B · Canonical Wu Shu</div>
                    <button
                      type="button"
                      onClick={() => handlePointClick(activeHex.wuShu)}
                      className="inline-flex items-center gap-1 font-mono text-sm font-semibold text-[#1C1917] hover:text-[#0F766E] cursor-pointer"
                    >
                      {activeHex.wuShu}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <p className="text-[11px] text-[#57534E]">
                      Primary Five-Shu command point ({activeHex.hostMeridian})
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <div className="text-[11px] text-[#78716C]">Layer 2 · Neuroanatomy Tier</div>
                    <div className="flex flex-wrap gap-x-2 gap-y-1">
                      {activeHex.layer2Nodes.map((node) => (
                        <button
                          key={node}
                          type="button"
                          onClick={() => handlePointClick(node)}
                          className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                        >
                          {node}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-[#57534E]">Click any code to inspect in Atlas</p>
                  </div>
                </div>

                {/* Live Geometric Symmetry Operations: Cuo / Zong / Hu Gua */}
                <div className="space-y-2.5 pt-2 border-t border-[#E5E2DC]">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                    <FlipHorizontal className="w-3.5 h-3.5 text-[#0F766E]" />
                    <span>Live Geometric Transformations (Click to Jump)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      {
                        label: 'Cuo Gua (~H · Invert All 6)',
                        target: cuoHex,
                      },
                      {
                        label: 'Zong Gua (Vertical Flip)',
                        target: zongHex,
                      },
                      {
                        label: 'Hu Gua (Nuclear Core L2–L5)',
                        target: huHex,
                      },
                    ].map((op) => (
                      <button
                        key={op.label}
                        type="button"
                        onClick={() => setSelectedHexNum(op.target.number)}
                        className="p-3 rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] hover:border-[#0F766E] text-left transition-colors cursor-pointer"
                      >
                        <div className="text-[10.5px] text-[#78716C]">{op.label}</div>
                        <div className="text-xs font-semibold text-[#1C1917] mt-1 font-mono tabular-nums">
                          #{op.target.number} {op.target.name}
                        </div>
                        <div className="text-[11px] text-[#0F766E] mt-0.5 font-mono">
                          {op.target.bits} · {op.target.wuShu}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete 64-Hexagram Interactive Matrix */}
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                  Complete 64 King Wen Hexagram Matrix (Deterministic Canon)
                </h3>
                <p className="text-xs text-[#78716C]">
                  8 Fu-Qi Coupled Pairs · 3 Dual-T1 Empirical Intersections (#23, #39, #52) · 46
                  WHO Wu Shu points
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={hexSearch}
                    onChange={(e) => setHexSearch(e.target.value)}
                    placeholder="Filter #, name, point..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#1C1917] w-44 focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
                  {(
                    [
                      { id: 'all', label: 'All 64' },
                      { id: 'fuqi', label: 'Fu-Qi (8)' },
                      { id: 'dualt1', label: 'Dual-T1 (3)' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setHexFilter(f.id)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                        hexFilter === f.id
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
              {filteredHexagrams.map((h) => {
                const isSel = h.number === activeHex.number;
                return (
                  <button
                    key={h.number}
                    type="button"
                    onClick={() => setSelectedHexNum(h.number)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : h.isDualT1
                        ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#1C1917] hover:border-[#0F766E]'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#A8A29E]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono tabular-nums">
                      <span className={isSel ? 'text-[#CCFBF1]' : 'text-[#78716C]'}>
                        #{h.number}
                      </span>
                      <span className={isSel ? 'text-white' : 'text-[#0F766E]'}>
                        {h.isFuQi ? '★' : h.isDualT1 ? '◆' : h.wuShu}
                      </span>
                    </div>
                    <div className="text-xs font-semibold truncate mt-0.5">{h.name}</div>
                    <div
                      className={`text-[10px] font-mono truncate ${
                        isSel ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                      }`}
                    >
                      {h.lgbfUpper}+{h.lgbfLower}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {(() => {
            const hexPlate = getPlateForHexagram(activeHex.number);
            const showHexCard =
              hexPlate &&
              (hexPlate.category === 'hexagram-card' || Boolean(resolvedPlates[hexPlate.id]));
            return (
              <AttachedPlatesStrip
                plateIds={
                  showHexCard && hexPlate
                    ? [hexPlate.id, 'plate-10a-architecture', 'plate-10c-q6-hypercube']
                    : ['plate-10a-architecture', 'plate-10c-q6-hypercube']
                }
                heading={
                  showHexCard
                    ? `Attached Visual Plates · Hexagram #${activeHex.number} (${activeHex.name}) & Architecture`
                    : 'Attached Visual Plates · Unified Triad Architecture & Q6 Hypercube'
                }
                compact
              />
            );
          })()}
        </div>
      )}

      {/* TAB 2: 12-CHAPTER GEOMETRIC MATRIX (1 -> 4,096) */}
      {activeTab === 'matrix' && (
        <div className="space-y-8">
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                  Canonical 12-Chapter Geometric Escalation (1 → 4,096)
                </h2>
                <p className="text-xs text-[#78716C]">
                  Click any geometric primitive across the Four Neidan Tiers (Zhuji → Lianjing Huaqi
                  → Lianqi Huashen → Lianshen Huanxu)
                </p>
              </div>
              <span className="text-xs font-mono text-[#0F766E]">
                Ch. {activeChapter.chapter} · {activeChapter.dimension}
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {TRIAD_12_CHAPTERS.map((ch) => {
                const isSel = ch.chapter === activeChapter.chapter;
                return (
                  <button
                    key={ch.chapter}
                    type="button"
                    onClick={() => setSelectedChapter(ch.chapter)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSel
                        ? 'bg-[#0F766E] border-[#0F766E] text-white'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#0F766E]/50'
                    }`}
                  >
                    <div
                      className={`text-[10px] font-mono tabular-nums ${
                        isSel ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                      }`}
                    >
                      Ch. {String(ch.chapter).padStart(2, '0')} · {ch.primaryPillar}
                    </div>
                    <div className="font-mono text-lg font-semibold mt-0.5 tabular-nums">
                      {ch.numberPrimitive}
                    </div>
                    <div
                      className={`text-[11px] truncate ${
                        isSel ? 'text-white' : 'text-[#57534E]'
                      }`}
                    >
                      {ch.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Deep Breakdown */}
            <div className="pt-5 border-t border-[#E5E2DC] space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs font-mono text-[#0F766E]">
                    {activeChapter.tier} · {activeChapter.geometry}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
                    Chapter {activeChapter.chapter} — [{activeChapter.numberPrimitive}]{' '}
                    {activeChapter.title}
                  </h3>
                </div>
                <span className="text-xs text-[#57534E]">
                  Primary Pillar: <strong>{activeChapter.primaryPillar}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                  <p className="text-xs font-semibold text-[#1C1917] inline-flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#0F766E]" />
                    Motion · Kungfu &amp; Neigong
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {activeChapter.motionSummary}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                  <p className="text-xs font-semibold text-[#1C1917] inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#0F766E]" />
                    Mind · I-Ching Pattern
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {activeChapter.mindSummary}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                  <p className="text-xs font-semibold text-[#1C1917] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" />
                    Medicine · TCM Regulation
                  </p>
                  <p className="text-xs text-[#57534E] leading-relaxed">
                    {activeChapter.medicineSummary}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-xs text-[#115E59]">
                <strong>Human Potential Milestone:</strong> {activeChapter.milestone}
              </div>
            </div>
          </div>

          {/* Two-Track Pacing & Daily Execution Loop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Geometry-First Daily Loop (60–90 min/day)
              </h3>
              <ol className="space-y-2 text-xs text-[#57534E] leading-relaxed list-decimal list-inside">
                <li>
                  <strong>Visual Anchor (2 min):</strong> Study the chapter’s geometric blueprint.
                </li>
                <li>
                  <strong>Motion (30–45 min):</strong> Embody the geometry in Qigong, Neigong, or
                  Bagua circle walking.
                </li>
                <li>
                  <strong>Mind (15 min):</strong> Map lines, trigrams, or cyclical timing in a
                  structured journal.
                </li>
                <li>
                  <strong>Medicine (15–20 min):</strong> Seal via breath pacing, palpation, Six
                  Healing Sounds, and Si Zhen self-audit.
                </li>
              </ol>
            </div>

            <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Two-Track Pacing (Core vs. Deep Lineage)
              </h3>
              <div className="divide-y divide-[#E5E2DC] text-xs">
                <div className="py-2 flex justify-between gap-4">
                  <span className="font-semibold text-[#1C1917]">Track A · Core 12-Month</span>
                  <span className="text-[#57534E] text-right">
                    4 wks/chapter · 45–60 min/day · Classical Wuji, Dao Yin, Bagua
                  </span>
                </div>
                <div className="py-2 flex justify-between gap-4">
                  <span className="font-semibold text-[#1C1917]">Track B · Deep Lineage</span>
                  <span className="text-[#57534E] text-right">
                    2–5+ yrs competency gated · 90–180 min/day · Neidan Orbits (decoupled from Mo
                    Pai)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <AttachedPlatesStrip
            plateIds={[
              'hex-sw-01-cockpit',
              'hex-sw-02-circuit-breaker',
              'hex-sw-03-breath-bus',
              'hex-sw-04-breath-dsp',
            ]}
            heading="Appendix A · Digital Telemetry & Software Instrumentation Plates (HEX-SW-01 – HEX-SW-04)"
            compact
          />
        </div>
      )}

      {/* TAB 3: 60 JIAZI STEM-BRANCH GEARS & ORACLE VALENCE LEXICON */}
      {activeTab === 'jiazi' && (
        <div className="space-y-8">
          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                  Complete 60 Jiazi (Sexagenary Stem–Branch Cycle)
                </h2>
                <p className="text-xs text-[#78716C]">
                  10 Heavenly Stems (天干) × 12 Earthly Branches (地支) interlocking into 60
                  elemental archetypes
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={jiaziSearch}
                    onChange={(e) => setJiaziSearch(e.target.value)}
                    placeholder="Search Jia-Zi, Fire, image..."
                    className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] text-[#1C1917] w-48 focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
                  {(['all', 'Generating', 'Controlling', 'Same'] as const).map((rel) => (
                    <button
                      key={rel}
                      type="button"
                      onClick={() => setJiaziFilter(rel)}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                        jiaziFilter === rel
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {rel === 'all' ? 'All 60' : rel}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[520px] overflow-y-auto pr-1">
              {filteredJiazi.map((j) => (
                <div
                  key={j.no}
                  className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
                      {String(j.no).padStart(2, '0')} · {j.ganzhi}
                    </span>
                    <span
                      className={`text-[11px] font-mono font-medium ${
                        j.relation === 'Generating'
                          ? 'text-[#0F766E]'
                          : j.relation === 'Controlling'
                          ? 'text-[#B45309]'
                          : 'text-[#57534E]'
                      }`}
                    >
                      {j.relationDetail}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#78716C]">
                    Stem: {j.stemElement} · Branch: {j.branchElement}
                  </p>
                  <p className="text-xs text-[#44403C] leading-relaxed">{j.image}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Oracle Valence Lexicon & 9 Consultation Domains */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Classical I-Ching Oracle Valence Lexicon
              </h3>
              <div className="divide-y divide-[#E5E2DC]">
                {ORACLE_VALENCE_GROUPS.map((g) => (
                  <div key={g.tier} className="py-3 space-y-1">
                    <div className="text-xs font-semibold" style={{ color: g.color }}>
                      {g.tier}
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">{g.terms}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                Nine Consultation Domains
              </h3>
              <div className="divide-y divide-[#E5E2DC]">
                {NINE_CONSULTATION_DOMAINS.map((d) => (
                  <div key={d.group} className="py-3 space-y-1">
                    <div className="text-xs font-mono font-semibold text-[#0F766E]">{d.group}</div>
                    <p className="text-xs text-[#44403C] leading-relaxed">{d.items}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
