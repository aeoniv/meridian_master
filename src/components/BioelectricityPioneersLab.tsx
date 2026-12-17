import { useState } from 'react';
import { Zap } from 'lucide-react';
import {
  CHAKRA_HISTORY_TIMELINE,
  EMS_BANDS,
  SINGULARITY_CONCEPTS,
} from '../data/meridianMastery/batch2GeometryScience';
import { SnsNeidanPanel } from './SnsNeidanPanel';

type EnergyExampleTab = 'sa-node' | 'dermatomes' | 'ion-pump';
type DermatomeRegion = 'cervical' | 'thoracic' | 'lumbar' | 'sacral';
type ChakraLens = 'trinity' | 'history' | 'singularity';

const DERMATOME_DETAILS: Record<
  DermatomeRegion,
  {
    range: string;
    territory: string;
    meridianBridge: string;
    color: string;
  }
> = {
  cervical: {
    range: 'C2 – C8',
    territory: 'Head, neck, shoulders, outer arms, and hands',
    meridianBridge: 'Parallels the 6 Arm Meridians (LU/LI, PC/TH, HT/SI) relaying signals along the upper-limb electrical bands.',
    color: '#0F766E',
  },
  thoracic: {
    range: 'T1 – T12',
    territory: 'Horizontal chest, ribcage, upper/middle back, and abdomen bands',
    meridianBridge: 'Connects directly with Back-Shu points along the Urinary Bladder channel and visceral spinal reflexes.',
    color: '#B45309',
  },
  lumbar: {
    range: 'L1 – L5',
    territory: 'Low back, hips, anterior/lateral thighs, shins, and dorsal feet',
    meridianBridge: 'Echoes vertical leg channels (ST, GB, SP, LV) carrying bioelectrical charge from lumbar spine to toes.',
    color: '#1D4ED8',
  },
  sacral: {
    range: 'S1 – S5',
    territory: 'Sacrum, pelvic floor, posterior thighs, calves, and soles of feet',
    meridianBridge: 'Tracks closely with Bladder and Kidney lower-limb pathways governing structural root and pelvic organs.',
    color: '#6D28D9',
  },
};

export function BioelectricityPioneersLab() {
  const [subView, setSubView] = useState<'bioelectricity' | 'sns-neidan'>('bioelectricity');
  const [energyTab, setEnergyTab] = useState<EnergyExampleTab>('sa-node');
  const [dermatomeRegion, setDermatomeRegion] = useState<DermatomeRegion>('thoracic');
  const [membraneMv, setMembraneMv] = useState<number>(-70);

  const [selectedEmsId, setSelectedEmsId] = useState<string>('visible');
  const [chakraLens, setChakraLens] = useState<ChakraLens>('trinity');

  const isActionPotentialFiring = membraneMv >= -55;
  const activeEms = EMS_BANDS.find((b) => b.id === selectedEmsId) ?? EMS_BANDS[3];

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#E5E2DC] pb-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
            <span>Fractal &amp; Science Track</span>
            <span aria-hidden="true">·</span>
            <span>Bioelectromagnetism · SNS Outflow (T1–L3) · Neidan Safety</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Bioelectricity, SNS Outflow &amp; Neidan Orbits
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Bridge Eastern energetic theory with Western electrophysiology—from the SA node,
            dermatomes, and the electromagnetic spectrum to thoracolumbar sympathetic outflow
            (T1–L3), Shun/Ni alchemical inversion, and Mo Pai vs. Neidan safety boundaries.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSubView('bioelectricity')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'bioelectricity'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Bioelectricity &amp; Spectrum
          </button>
          <button
            type="button"
            onClick={() => setSubView('sns-neidan')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'sns-neidan'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            SNS (T1–L3) &amp; Neidan Orbits
          </button>
        </div>
      </section>

      {subView === 'sns-neidan' ? (
        <SnsNeidanPanel />
      ) : (
        <>
          {/* Section 1: Three Medical Examples of Energy in the Body */}
      <section className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
            {(
              [
                { id: 'sa-node', label: '1. Sinoatrial (SA) Node' },
                { id: 'dermatomes', label: '2. Dermatomes (C2–S5)' },
                { id: 'ion-pump', label: '3. Na⁺/K⁺ Action Potential' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEnergyTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  energyTab === tab.id
                    ? 'bg-white text-[#1C1917] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-xs font-mono text-[#78716C]">
            Three Medical Examples of “Energy”
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Interactive SVG Stage (7 cols) */}
          <div className="lg:col-span-7 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col justify-center">
            {energyTab === 'sa-node' && (
              <svg
                viewBox="0 0 500 320"
                className="w-full h-auto max-h-[340px]"
                role="img"
                aria-label="Sinoatrial node cardiac pacemaker conducting via Bundle of His and Purkinje fibers"
              >
                {/* Heart Contour */}
                <path
                  d="M 248 68 C 202 36, 128 62, 134 134 C 138 196, 198 242, 248 278 C 304 242, 362 194, 366 132 C 370 64, 294 36, 248 68 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.92"
                  stroke="#D6D3CD"
                  strokeWidth="2"
                />
                {/* SA Node Pacemaker */}
                <circle cx="192" cy="108" r="18" fill="#DC2626" fillOpacity="0.16" />
                <circle cx="192" cy="108" r="9" fill="#DC2626" />
                <text x="164" y="96" textAnchor="end" className="fill-[#991B1B] text-[10.5px] font-mono font-semibold">
                  SA Node
                </text>
                <text x="164" y="109" textAnchor="end" className="fill-[#78716C] text-[9px]">
                  Right Atrium Pacemaker
                </text>

                {/* AV Node */}
                <circle cx="242" cy="144" r="7" fill="#D97706" />
                <text x="312" y="138" className="fill-[#B45309] text-[10px] font-mono font-semibold">
                  AV Node
                </text>

                {/* Conduction Pathway: SA -> AV -> Bundle of His -> Purkinje */}
                <path
                  d="M 192 108 Q 222 118, 242 144 L 248 188 L 210 230 C 186 210, 170 182, 166 156"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  className="edge-flow-animated"
                />
                <path
                  d="M 248 188 L 288 228 C 314 206, 330 180, 332 152"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="3"
                  strokeDasharray="6 4"
                  className="edge-flow-animated"
                />

                <text x="256" y="192" className="fill-[#0F766E] text-[9.5px] font-mono font-semibold">
                  Bundle of His
                </text>
                <text x="336" y="218" className="fill-[#0F766E] text-[9.5px] font-mono font-semibold">
                  Purkinje Fibers
                </text>
                <text x="336" y="230" className="fill-[#78716C] text-[9px]">
                  Branching Fractal Network
                </text>

                <text x="250" y="306" textAnchor="middle" className="fill-[#57534E] text-[10px]">
                  Acts like a quartz watch crystal—a courier of spontaneous bioelectrical rhythm
                </text>
              </svg>
            )}

            {energyTab === 'dermatomes' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {(['cervical', 'thoracic', 'lumbar', 'sacral'] as const).map((region) => (
                    <button
                      key={region}
                      type="button"
                      onClick={() => setDermatomeRegion(region)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border capitalize cursor-pointer ${
                        dermatomeRegion === region
                          ? 'bg-[#1C1917] border-[#1C1917] text-white'
                          : 'bg-white border-[#E5E2DC] text-[#57534E]'
                      }`}
                    >
                      {region} ({DERMATOME_DETAILS[region].range})
                    </button>
                  ))}
                </div>

                <svg
                  viewBox="0 0 500 280"
                  className="w-full h-auto max-h-[290px]"
                  role="img"
                  aria-label="Spinal nerve dermatome skin bands from C2 through S5"
                >
                  {/* Spinal Cord Column */}
                  <rect x="82" y="24" width="30" height="224" rx="12" fill="#FFFFFF" stroke="#A8A29E" strokeWidth="1.5" />
                  <text x="97" y="16" textAnchor="middle" className="fill-[#57534E] text-[9.5px] font-mono">
                    SPINE
                  </text>

                  {(
                    [
                      { id: 'cervical', y: 32, h: 46, label: 'C2–C8', band: 'Neck, Shoulders & Arms (Horizontal + Limb)' },
                      { id: 'thoracic', y: 86, h: 66, label: 'T1–T12', band: 'Chest, Ribcage & Abdomen (Horizontal Bands)' },
                      { id: 'lumbar', y: 160, h: 44, label: 'L1–L5', band: 'Hips, Thighs & Anterior Legs (Vertical Bands)' },
                      { id: 'sacral', y: 212, h: 32, label: 'S1–S5', band: 'Pelvis, Calves & Soles of Feet' },
                    ] as const
                  ).map((seg) => {
                    const isSel = seg.id === dermatomeRegion;
                    const color = DERMATOME_DETAILS[seg.id].color;
                    return (
                      <g
                        key={seg.id}
                        onClick={() => setDermatomeRegion(seg.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x="86"
                          y={seg.y}
                          width="22"
                          height={seg.h}
                          rx="6"
                          fill={color}
                          fillOpacity={isSel ? 0.9 : 0.25}
                        />
                        {/* Nerve Relay Lines */}
                        <line
                          x1="114"
                          y1={seg.y + seg.h / 2}
                          x2="196"
                          y2={seg.y + seg.h / 2}
                          stroke={color}
                          strokeWidth={isSel ? 2.8 : 1.2}
                          strokeDasharray="5 4"
                          className={isSel ? 'edge-flow-animated' : ''}
                        />
                        {/* Skin Band Block */}
                        <rect
                          x="198"
                          y={seg.y}
                          width="268"
                          height={seg.h}
                          rx="10"
                          fill={isSel ? color : '#FFFFFF'}
                          fillOpacity={isSel ? 0.14 : 0.9}
                          stroke={isSel ? color : '#D6D3CD'}
                          strokeWidth={isSel ? 2 : 1}
                        />
                        <text
                          x="212"
                          y={seg.y + seg.h / 2 - 2}
                          className="fill-[#1C1917] text-[10.5px] font-mono font-semibold"
                        >
                          {seg.label}
                        </text>
                        <text
                          x="212"
                          y={seg.y + seg.h / 2 + 12}
                          className="fill-[#57534E] text-[9.5px]"
                        >
                          {seg.band}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}

            {energyTab === 'ion-pump' && (
              <div className="space-y-5">
                {/* Membrane Potential Slider */}
                <div className="bg-white border border-[#E5E2DC] rounded-xl p-4 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="membrane-slider" className="font-semibold text-[#1C1917]">
                      Membrane Potential (Threshold = -55 mV)
                    </label>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        isActionPotentialFiring ? 'text-[#B91C1C]' : 'text-[#0F766E]'
                      }`}
                    >
                      {membraneMv} mV ·{' '}
                      {isActionPotentialFiring ? '▲ ACTION POTENTIAL FIRING' : '● RESTING POLARIZED'}
                    </span>
                  </div>
                  <input
                    id="membrane-slider"
                    type="range"
                    min={-90}
                    max={30}
                    step={5}
                    value={membraneMv}
                    onChange={(e) => setMembraneMv(Number(e.target.value))}
                    className="w-full accent-[#0F766E] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-[#78716C] tabular-nums">
                    <span>-90 mV (Hyperpolarized)</span>
                    <span>-70 mV (Resting)</span>
                    <span>-55 mV (Threshold)</span>
                    <span>+30 mV (Peak Spike)</span>
                  </div>
                </div>

                {/* Neuron & Action Potential SVG */}
                <svg
                  viewBox="0 0 500 200"
                  className="w-full h-auto max-h-[210px]"
                  role="img"
                  aria-label="Neuron Soma, Axon, and Sodium-Potassium ion channel firing action potential"
                >
                  {/* Outside + / Inside - Charge Band */}
                  <rect
                    x="148"
                    y="78"
                    width="244"
                    height="44"
                    rx="14"
                    fill="#FFFFFF"
                    stroke={isActionPotentialFiring ? '#DC2626' : '#0F766E'}
                    strokeWidth="2"
                  />
                  {/* Soma */}
                  <circle
                    cx="108"
                    cy="100"
                    r="38"
                    fill={isActionPotentialFiring ? '#FEF2F2' : '#F0FDFA'}
                    stroke={isActionPotentialFiring ? '#DC2626' : '#0F766E'}
                    strokeWidth="2"
                  />
                  <text x="108" y="98" textAnchor="middle" className="fill-[#1C1917] text-[10px] font-semibold">
                    Soma
                  </text>
                  <text x="108" y="111" textAnchor="middle" className="fill-[#78716C] text-[8.5px]">
                    (Cell Body)
                  </text>

                  {/* Dendrites */}
                  <path d="M 74 84 L 40 60 M 70 100 L 34 100 M 74 116 L 40 140" stroke="#57534E" strokeWidth="2" />
                  <text x="44" y="48" className="fill-[#78716C] text-[9px]">
                    Dendrites
                  </text>

                  {/* Axon Terminal */}
                  <path d="M 392 92 L 444 74 M 392 100 L 452 100 M 392 108 L 444 126" stroke="#57534E" strokeWidth="2" />
                  <text x="446" y="64" textAnchor="middle" className="fill-[#78716C] text-[9px]">
                    Terminals
                  </text>

                  {/* Travelling Impulse */}
                  <line
                    x1="154"
                    y1="100"
                    x2="386"
                    y2="100"
                    stroke={isActionPotentialFiring ? '#DC2626' : '#0F766E'}
                    strokeWidth={isActionPotentialFiring ? 4.5 : 1.5}
                    strokeDasharray="8 5"
                    className={isActionPotentialFiring ? 'edge-flow-animated' : ''}
                  />

                  {/* Ion Labels */}
                  <text x="270" y="66" textAnchor="middle" className="fill-[#1D4ED8] text-[10px] font-mono">
                    Exterior: Na⁺ (+ Positive)
                  </text>
                  <text x="270" y="142" textAnchor="middle" className="fill-[#B45309] text-[10px] font-mono">
                    Interior: K⁺ (- Negative Resting) · Axon up to 3 ft long
                  </text>
                  <text x="270" y="182" textAnchor="middle" className="fill-[#57534E] text-[9.5px]">
                    {isActionPotentialFiring
                      ? 'All-or-None Threshold Reached: Rapid Na⁺ influx fires full nerve impulse'
                      : 'Drag slider to -55 mV or higher to trigger an All-or-None Action Potential'}
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* Right Scientific Explanation Deck (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white">
            {energyTab === 'sa-node' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-[#0F766E] mb-1">
                    Example 1 · Cardiac Pacemaker
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                    Sinoatrial (SA) Node &amp; Fractal ECG
                  </h2>
                </div>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  Nestled in the right atrium, the SA node initiates a spontaneous electrical
                  impulse conducted through the Bundle of His and branching Purkinje fibers—driving
                  each heartbeat’s coherent bioelectrical rhythm.
                </p>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5 text-xs text-[#57534E] leading-relaxed">
                  <p className="font-semibold text-[#1C1917]">Quartz Watch Crystal Analogy</p>
                  <p>
                    Just as a quartz crystal acts as a resonant courier rather than the sole
                    origin of time, the SA node conducts a coherent electrical rhythm that
                    Harvard researchers now read non-invasively as a fractal ECG.
                  </p>
                </div>
              </div>
            )}

            {energyTab === 'dermatomes' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-[#0F766E] mb-1">
                    Example 2 · {DERMATOME_DETAILS[dermatomeRegion].range}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#1C1917] capitalize">
                    {dermatomeRegion} Dermatomes
                  </h2>
                </div>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  <strong>Skin Territory:</strong> {DERMATOME_DETAILS[dermatomeRegion].territory}.
                  Dermatomes map how single spinal nerves innervate specific horizontal and
                  vertical bands of skin, relaying bioelectrical sensation between interior
                  and exterior.
                </p>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] text-xs text-[#57534E] leading-relaxed">
                  {DERMATOME_DETAILS[dermatomeRegion].meridianBridge}
                </div>
              </div>
            )}

            {energyTab === 'ion-pump' && (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-[#0F766E] mb-1">
                    Example 3 · Cellular Bioelectricity
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                    Sodium/Potassium Pump &amp; Soliton Waves
                  </h2>
                </div>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  Across roughly <strong>100 billion nervous system cells</strong> (only ~10%
                  in the brain), the Na⁺/K⁺ electrochemical gradient maintains resting polarity
                  until threshold triggers an <strong>“all or none”</strong> Action Potential
                  (present in nerve, muscle, cardiac, fungal, and plant cells).
                </p>
                <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1 text-xs text-[#115E59] leading-relaxed">
                  <p className="font-semibold">Sound &amp; Piezoelectric Bridge</p>
                  <p>
                    Research cited from John Stuart Reid and the{' '}
                    <strong>Niels Bohr Institute</strong> proposes nerves primarily conduct{' '}
                    <strong>sound (soliton pressure impulses)</strong> that generate electrical
                    signals via the piezoelectric effect.
                  </p>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#E5E2DC] text-xs text-[#78716C] leading-relaxed">
              Historical lineage bridging vitality &amp; physics: Avicenna · Hildegard von
              Bingen · Paracelsus · Henri Bergson (<em>Élan Vital</em>) · Wilhelm Reich (
              <em>Orgone</em>).
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Electromagnetic Spectrum */}
      <section className="space-y-4">
        <div>
          <p className="text-xs text-[#78716C]">
            Electromagnetic Spectrum · Only 400–700 nm Is Visible
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
            Interactive Electromagnetic Spectrum
          </h2>
        </div>

        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          {/* Clickable Spectrum Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-1.5">
            {EMS_BANDS.map((band) => {
              const isSel = band.id === activeEms.id;
              return (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setSelectedEmsId(band.id)}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    isSel
                      ? 'bg-[#1C1917] border-[#1C1917] text-white'
                      : band.isVisible
                      ? 'bg-[#F0FDFA] border-[#0F766E] text-[#115E59]'
                      : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#44403C] hover:border-[#A8A29E]'
                  }`}
                >
                  <div
                    className="h-1.5 rounded-full mb-2"
                    style={{ backgroundColor: band.color }}
                  />
                  <div className="text-[11px] font-semibold leading-tight">{band.name}</div>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E5E2DC] space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                {activeEms.name}
              </h3>
              <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                Wavelength: {activeEms.wavelengthLabel}
              </span>
            </div>
            <p className="text-xs text-[#78716C]">{activeEms.frequencyScale}</p>
            <p className="text-sm text-[#44403C] leading-relaxed">{activeEms.note}</p>
          </div>
        </div>
      </section>

      {/* Section 3: Chakras as Singularities & Universal Trinity */}
      <section className="bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs text-[#78716C]">
              Chasing Chakras · The Singularity Key · Christopher Wallis · Kip Thorne · Nassim
              Haramein
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Chakras as Dynamic Singularities
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg self-start">
            {(
              [
                { id: 'trinity', label: 'Universal Trinity' },
                { id: 'history', label: 'Historical Timeline' },
                { id: 'singularity', label: 'Singularity Key (7 × 10²⁷)' },
              ] as const
            ).map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setChakraLens(l.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  chakraLens === l.id
                    ? 'bg-white text-[#1C1917] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-4 border-t border-[#E5E2DC]">
          {/* Left Visual: Trinity or Torus Singularity SVG */}
          <div className="lg:col-span-5 canvas-grid-bg rounded-xl border border-[#E5E2DC] p-5">
            {chakraLens === 'singularity' ? (
              <svg
                viewBox="0 0 320 230"
                className="w-full h-56"
                role="img"
                aria-label="Toroidal singularity flow converging at an event horizon center point"
              >
                {/* Torus Loops */}
                <ellipse cx="122" cy="115" rx="68" ry="86" fill="none" stroke="#0F766E" strokeWidth="1.6" opacity="0.55" />
                <ellipse cx="198" cy="115" rx="68" ry="86" fill="none" stroke="#0F766E" strokeWidth="1.6" opacity="0.55" />
                <ellipse cx="136" cy="115" rx="44" ry="62" fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="5 4" className="edge-flow-animated" />
                <ellipse cx="184" cy="115" rx="44" ry="62" fill="none" stroke="#B45309" strokeWidth="1.6" strokeDasharray="5 4" className="edge-flow-animated" />
                {/* Singularity Core */}
                <circle cx="160" cy="115" r="18" fill="#1C1917" fillOpacity="0.12" stroke="#1C1917" strokeWidth="1.8" />
                <circle cx="160" cy="115" r="6" fill="#0F766E" />
                <text x="160" y="18" textAnchor="middle" className="fill-[#1C1917] text-[10px] font-mono font-semibold">
                  Zero Point Field · Torus Flow
                </text>
                <text x="160" y="218" textAnchor="middle" className="fill-[#57534E] text-[9.5px] font-mono">
                  ~7 × 10²⁷ atoms = micro-singularities
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 320 230"
                className="w-full h-56"
                role="img"
                aria-label="Universal Trinity of Head, Heart, and Abdomen shared across all wisdom traditions"
              >
                <line x1="160" y1="30" x2="160" y2="198" stroke="#D6D3CD" strokeWidth="3" />
                {[
                  { cy: 52, title: 'HEAD', sub: 'Superior World · Archetypes', color: '#4F46E5' },
                  { cy: 114, title: 'HEART', sub: 'Supreme World · Spirit', color: '#0F766E' },
                  { cy: 176, title: 'ABDOMEN', sub: 'Inferior World · Material', color: '#B45309' },
                ].map((c) => (
                  <g key={c.title}>
                    <circle cx="160" cy={c.cy} r="22" fill={c.color} fillOpacity="0.14" stroke={c.color} strokeWidth="2" />
                    <circle cx="160" cy={c.cy} r="7" fill={c.color} />
                    <text x="194" y={c.cy - 2} className="fill-[#1C1917] text-[10.5px] font-mono font-semibold">
                      {c.title}
                    </text>
                    <text x="194" y={c.cy + 12} className="fill-[#78716C] text-[9px]">
                      {c.sub}
                    </text>
                  </g>
                ))}
                <text x="160" y="218" textAnchor="middle" className="fill-[#57534E] text-[9.5px]">
                  Only these 3 centers appear consistently across every tradition
                </text>
              </svg>
            )}
          </div>

          {/* Right Explanation */}
          <div className="lg:col-span-7 space-y-4">
            {chakraLens === 'trinity' && (
              <div className="space-y-3">
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  The Universal Trinity: Head, Heart &amp; Abdomen
                </h3>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  Historical Tantrik systems varied widely—teaching 5, 6, 7, or 23+ centers.
                  Across every lineage worldwide (and mirroring TCM’s Three Burners), only{' '}
                  <strong>Head, Heart, and Abdomen</strong> remain universal constants.
                </p>
                <p className="text-xs text-[#57534E] leading-relaxed">
                  Rather than fixed solid organs, chakras act as dynamic whirling convergence
                  vortexes where meridians and nadis meet—shifting fluidly with attention and
                  breath.
                </p>
              </div>
            )}

            {chakraLens === 'history' && (
              <div className="divide-y divide-[#E5E2DC]">
                {CHAKRA_HISTORY_TIMELINE.map((step) => (
                  <div key={step.era} className="py-3 flex flex-col sm:flex-row sm:gap-4">
                    <span className="font-mono text-xs font-semibold text-[#0F766E] sm:w-28 shrink-0 tabular-nums">
                      {step.era}
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold text-[#1C1917]">{step.figure}</div>
                      <p className="text-xs text-[#57534E] leading-relaxed">{step.milestone}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {chakraLens === 'singularity' && (
              <div className="space-y-3">
                {SINGULARITY_CONCEPTS.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1"
                  >
                    <div className="text-xs font-semibold text-[#1C1917] inline-flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#0F766E]" />
                      <span>{c.term}</span>
                    </div>
                    <p className="text-xs text-[#57534E] leading-relaxed">{c.definition}</p>
                    <p className="text-xs text-[#115E59] font-medium leading-relaxed">
                      {c.bodyParallel}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
