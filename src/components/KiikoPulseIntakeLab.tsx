import { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Pause,
  Play,
  Stethoscope,
} from 'lucide-react';
import {
  HIATAL_HERNIA_CASES,
  KIIKO_PULSE_COMPARTMENTS,
  STATES_OF_MATTER_LENS,
  TCM_COMPUTER_FILES,
} from '../data/meridianMastery/batch2GeometryScience';

interface KiikoPulseIntakeLabProps {
  onJumpToOrganPairById: (pairId: string) => void;
}

type PulseDepth = 'superficial' | 'middle' | 'deep';

export function KiikoPulseIntakeLab({
  onJumpToOrganPairById,
}: KiikoPulseIntakeLabProps) {
  const [selectedPulseId, setSelectedPulseId] = useState<string>('left-upper');
  const [pulseDepth, setPulseDepth] = useState<PulseDepth>('middle');
  const [animateHelix, setAnimateHelix] = useState<boolean>(true);

  const [selectedFileId, setSelectedFileId] = useState<string>('meridians-bridge');
  const [selectedMatterId, setSelectedMatterId] = useState<'ice' | 'water' | 'vapor'>('water');
  const [selectedCaseMode, setSelectedCaseMode] = useState<'patient-a' | 'patient-b' | 'compare'>(
    'compare'
  );

  const activePulse =
    KIIKO_PULSE_COMPARTMENTS.find((p) => p.id === selectedPulseId) ??
    KIIKO_PULSE_COMPARTMENTS[0];
  const activeFile =
    TCM_COMPUTER_FILES.find((f) => f.id === selectedFileId) ?? TCM_COMPUTER_FILES[5];
  const activeMatter =
    STATES_OF_MATTER_LENS.find((m) => m.id === selectedMatterId) ?? STATES_OF_MATTER_LENS[1];

  const leftWristPulses = KIIKO_PULSE_COMPARTMENTS.filter((p) => p.wrist === 'left');
  const rightWristPulses = KIIKO_PULSE_COMPARTMENTS.filter((p) => p.wrist === 'right');

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
          <span>Fractal &amp; Science Track</span>
          <span aria-hidden="true">·</span>
          <span>Radial Pulse · Mark Seem · Differential Intake</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
          Double-Helix Pulse &amp; TCM Differential Intake Lab
        </h1>
        <p className="text-base text-[#57534E] max-w-3xl leading-relaxed">
          Map the 9 compartments of radial pulse reading onto a serpentine Caduceus lifecycle along
          the spine, then see how Eastern medicine’s five overlapping diagnostic files distinguish
          two patients with the exact same Western diagnosis.
        </p>
      </section>

      {/* Primary Two-Zone Interactive Sandbox: 9-Compartment Pulse + Spine Double Helix */}
      <section className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <Activity className="w-4 h-4 text-[#0F766E]" />
            <span className="font-medium text-[#1C1917]">
              3 Positions × 3 Depths = 9 Radial Readings per Wrist
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
              {(['superficial', 'middle', 'deep'] as const).map((depth) => (
                <button
                  key={depth}
                  type="button"
                  onClick={() => setPulseDepth(depth)}
                  className={`px-3 py-1 text-xs font-medium rounded-md capitalize transition-colors cursor-pointer ${
                    pulseDepth === depth
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {depth}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setAnimateHelix((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-white text-[#1C1917] hover:bg-[#FAF9F6] cursor-pointer"
            >
              {animateHelix ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {animateHelix ? 'Pause Flow' : 'Play Flow'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Visual Stage: Wrists + Caduceus Spine SVG (7 cols) */}
          <div className="lg:col-span-7 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col justify-between gap-4">
            <svg
              viewBox="0 0 540 340"
              className="w-full h-auto max-h-[370px]"
              role="img"
              aria-label="Double-helix pulse lifecycle linking Left and Right radial wrists to the spinal caduceus"
            >
              {/* Left Wrist Panel */}
              <g>
                <rect
                  x="16"
                  y="34"
                  width="102"
                  height="270"
                  rx="14"
                  fill="#FFFFFF"
                  fillOpacity="0.9"
                  stroke="#E5E2DC"
                />
                <text x="67" y="56" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
                  Left Wrist
                </text>
                <text x="67" y="70" textAnchor="middle" className="fill-[#78716C] text-[9px] font-mono">
                  Yin / Blood Axis
                </text>
                {leftWristPulses.map((p, idx) => {
                  const cy = 112 + idx * 78;
                  const isSel = p.id === activePulse.id;
                  return (
                    <g
                      key={p.id}
                      onClick={() => setSelectedPulseId(p.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="26"
                        y={cy - 26}
                        width="82"
                        height="54"
                        rx="10"
                        fill={isSel ? p.color : '#FAF9F6'}
                        stroke={isSel ? p.color : '#D6D3CD'}
                        strokeWidth={isSel ? 2 : 1}
                      />
                      <text
                        x="67"
                        y={cy - 6}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold ${
                          isSel ? 'fill-white' : 'fill-[#1C1917]'
                        }`}
                      >
                        {p.organName}
                      </text>
                      <text
                        x="67"
                        y={cy + 9}
                        textAnchor="middle"
                        className={`text-[9px] font-mono ${
                          isSel ? 'fill-white/90' : 'fill-[#78716C]'
                        }`}
                      >
                        {p.position.toUpperCase()} · #{p.helixOrder}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Center Spine & Double-Helix Caduceus */}
              <g transform="translate(60, 12)">
                <text x="210" y="18" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
                  Spinal Double-Helix / Caduceus Lifecycle
                </text>

                {/* Central Sushumna / Spine Pillar */}
                <line
                  x1="210"
                  y1="44"
                  x2="210"
                  y2="294"
                  stroke="#D6D3CD"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1="210"
                  y1="44"
                  x2="210"
                  y2="294"
                  stroke="#78716C"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Three Burner Horizontal Guides */}
                <text x="210" y="42" textAnchor="middle" className="fill-[#78716C] text-[8.5px] font-mono">
                  UPPER BURNER
                </text>
                <text x="210" y="150" textAnchor="middle" className="fill-[#78716C] text-[8.5px] font-mono">
                  MIDDLE BURNER
                </text>
                <text x="210" y="308" textAnchor="middle" className="fill-[#78716C] text-[8.5px] font-mono">
                  LOWER BURNER
                </text>

                {/* Descending Strand: Heart (UL) -> Liver (MR) -> Kidney Yin (LL) */}
                <path
                  d="M 162 78 C 210 105, 258 128, 258 164 C 258 205, 205 225, 162 254"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                  className={animateHelix ? 'edge-flow-animated' : ''}
                />
                {/* Lower Bridge: Kidney Yin -> Kidney Yang */}
                <path
                  d="M 162 254 Q 210 282, 258 254"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.8"
                  strokeDasharray="6 4"
                  className={animateHelix ? 'edge-flow-animated' : ''}
                />
                {/* Ascending Strand: Kidney Yang (LR) -> Spleen (ML) -> Lung (UR) */}
                <path
                  d="M 258 254 C 210 225, 162 200, 162 164 C 162 124, 215 105, 258 78"
                  fill="none"
                  stroke="#B45309"
                  strokeWidth="3"
                  strokeDasharray="7 5"
                  className={animateHelix ? 'edge-flow-animated' : ''}
                />
                {/* Upper Closure: Lung -> Heart */}
                <path
                  d="M 258 78 Q 210 52, 162 78"
                  fill="none"
                  stroke="#DC2626"
                  strokeWidth="2.2"
                  strokeDasharray="5 4"
                  className={animateHelix ? 'edge-flow-animated' : ''}
                />

                {/* Interactive Spine Nodes */}
                {KIIKO_PULSE_COMPARTMENTS.map((node) => {
                  const isSel = node.id === activePulse.id;
                  const depthRadius =
                    pulseDepth === 'superficial' ? 20 : pulseDepth === 'middle' ? 16 : 12;

                  return (
                    <g
                      key={`spine-${node.id}`}
                      onClick={() => setSelectedPulseId(node.id)}
                      className="cursor-pointer"
                    >
                      {/* Depth Concentric Ring */}
                      <circle
                        cx={node.spineX}
                        cy={node.spineY}
                        r={isSel ? depthRadius + 6 : 17}
                        fill={node.color}
                        fillOpacity={isSel ? 0.16 : 0.06}
                        stroke={node.color}
                        strokeWidth={isSel ? 1.5 : 0.8}
                        strokeDasharray="3 2"
                      />
                      <circle
                        cx={node.spineX}
                        cy={node.spineY}
                        r={isSel ? 15 : 12}
                        fill={isSel ? node.color : '#FFFFFF'}
                        stroke={node.color}
                        strokeWidth="2"
                      />
                      <text
                        x={node.spineX}
                        y={node.spineY + 3.5}
                        textAnchor="middle"
                        className={`text-[9.5px] font-mono font-semibold ${
                          isSel ? 'fill-white' : 'fill-[#1C1917]'
                        }`}
                      >
                        {node.helixOrder}
                      </text>
                      <text
                        x={node.spineX < 210 ? node.spineX - 24 : node.spineX + 24}
                        y={node.spineY + 3}
                        textAnchor={node.spineX < 210 ? 'end' : 'start'}
                        className="fill-[#1C1917] text-[9.5px] font-semibold"
                      >
                        {node.organName}
                      </text>
                    </g>
                  );
                })}
              </g>

              {/* Right Wrist Panel */}
              <g>
                <rect
                  x="422"
                  y="34"
                  width="102"
                  height="270"
                  rx="14"
                  fill="#FFFFFF"
                  fillOpacity="0.9"
                  stroke="#E5E2DC"
                />
                <text x="473" y="56" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
                  Right Wrist
                </text>
                <text x="473" y="70" textAnchor="middle" className="fill-[#78716C] text-[9px] font-mono">
                  Yang / Qi Axis
                </text>
                {rightWristPulses.map((p, idx) => {
                  const orderIdx = p.position === 'upper' ? 0 : p.position === 'middle' ? 1 : 2;
                  const cy = 112 + orderIdx * 78;
                  const isSel = p.id === activePulse.id;
                  return (
                    <g
                      key={p.id}
                      onClick={() => setSelectedPulseId(p.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="432"
                        y={cy - 26}
                        width="82"
                        height="54"
                        rx="10"
                        fill={isSel ? p.color : '#FAF9F6'}
                        stroke={isSel ? p.color : '#D6D3CD'}
                        strokeWidth={isSel ? 2 : 1}
                      />
                      <text
                        x="473"
                        y={cy - 6}
                        textAnchor="middle"
                        className={`text-[11px] font-semibold ${
                          isSel ? 'fill-white' : 'fill-[#1C1917]'
                        }`}
                      >
                        {p.organName}
                      </text>
                      <text
                        x="473"
                        y={cy + 9}
                        textAnchor="middle"
                        className={`text-[9px] font-mono ${
                          isSel ? 'fill-white/90' : 'fill-[#78716C]'
                        }`}
                      >
                        {p.position.toUpperCase()} · #{p.helixOrder}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C]">
              <span>
                Lifecycle Sequence: 1. Heart → 2. Liver → 3. Kidney Yin → 4. Kidney Yang → 5. Spleen
                → 6. Lung
              </span>
              <span className="font-mono text-[#0F766E]">Depth: {pulseDepth}</span>
            </div>
          </div>

          {/* Right Concept & Depth Readout (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-mono text-[#0F766E] mb-1">
                  {activePulse.wrist === 'left' ? 'Left Wrist' : 'Right Wrist'} ·{' '}
                  {activePulse.burnerLabel} · Step #{activePulse.helixOrder}
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#1C1917]">
                  {activePulse.organName}
                </h2>
                <p className="text-xs text-[#78716C] mt-0.5">
                  Paired Yang Influence: {activePulse.pairedYang}
                </p>
              </div>

              {/* Depth-Specific Clinical Finding */}
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#1C1917] capitalize">
                    {pulseDepth} Pulse Depth Reading
                  </span>
                  <span className="text-[11px] font-mono text-[#0F766E]">
                    {pulseDepth === 'superficial'
                      ? 'Light / Exterior'
                      : pulseDepth === 'middle'
                      ? 'Mid / Qi & Blood'
                      : 'Deep / Organ Root'}
                  </span>
                </div>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  {activePulse.depthNotes[pulseDepth]}
                </p>
              </div>

              {/* Double-Helix Geometric Connection */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#1C1917]">
                  Double-Helix Caduceus Crossing
                </p>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  {activePulse.lifecycleLink}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onJumpToOrganPairById(activePulse.organPairId)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] transition-colors cursor-pointer"
              >
                Explore {activePulse.organName} in Organ Pairs
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Mark Seem's 5 Overlapping Computer Files + Ice/Water/Vapor */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs text-[#78716C]">
              Mark Seem, Bodymind Energetics · How Meridians Fit Into TCM
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Five Observational “Computer Files” vs. The Meridian Bridge
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {TCM_COMPUTER_FILES.map((file) => {
                const isSelected = file.id === activeFile.id;
                const isBridge = file.role === 'Diagnose & Treat Bridge';
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => setSelectedFileId(file.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? isBridge
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-[#1C1917] border-[#1C1917] text-white'
                        : isBridge
                        ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]'
                        : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#D6D3CD]'
                    }`}
                  >
                    <div className="text-[11px] font-mono opacity-75">{file.order}</div>
                    <div className="text-xs font-semibold mt-0.5 leading-snug">{file.name}</div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                  {activeFile.order}. {activeFile.name}
                </h3>
                <span
                  className={`text-xs font-mono font-medium ${
                    activeFile.role === 'Diagnose & Treat Bridge'
                      ? 'text-[#0F766E]'
                      : 'text-[#78716C]'
                  }`}
                >
                  {activeFile.role}
                </span>
              </div>
              <p className="text-sm text-[#44403C] leading-relaxed">{activeFile.summary}</p>
              <p className="text-xs text-[#57534E] bg-[#FAF9F6] border border-[#E5E2DC] rounded-lg px-3.5 py-2.5">
                {activeFile.example}
              </p>
            </div>
          </div>
        </div>

        {/* States of Matter Lens */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <p className="text-xs text-[#78716C]">Five Element Phase Theory · East vs. West</p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              States of Matter Metaphor
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="grid grid-cols-3 gap-2">
              {STATES_OF_MATTER_LENS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMatterId(m.id)}
                  className={`py-2.5 px-3 rounded-xl border text-center text-xs font-semibold transition-colors cursor-pointer ${
                    m.id === activeMatter.id
                      ? 'bg-[#0F766E] border-[#0F766E] text-white'
                      : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {m.id === 'ice' ? 'Ice' : m.id === 'water' ? 'Water' : 'Vapor'}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-mono text-[#0F766E]">{activeMatter.domain}</p>
              <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                {activeMatter.stateLabel}
              </h3>
              <p className="text-xs font-medium text-[#57534E]">{activeMatter.focus}</p>
              <p className="text-sm text-[#44403C] leading-relaxed">{activeMatter.description}</p>
            </div>

            <div className="pt-4 border-t border-[#E5E2DC] text-xs text-[#57534E] leading-relaxed">
              <strong className="text-[#1C1917]">Six Patients with a Stomach Ulcer:</strong>{' '}
              Western medicine often assigns one uniform protocol to the crystallized symptom (Ice),
              whereas Eastern pattern differentiation designs six distinct protocols based on each
              person’s underlying energetic field (Water).
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Interactive Differential Intake Case Study (Two Patients with Hiatal Hernia) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#78716C]">
              TCM Clinical Intake Example · Same Western Label, Opposite Eastern Protocols
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Differential Case Study: Two Patients with a Hiatal Hernia
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg self-start sm:self-auto">
            {(
              [
                { id: 'compare', label: 'Side-by-Side' },
                { id: 'patient-a', label: 'Patient A (Deficiency)' },
                { id: 'patient-b', label: 'Patient B (Excess)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedCaseMode(opt.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCaseMode === opt.id
                    ? 'bg-white text-[#1C1917] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            selectedCaseMode === 'compare' ? 'lg:grid-cols-2' : ''
          } gap-6`}
        >
          {HIATAL_HERNIA_CASES.filter(
            (c) => selectedCaseMode === 'compare' || c.id === selectedCaseMode
          ).map((patient) => {
            const isExcess = patient.patternType === 'Excess (Jitsu)';
            return (
              <div
                key={patient.id}
                className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E2DC]">
                    <div>
                      <p className="text-xs text-[#78716C]">
                        Western Diagnosis: {patient.westernDiagnosis}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#1C1917] mt-0.5">
                        {patient.label}
                      </h3>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-mono font-semibold ${
                        isExcess ? 'text-[#B91C1C]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {isExcess ? (
                        <AlertTriangle className="w-3.5 h-3.5" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      )}
                      <span>{patient.patternType}</span>
                    </div>
                  </div>

                  {/* Observations Grid */}
                  <div className="divide-y divide-[#E5E2DC]">
                    {patient.findings.map((f) => (
                      <div key={f.domain} className="py-2.5 flex flex-col sm:flex-row sm:gap-4">
                        <span className="text-xs font-semibold text-[#1C1917] sm:w-40 shrink-0">
                          {f.domain}
                        </span>
                        <span className="text-xs text-[#57534E] leading-relaxed">
                          {f.observation}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Treatment Protocol Callout */}
                <div
                  className={`p-4 rounded-xl border space-y-1.5 ${
                    isExcess
                      ? 'bg-[#FEF2F2] border-[#FECACA]'
                      : 'bg-[#EFF6FF] border-[#BFDBFE]'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      isExcess ? 'text-[#991B1B]' : 'text-[#1E40AF]'
                    }`}
                  >
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>Protocol: {patient.treatmentPrinciple}</span>
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isExcess ? 'text-[#7F1D1D]' : 'text-[#1E3A8A]'
                    }`}
                  >
                    {patient.clinicalTakeaway}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
