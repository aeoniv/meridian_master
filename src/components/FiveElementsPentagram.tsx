import { useState } from 'react';
import { ArrowRight, Compass, Flame, Leaf, Mountain, Sparkles, Waves } from 'lucide-react';
import {
  ELEMENT_BY_ID,
  FIVE_ELEMENTS,
  PENTAGRAM_MODE_INFO,
} from '../data/meridianMastery/foundations';
import { FIVE_ANIMAL_LINEAGES } from '../data/meridianMastery/batch3TriadSystems';
import { ElementId, PentagramMode } from '../types/meridian';

interface FiveElementsPentagramProps {
  selectedElement: ElementId;
  onSelectElement: (id: ElementId) => void;
  onJumpToOrganPair: (elementId: ElementId) => void;
}

const NODE_POSITIONS: Record<ElementId, { x: number; y: number }> = {
  fire: { x: 260, y: 74 },
  earth: { x: 432, y: 198 },
  metal: { x: 368, y: 392 },
  water: { x: 152, y: 392 },
  wood: { x: 88, y: 198 },
};

const GENERATING_EDGES: [ElementId, ElementId][] = [
  ['wood', 'fire'],
  ['fire', 'earth'],
  ['earth', 'metal'],
  ['metal', 'water'],
  ['water', 'wood'],
];

const CONTROLLING_EDGES: [ElementId, ElementId][] = [
  ['wood', 'earth'],
  ['earth', 'water'],
  ['water', 'fire'],
  ['fire', 'metal'],
  ['metal', 'wood'],
];

const INSULTING_EDGES: [ElementId, ElementId][] = [
  ['earth', 'wood'],
  ['water', 'earth'],
  ['fire', 'water'],
  ['metal', 'fire'],
  ['wood', 'metal'],
];

const CORRESPONDENCE_ROWS: { label: string; key: keyof (typeof FIVE_ELEMENTS)[number] }[] = [
  { label: 'Yin Organ (Zang)', key: 'yinOrgans' },
  { label: 'Yang Organ (Fu)', key: 'yangOrgans' },
  { label: 'Emotion', key: 'emotion' },
  { label: 'Orifice', key: 'orifice' },
  { label: 'Tissue', key: 'tissue' },
  { label: 'Liquid', key: 'liquid' },
  { label: 'Sense', key: 'sense' },
  { label: 'Voice / Sound', key: 'voice' },
  { label: 'Motion / Expression', key: 'motion' },
  { label: 'Smell', key: 'smell' },
  { label: 'Season', key: 'season' },
  { label: 'Weather / Climate', key: 'weather' },
  { label: 'Time of Day', key: 'timeOfDay' },
  { label: 'Direction', key: 'direction' },
  { label: 'Activity', key: 'activity' },
  { label: 'Color', key: 'colorName' },
  { label: 'Flavor', key: 'flavor' },
  { label: 'Grain', key: 'grain' },
  { label: 'Food', key: 'food' },
  { label: 'Animal', key: 'animal' },
];

function ElementIcon({ id, className }: { id: ElementId; className?: string }) {
  switch (id) {
    case 'wood':
      return <Leaf className={className} />;
    case 'fire':
      return <Flame className={className} />;
    case 'earth':
      return <Mountain className={className} />;
    case 'metal':
      return <Sparkles className={className} />;
    case 'water':
      return <Waves className={className} />;
  }
}

function getTrimmedLine(from: { x: number; y: number }, to: { x: number; y: number }, trim = 46) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  return {
    x1: from.x + ux * trim,
    y1: from.y + uy * trim,
    x2: to.x - ux * trim,
    y2: to.y - uy * trim,
  };
}

function getCurvedArcPath(from: { x: number; y: number }, to: { x: number; y: number }) {
  const cx = 260;
  const cy = 248;
  const trimmed = getTrimmedLine(from, to, 48);
  const mx = (trimmed.x1 + trimmed.x2) / 2;
  const my = (trimmed.y1 + trimmed.y2) / 2;
  const vx = mx - cx;
  const vy = my - cy;
  const vLen = Math.hypot(vx, vy) || 1;
  const qx = mx + (vx / vLen) * 28;
  const qy = my + (vy / vLen) * 28;
  return `M ${trimmed.x1} ${trimmed.y1} Q ${qx} ${qy} ${trimmed.x2} ${trimmed.y2}`;
}

export function FiveElementsPentagram({
  selectedElement,
  onSelectElement,
  onJumpToOrganPair,
}: FiveElementsPentagramProps) {
  const [mode, setMode] = useState<PentagramMode>('generating');
  const [clinicalState, setClinicalState] = useState<'deficiency' | 'excess'>('deficiency');

  const active = ELEMENT_BY_ID[selectedElement];
  const mother = ELEMENT_BY_ID[active.generatedBy];
  const child = ELEMENT_BY_ID[active.generates];
  const controller = ELEMENT_BY_ID[active.controlledBy];
  const controlled = ELEMENT_BY_ID[active.controls];
  const modeMeta = PENTAGRAM_MODE_INFO[mode];

  const activeEdges =
    mode === 'generating'
      ? GENERATING_EDGES
      : mode === 'insulting'
        ? INSULTING_EDGES
        : CONTROLLING_EDGES;

  const isEdgeHighlighted = (from: ElementId, to: ElementId) => {
    if (mode === 'generating') {
      return (from === active.generatedBy && to === active.id) || (from === active.id && to === active.generates);
    }
    if (mode === 'controlling' || mode === 'invading') {
      return (from === active.controlledBy && to === active.id) || (from === active.id && to === active.controls);
    }
    return (from === active.id && to === active.controlledBy) || (from === active.controls && to === active.id);
  };

  return (
    <div className="space-y-8">
      {/* Compact Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between border-b border-[#E5E2DC] pb-5">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">
            Wu Xing · Five Phases &amp; Pentagram Relationships
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Five Elements Interactive Pentagram
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Explore how Wood, Fire, Earth, Metal, and Water generate, restrain, invade, or insult one another—and inspect the full 20-row clinical correspondence matrix.
          </p>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pentagram cycle mode">
          {(
            [
              ['generating', 'Generating (Sheng)'],
              ['controlling', 'Controlling (Ke)'],
              ['invading', 'Invading'],
              ['insulting', 'Insulting'],
            ] as [PentagramMode, string][]
          ).map(([id, label]) => {
            const isActive = mode === id;
            const isPathology = id === 'invading' || id === 'insulting';
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(id)}
                className={`px-3 py-1.5 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                  isActive
                    ? isPathology
                      ? 'bg-[#991B1B] text-white border-[#991B1B]'
                      : 'bg-[#0F766E] text-white border-[#0F766E]'
                    : 'bg-white text-[#44403C] border-[#E5E2DC] hover:border-[#A8A29E] hover:text-[#1C1917]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Zone Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive SVG Pentagram Canvas */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E5E2DC] flex flex-wrap items-center justify-between gap-2 bg-[#FAF9F6]">
            <div>
              <h2 className="font-display text-base font-semibold text-[#1C1917]">
                {modeMeta.title}
              </h2>
              <p className="text-xs font-mono text-[#57534E] mt-0.5">{modeMeta.subtitle}</p>
            </div>
            <span className="text-xs text-[#57534E]">Click any Element node to inspect</span>
          </div>

          <div className="canvas-grid-bg p-4 sm:p-6 flex items-center justify-center">
            <svg
              viewBox="0 0 520 468"
              className="w-full max-w-[520px] h-auto select-none"
              role="img"
              aria-label="Interactive Five Elements Wu Xing Pentagram"
            >
              <defs>
                <marker
                  id="arrow-teal"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0F766E" />
                </marker>
                <marker
                  id="arrow-muted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#C4BFB6" />
                </marker>
                <marker
                  id="arrow-alert"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#B91C1C" />
                </marker>
              </defs>

              {/* Subtle reference pentagon outline */}
              <polygon
                points="260,74 432,198 368,392 152,392 88,198"
                fill="none"
                stroke="#E7E5E0"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Background faint star when in generating mode, or outer ring when in controlling modes */}
              {mode === 'generating' &&
                CONTROLLING_EDGES.map(([fromId, toId]) => {
                  const l = getTrimmedLine(NODE_POSITIONS[fromId], NODE_POSITIONS[toId], 48);
                  return (
                    <line
                      key={`bg-${fromId}-${toId}`}
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke="#E7E5E0"
                      strokeWidth="1.25"
                    />
                  );
                })}

              {mode !== 'generating' &&
                GENERATING_EDGES.map(([fromId, toId]) => (
                  <path
                    key={`bg-gen-${fromId}-${toId}`}
                    d={getCurvedArcPath(NODE_POSITIONS[fromId], NODE_POSITIONS[toId])}
                    fill="none"
                    stroke="#E7E5E0"
                    strokeWidth="1.25"
                  />
                ))}

              {/* Active Cycle Edges */}
              {activeEdges.map(([fromId, toId]) => {
                const highlighted = isEdgeHighlighted(fromId, toId);
                const isPathology = mode === 'invading' || mode === 'insulting';
                const strokeColor = highlighted
                  ? isPathology
                    ? '#B91C1C'
                    : '#0F766E'
                  : '#C4BFB6';
                const markerEnd = highlighted
                  ? isPathology
                    ? 'url(#arrow-alert)'
                    : 'url(#arrow-teal)'
                  : 'url(#arrow-muted)';

                if (mode === 'generating') {
                  const d = getCurvedArcPath(NODE_POSITIONS[fromId], NODE_POSITIONS[toId]);
                  return (
                    <g key={`edge-${fromId}-${toId}`}>
                      <path
                        d={d}
                        fill="none"
                        stroke={strokeColor}
                        strokeWidth={highlighted ? 2.75 : 1.5}
                        strokeDasharray={highlighted ? '8 6' : undefined}
                        className={highlighted ? 'edge-flow-animated' : undefined}
                        markerEnd={markerEnd}
                      />
                    </g>
                  );
                }

                const l = getTrimmedLine(NODE_POSITIONS[fromId], NODE_POSITIONS[toId], 48);
                return (
                  <g key={`edge-${fromId}-${toId}`}>
                    <line
                      x1={l.x1}
                      y1={l.y1}
                      x2={l.x2}
                      y2={l.y2}
                      stroke={strokeColor}
                      strokeWidth={highlighted ? 2.75 : 1.5}
                      strokeDasharray={highlighted ? '8 6' : mode === 'insulting' ? '4 4' : undefined}
                      className={highlighted ? 'edge-flow-animated' : undefined}
                      markerEnd={markerEnd}
                    />
                  </g>
                );
              })}

              {/* Center Principle Label */}
              <g transform="translate(260, 250)" textAnchor="middle">
                <circle r="38" fill="#FFFFFF" stroke="#E5E2DC" strokeWidth="1" />
                <text y="-5" className="fill-[#78716C] text-[10px] font-medium">
                  Wu Xing
                </text>
                <text y="11" className="fill-[#1C1917] text-[11px] font-semibold">
                  {mode === 'generating'
                    ? 'Sheng'
                    : mode === 'controlling'
                      ? 'Ke'
                      : mode === 'invading'
                        ? 'Over-Act'
                        : 'Insult'}
                </text>
              </g>

              {/* Five Element Interactive Nodes */}
              {FIVE_ELEMENTS.map((el) => {
                const pos = NODE_POSITIONS[el.id];
                const isSelected = el.id === selectedElement;
                let roleTag = '';
                if (el.id === active.generatedBy) roleTag = 'Mother';
                else if (el.id === active.generates) roleTag = 'Child';
                else if (el.id === active.controlledBy) roleTag = 'Controls';
                else if (el.id === active.controls) roleTag = 'Controlled';

                return (
                  <g
                    key={el.id}
                    transform={`translate(${pos.x}, ${pos.y})`}
                    onClick={() => onSelectElement(el.id)}
                    className="cursor-pointer group"
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${el.name} element`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectElement(el.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        r="48"
                        fill={el.softBg}
                        stroke={el.hex}
                        strokeWidth="2"
                        strokeDasharray="4 3"
                      />
                    )}
                    <circle
                      r="40"
                      fill={isSelected ? el.hex : '#FFFFFF'}
                      stroke={el.hex}
                      strokeWidth={isSelected ? 2.5 : 1.75}
                    />
                    <text
                      y="-4"
                      textAnchor="middle"
                      className={`text-[14px] font-semibold ${
                        isSelected ? 'fill-white' : 'fill-[#1C1917]'
                      }`}
                    >
                      {el.name}
                    </text>
                    <text
                      y="13"
                      textAnchor="middle"
                      className={`text-[10px] font-mono ${
                        isSelected ? 'fill-white/90' : 'fill-[#57534E]'
                      }`}
                    >
                      {el.season}
                    </text>

                    {/* Role annotation relative to selected element */}
                    {!isSelected && roleTag && (
                      <g transform="translate(0, 54)">
                        <rect
                          x="-36"
                          y="-10"
                          width="72"
                          height="18"
                          rx="4"
                          fill="#FFFFFF"
                          stroke="#E5E2DC"
                          strokeWidth="1"
                        />
                        <text
                          y="3"
                          textAnchor="middle"
                          className="fill-[#44403C] text-[10px] font-medium"
                        >
                          {roleTag}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mode Rule Footer */}
          <div className="px-5 py-4 border-t border-[#E5E2DC] bg-[#FAF9F6] space-y-1">
            <p className="text-sm font-medium text-[#1C1917]">{modeMeta.rule}</p>
            <p className="text-xs text-[#57534E] leading-relaxed">{modeMeta.description}</p>
          </div>
        </div>

        {/* Right: Active Element Inspector & Clinical Rule Simulator */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#57534E]">
                  <span style={{ color: active.hex }}>
                    <ElementIcon id={active.id} className="w-4 h-4 inline mr-1 -mt-0.5" />
                    {active.name} Element
                  </span>
                  <span>·</span>
                  <span>{active.phaseLabel}</span>
                </div>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                  {active.yinOrgans} &amp; {active.yangOrgans}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onJumpToOrganPair(active.id)}
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer"
              >
                Organ study
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-sm text-[#44403C] leading-relaxed">{active.clinicalNote}</p>

            {/* Quick Key Correspondences */}
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 pt-3 border-t border-[#E5E2DC] text-sm">
              <div>
                <dt className="text-xs text-[#78716C]">Emotion</dt>
                <dd className="font-medium text-[#1C1917]">{active.emotion}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#78716C]">Orifice &amp; Tissue</dt>
                <dd className="font-medium text-[#1C1917]">
                  {active.orifice} · {active.tissue}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#78716C]">Climate &amp; Season</dt>
                <dd className="font-medium text-[#1C1917]">
                  {active.weather} · {active.season}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#78716C]">Flavor &amp; Liquid</dt>
                <dd className="font-medium text-[#1C1917]">
                  {active.flavor} · {active.liquid}
                </dd>
              </div>
            </dl>

            {/* Relational Links */}
            <div className="pt-4 border-t border-[#E5E2DC] space-y-2.5">
              <p className="text-xs font-semibold text-[#57534E]">
                Direct Pentagram Relationships for {active.name}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => onSelectElement(mother.id)}
                  className="text-left p-2.5 rounded-lg border border-[#E5E2DC] hover:border-[#A8A29E] transition-colors cursor-pointer"
                >
                  <span className="text-[#78716C] block">Mother (Nourishes)</span>
                  <span className="font-semibold text-[#1C1917]">{mother.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectElement(child.id)}
                  className="text-left p-2.5 rounded-lg border border-[#E5E2DC] hover:border-[#A8A29E] transition-colors cursor-pointer"
                >
                  <span className="text-[#78716C] block">Child (Generated)</span>
                  <span className="font-semibold text-[#1C1917]">{child.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectElement(controller.id)}
                  className="text-left p-2.5 rounded-lg border border-[#E5E2DC] hover:border-[#A8A29E] transition-colors cursor-pointer"
                >
                  <span className="text-[#78716C] block">Controlled By</span>
                  <span className="font-semibold text-[#1C1917]">{controller.name}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectElement(controlled.id)}
                  className="text-left p-2.5 rounded-lg border border-[#E5E2DC] hover:border-[#A8A29E] transition-colors cursor-pointer"
                >
                  <span className="text-[#78716C] block">Controls / May Invade</span>
                  <span className="font-semibold text-[#1C1917]">{controlled.name}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Mother-Child Clinical Decision Helper */}
          <div className="bg-white rounded-2xl border border-[#E5E2DC] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#0F766E]" />
                <h3 className="font-display text-base font-semibold text-[#1C1917]">
                  Mother–Child Clinical Rule
                </h3>
              </div>
              <div className="inline-flex rounded-lg border border-[#E5E2DC] p-0.5 bg-[#FAF9F6]">
                <button
                  type="button"
                  onClick={() => setClinicalState('deficiency')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    clinicalState === 'deficiency'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Deficiency
                </button>
                <button
                  type="button"
                  onClick={() => setClinicalState('excess')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer transition-colors ${
                    clinicalState === 'excess'
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  Excess
                </button>
              </div>
            </div>

            {clinicalState === 'deficiency' ? (
              <p className="text-sm text-[#44403C] leading-relaxed">
                When <strong className="text-[#1C1917]">{active.name}</strong> is in{' '}
                <strong className="text-[#0F766E]">Deficiency</strong>, classical Five-Element
                strategy is to <strong className="text-[#1C1917]">tonify the Mother ({mother.name})</strong>{' '}
                ({mother.yinOrgans}) so nourishing energy flows clockwise into {active.name}.
              </p>
            ) : (
              <p className="text-sm text-[#44403C] leading-relaxed">
                When <strong className="text-[#1C1917]">{active.name}</strong> is in{' '}
                <strong className="text-[#991B1B]">Excess</strong>, classical Five-Element strategy
                is to <strong className="text-[#1C1917]">sedate the Child ({child.name})</strong>{' '}
                ({child.yinOrgans}) to drain overflow—while checking whether {active.name} is
                invading {controlled.name}.
              </p>
            )}
            <p className="text-xs text-[#78716C] italic">
              Core principle: “Pattern thinking overrules all formal rules.”
            </p>
          </div>
        </div>
      </div>

      {/* Full 20-Row Correspondence Matrix */}
      <section className="bg-white rounded-2xl border border-[#E5E2DC] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-semibold text-[#1C1917]">
              Complete Five-Element Correspondences Matrix
            </h2>
            <p className="text-xs text-[#57534E]">
              Click any Element column header to sync with the interactive pentagram above.
            </p>
          </div>
          <span className="text-xs font-mono text-[#78716C] tabular-nums">
            5 Phases · 20 Diagnostic Correspondences
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E5E2DC] bg-[#FAF9F6]">
                <th className="py-3 px-4 font-semibold text-[#57534E] w-40">Correspondence</th>
                {FIVE_ELEMENTS.map((el) => {
                  const isSelected = el.id === selectedElement;
                  return (
                    <th
                      key={el.id}
                      className={`py-3 px-4 font-semibold cursor-pointer transition-colors ${
                        isSelected ? 'text-[#1C1917]' : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                      style={isSelected ? { backgroundColor: el.softBg } : undefined}
                      onClick={() => onSelectElement(el.id)}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: el.hex }}
                        />
                        {el.name}
                      </span>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0EDE8]">
              {CORRESPONDENCE_ROWS.map((row) => (
                <tr key={row.label} className="hover:bg-[#FAF9F6]/60 transition-colors">
                  <td className="py-2.5 px-4 font-medium text-[#57534E] whitespace-nowrap">
                    {row.label}
                  </td>
                  {FIVE_ELEMENTS.map((el) => {
                    const isSelected = el.id === selectedElement;
                    return (
                      <td
                        key={`${row.label}-${el.id}`}
                        className={`py-2.5 px-4 ${
                          isSelected ? 'font-medium text-[#1C1917]' : 'text-[#44403C]'
                        }`}
                        style={isSelected ? { backgroundColor: `${el.softBg}99` } : undefined}
                      >
                        {String(el[row.key])}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Triad Blueprint Enrichment: Wu Shen (Five Spirits) & Three Five-Animal Lineages */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-3.5">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Triad Blueprint · Chapter 4 Wu Shen
            </p>
            <h2 className="font-display text-lg font-semibold text-[#1C1917] mt-0.5">
              The Five Spirits (Wu Shen)
            </h2>
          </div>
          <div className="divide-y divide-[#F0EDE8] text-xs">
            {[
              { el: 'Wood · Liver', spirit: 'Hun (Ethereal Soul)', role: 'Vision, planning, non-linear insight, dreaming.' },
              { el: 'Fire · Heart', spirit: 'Shen (Mind / Sovereign Spirit)', role: 'Consciousness, coherence, relational warmth.' },
              { el: 'Earth · Spleen', spirit: 'Yi (Intellect / Intention)', role: 'Focused thought, digestion of ideas, steadiness.' },
              { el: 'Metal · Lungs', spirit: 'Po (Corporeal Soul)', role: 'Somatic instinct, sensory boundary, rhythmic breath.' },
              { el: 'Water · Kidneys', spirit: 'Zhi (Willpower / Resolve)', role: 'Endurance, memory, deep constitutional drive.' },
            ].map((item) => (
              <div key={item.spirit} className="py-2.5 first:pt-0 last:pb-0 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C1917]">{item.spirit}</span>
                  <span className="font-mono text-[11px] text-[#78716C]">{item.el}</span>
                </div>
                <p className="text-[#57534E] leading-relaxed">{item.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E5E2DC] p-5 sm:p-6 space-y-3.5">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Triad Blueprint · Scholarly Taxonomy Distinction
            </p>
            <h2 className="font-display text-lg font-semibold text-[#1C1917] mt-0.5">
              Three Distinct Animal Lineages (Not Interchangeable)
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {FIVE_ANIMAL_LINEAGES.map((lin) => (
              <div
                key={lin.name}
                className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[#1C1917]">{lin.name}</h3>
                  <span className="text-[11px] font-mono text-[#0F766E]">{lin.role}</span>
                </div>
                <p className="text-xs text-[#44403C] leading-relaxed">{lin.animals}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
