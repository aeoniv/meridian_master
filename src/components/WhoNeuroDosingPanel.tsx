import { useState } from 'react';
import { AlertTriangle, ShieldAlert, Zap } from 'lucide-react';
import {
  DISTAL_TRANSPORT_6_LINES,
  WHO_NEUROANATOMY_REGISTRY,
} from '../data/meridianMastery/batch3TriadSystems';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';

interface WhoNeuroDosingPanelProps {
  mode: 'distal-6-line' | 'who-neuro';
  onSelectPointCode?: (pointCode: string) => void;
}

export function WhoNeuroDosingPanel({
  mode,
  onSelectPointCode,
}: WhoNeuroDosingPanelProps) {
  const [selectedNodeCode, setSelectedNodeCode] = useState<string>('ST36');
  const [st36Intensity, setSt36Intensity] = useState<'0.5mA' | '3.0mA'>('0.5mA');
  const [freqMode, setFreqMode] = useState<'2Hz' | '100Hz' | '2-100Hz'>('2-100Hz');

  const activeNode =
    WHO_NEUROANATOMY_REGISTRY.find((n) => n.code === selectedNodeCode) ??
    WHO_NEUROANATOMY_REGISTRY[0];

  if (mode === 'distal-6-line') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 5.3 · WHO 6-Line Distal Transport Vector (L1 Jing-Well → L6 He-Sea)
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              12-Meridian 6-Line Distal Transport Matrix
            </h2>
            <p className="text-xs text-[#57534E] mt-1">
              Maps I-Ching Hexagram Lines L1–L6 directly onto the Five-Shu + Yuan/Luo distal limb
              ladder across all 12 primary channels.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5E2DC] text-[#78716C] font-mono">
                  <th className="py-2.5 pr-3">Meridian</th>
                  <th className="py-2.5 pr-3">Conformation</th>
                  <th className="py-2.5 px-2">L1 Well</th>
                  <th className="py-2.5 px-2">L2 Spring</th>
                  <th className="py-2.5 px-2">L3 Stream</th>
                  <th className="py-2.5 px-2">L4 Yuan/Luo</th>
                  <th className="py-2.5 px-2">L5 River</th>
                  <th className="py-2.5 px-2">L6 Sea</th>
                  <th className="py-2.5 pl-3">Key Neuro Node</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E2DC] font-mono tabular-nums">
                {DISTAL_TRANSPORT_6_LINES.map((row) => (
                  <tr key={row.meridian} className="hover:bg-[#FAF9F6]">
                    <td className="py-2.5 pr-3 font-semibold text-[#1C1917]">{row.meridian}</td>
                    <td className="py-2.5 pr-3 font-sans text-[#57534E]">{row.conformation}</td>
                    {[row.l1, row.l2, row.l3, row.l4, row.l5, row.l6].map((pt) => (
                      <td key={pt} className="py-2.5 px-2">
                        <button
                          type="button"
                          onClick={() => onSelectPointCode?.(pt)}
                          className="text-[#0F766E] hover:underline cursor-pointer"
                        >
                          {pt}
                        </button>
                      </td>
                    ))}
                    <td className="py-2.5 pl-3 font-sans text-[#44403C]">{row.neuro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <AttachedPlatesStrip
          plateIds={['plate-10c-q6-hypercube']}
          heading="Attached Q6 Hypercube & 12-Meridian Distal Vector Plate"
          compact
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* 14 WHO Peripheral Neuroanatomy Registry */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 10.2 · Layer 2 Empirical Peripheral Neuroanatomy (14 Mapped Nodes)
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              WHO Acupoint Neuroanatomical Registry
            </h2>
          </div>
          <span className="text-xs text-[#78716C]">
            Educational neuroanatomical literacy · Not clinical self-prescription
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {WHO_NEUROANATOMY_REGISTRY.map((node) => (
            <button
              key={node.code}
              type="button"
              onClick={() => setSelectedNodeCode(node.code)}
              className={`px-3 py-1.5 text-xs font-mono rounded-lg border cursor-pointer ${
                node.code === activeNode.code
                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                  : node.tier === 'T1'
                  ? 'bg-[#F0FDFA] border-[#99F6E4] text-[#115E59]'
                  : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E]'
              }`}
            >
              {node.code} ({node.tier})
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 border-t border-[#E5E2DC]">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                {activeNode.code} · {activeNode.pinyin} ({activeNode.meridian})
              </h3>
              <span className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                Segments: {activeNode.segments} · Evidence {activeNode.tier}
              </span>
            </div>
            <p className="text-xs text-[#44403C]">
              <strong>Peripheral Nerve Targets:</strong> {activeNode.nerves}
            </p>
            <p className="text-sm text-[#44403C] leading-relaxed">
              <strong>Autonomic / Somatic Mechanism:</strong> {activeNode.mechanism}
            </p>
            <p className="text-xs text-[#57534E]">
              <strong>Clinical Domains:</strong> {activeNode.domains}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {activeNode.caution ? (
              <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991B1B]">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Safety Interlock</span>
                </div>
                <p className="text-xs text-[#7F1D1D] leading-relaxed">{activeNode.caution}</p>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-xs text-[#115E59]">
                Standard gentle manual acupressure and somatic self-care point (stop if sharp
                nerve pain occurs).
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Neuromodulation Dosing Bifurcation & Safety Interlocks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#0F766E]">
            <Zap className="w-3.5 h-3.5" />
            <span>Chapter 10.3 · Research Dosing Parameters (Informational Literacy)</span>
          </div>

          {/* ST36 Intensity Bifurcation */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1C1917]">
                ST-36 Intensity-Dependent Autonomic Bifurcation
              </span>
              <div className="inline-flex gap-1 p-1 bg-[#F5F3EE] rounded-lg">
                {(['0.5mA', '3.0mA'] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSt36Intensity(v)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md cursor-pointer ${
                      st36Intensity === v ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-[#44403C] p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] leading-relaxed">
              {st36Intensity === '0.5mA'
                ? 'Low-intensity (0.5 mA) recruits PROKR2+ deep peroneal sensory fibers driving the vagal–adrenal anti-inflammatory reflex (Nature 2021).'
                : 'High-intensity (3.0 mA) shifts recruitment to spinal sympathetic splanchnic pathways (Neuron 2020)—demonstrating why more stimulation is NOT always calming.'}
            </p>
          </div>

          {/* Frequency-Dependent Neuropeptide Output */}
          <div className="space-y-2.5 pt-3 border-t border-[#E5E2DC]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#1C1917]">
                Frequency-Dependent Neurochemical Output (Han 2003)
              </span>
              <div className="inline-flex gap-1 p-1 bg-[#F5F3EE] rounded-lg">
                {(['2Hz', '100Hz', '2-100Hz'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFreqMode(f)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md cursor-pointer ${
                      freqMode === f ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                    }`}
                  >
                    {f === '2-100Hz' ? '2/100 Hz' : f}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs text-[#44403C] p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] leading-relaxed">
              {freqMode === '2Hz'
                ? '2 Hz (Low Frequency): Releases beta-endorphin, enkephalin, and endomorphin acting on mu/delta opioid receptors.'
                : freqMode === '100Hz'
                ? '100 Hz (High Frequency): Releases dynorphin acting selectively on spinal kappa opioid receptors.'
                : 'Alternating 2/100 Hz: Synergistically engages both mu/delta and kappa pathways for broad endogenous analgesia.'}
            </p>
          </div>
        </div>

        {/* Mandatory Clinical Safety Interlocks */}
        <div className="lg:col-span-5 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#991B1B]">
            <ShieldAlert className="w-4 h-4" />
            <span>Mandatory Safety Interlocks</span>
          </div>
          <div className="space-y-3 text-xs leading-relaxed">
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#7F1D1D]">
              <strong>Pregnancy Contraindications:</strong> Avoid strong stimulation/EA at LI-4,
              SP-6, BL-60, BL-67, GB-21, CV-3–CV-6, and BL-31–BL-34. Gentle alternatives: PC-6
              (nausea), HT-7 (calm), ST-36 (gentle distal support).
            </div>
            <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#7F1D1D]">
              <strong>Pacemakers / Implanted Cardiac Devices (ICD):</strong> Strict lockout on
              electrical stimulation across the thorax or near leads (PC-6, HT-7); use manual
              acupressure and breathwork only.
            </div>
            <div className="p-3.5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-[#78350F]">
              <strong>Anticoagulants &amp; Herb–Drug Caution:</strong> Avoid aggressive deep work
              over vascular zones (BL-40, LI-4, SP-6) and watch herb interactions (Danshen +
              anticoagulants; Licorice + blood pressure/potassium).
            </div>
          </div>
        </div>
      </div>

      <AttachedPlatesStrip
        plateIds={[
          'overlay-1-neuroanatomy',
          'overlay-3-dosing-safety',
          'plate-10d-neuro-fascia',
          'plate-10e-dual-t1',
        ]}
        heading="Attached Chapter 10 Neuroanatomy, Dosing & Dual-T1 Plates"
        compact
      />
    </div>
  );
}
