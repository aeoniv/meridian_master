import { useState } from 'react';
import { AlertTriangle, Flame, RefreshCw, ShieldAlert } from 'lucide-react';
import {
  NEIDAN_LINEAGES,
  NEIDAN_THREE_PASSES,
  SNS_REGIONAL_OUTFLOW,
} from '../data/meridianMastery/batch3TriadSystems';
import { AttachedPlatesStrip } from './AttachedPlatesStrip';

export function SnsNeidanPanel() {
  const [selectedSnsId, setSelectedSnsId] = useState<string>('thoracic');
  const [alchemyCourse, setAlchemyCourse] = useState<'shun' | 'ni'>('ni');
  const [orbitCompare, setOrbitCompare] = useState<'orbits' | 'mopai-safety'>('mopai-safety');

  const activeSns =
    SNS_REGIONAL_OUTFLOW.find((r) => r.id === selectedSnsId) ?? SNS_REGIONAL_OUTFLOW[1];

  return (
    <div className="space-y-10">
      {/* Section 1: Sympathetic Nervous System (T1–L3) 4-Region Anatomical Explorer */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 6.2 · 14 Thoracolumbar Segments (T1–L2/L3) · 22–24 Chain Ganglia · ~1:20–30
              Divergence
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Sympathetic Nervous System (SNS) Regional Regulation
            </h2>
          </div>
          <span className="text-xs font-mono text-[#78716C]">
            ACh (pre) → Norepinephrine (post)
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {SNS_REGIONAL_OUTFLOW.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedSnsId(r.id)}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                r.id === activeSns.id
                  ? 'bg-[#0F766E] border-[#0F766E] text-white'
                  : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#0F766E]/40'
              }`}
            >
              <div className="text-xs font-semibold">{r.region}</div>
              <div
                className={`text-[10.5px] font-mono mt-0.5 truncate ${
                  r.id === activeSns.id ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                }`}
              >
                {r.outflow.split(' ')[0]}
              </div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[#E5E2DC]">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
            <div className="text-xs font-semibold text-[#1C1917]">Spinal Outflow &amp; Ganglia</div>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeSns.outflow}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
            <div className="text-xs font-semibold text-[#1C1917]">
              Primary Targets &amp; Receptors
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeSns.targets}</p>
          </div>
          <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1">
            <div className="text-xs font-semibold text-[#115E59]">
              Somatic Downregulation Protocol
            </div>
            <p className="text-xs text-[#115E59] leading-relaxed">{activeSns.downregulation}</p>
          </div>
        </div>
      </div>

      {/* Section 2: Classical Neidan Alchemy (Shun vs Ni + Three Passes) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-mono text-[#0F766E]">
                Chapter 11.2 · Cantong Qi &amp; Wuzhen Pian
              </p>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                Forward Course (Shun) vs. Inversion (Ni)
              </h3>
            </div>
            <div className="inline-flex gap-1 p-1 bg-[#F5F3EE] rounded-lg">
              <button
                type="button"
                onClick={() => setAlchemyCourse('shun')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  alchemyCourse === 'shun' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                }`}
              >
                Forward (Shun 順)
              </button>
              <button
                type="button"
                onClick={() => setAlchemyCourse('ni')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                  alchemyCourse === 'ni' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                }`}
              >
                Inversion (Ni 逆)
              </button>
            </div>
          </div>

          <div className="canvas-grid-bg rounded-xl border border-[#E5E2DC] p-4">
            <svg
              viewBox="0 0 360 155"
              className="w-full h-36"
              role="img"
              aria-label="Diagram comparing Forward Course Shun and Alchemical Inversion Ni between Qian, Kun, Kan, and Li"
            >
              <rect x="18" y="34" width="110" height="86" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.6" />
              <text x="73" y="64" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
                Precelestial
              </text>
              <text x="73" y="82" textAnchor="middle" className="fill-[#0F766E] text-[10px] font-mono">
                Qian ☰ · Kun ☷
              </text>
              <text x="73" y="100" textAnchor="middle" className="fill-[#78716C] text-[8.5px]">
                Sanyuan (Yuanjing/Qi/Shen)
              </text>

              <rect x="232" y="34" width="110" height="86" rx="12" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.6" />
              <text x="287" y="64" textAnchor="middle" className="fill-[#1C1917] text-[11px] font-semibold">
                Postcelestial
              </text>
              <text x="287" y="82" textAnchor="middle" className="fill-[#B45309] text-[10px] font-mono">
                Kan ☵ · Li ☲
              </text>
              <text x="287" y="100" textAnchor="middle" className="fill-[#78716C] text-[8.5px]">
                Shishen &amp; Outward Flow
              </text>

              {/* Connecting Arrow */}
              <path
                d={alchemyCourse === 'shun' ? 'M 134 77 L 224 77' : 'M 224 77 L 134 77'}
                stroke={alchemyCourse === 'shun' ? '#B45309' : '#0F766E'}
                strokeWidth="3"
                strokeDasharray="6 4"
                className="edge-flow-animated"
              />
              <text x="180" y="64" textAnchor="middle" className="fill-[#1C1917] text-[9.5px] font-mono font-semibold">
                {alchemyCourse === 'shun' ? 'SHUN (Differentiation) →' : '← NI (Huang Po Reversal)'}
              </text>
              <text x="180" y="142" textAnchor="middle" className="fill-[#57534E] text-[9px]">
                Huang Po (Yellow Woman) = True Intention uniting Kan True Lead &amp; Li True Mercury
              </text>
            </svg>
          </div>

          <p className="text-xs text-[#44403C] leading-relaxed">
            {alchemyCourse === 'shun'
              ? 'In the Forward Course (Shun), Qian gives its central Yang line to Kun (forming Kan ☵ Water/Kidneys) while Kun gives its central Yin line to Qian (forming Li ☲ Fire/Heart), dispersing vitality outward into reactive consciousness (Shishen).'
              : 'In Alchemical Inversion (Ni), True Intention (Huang Po) extracts True Yang (Lead) from inside Kan (☵) and unites it with True Yin (Mercury) inside Li (☲), restoring Precelestial unity (Sanyuan) at the Mysterious Pass (Xuanguan).'}
          </p>
        </div>

        {/* Three Passes & Three Chariots */}
        <div className="lg:col-span-6 bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#0F766E]">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Neijing Tu Topology · Posterior Du Mai Barriers</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[#1C1917]">
            The Three Passes (San Guan) &amp; Three Chariots
          </h3>
          <div className="divide-y divide-[#E5E2DC]">
            {NEIDAN_THREE_PASSES.map((p) => (
              <div key={p.name} className="py-3 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1C1917]">{p.name}</span>
                  <span className="text-[11px] font-mono text-[#0F766E]">{p.chariot}</span>
                </div>
                <p className="text-xs text-[#57534E] leading-relaxed">{p.note}</p>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#78716C] pt-2 border-t border-[#E5E2DC]">
            <strong>Mysterious Pass (Xuanguan Yi Qiao):</strong> Not a fixed physical spot, but the
            dynamic opening arising in deep stillness at the Living Zi Hour (Huo Zi Shi).
          </p>
        </div>
      </div>

      {/* Section 3: Dual Orbits vs Mo Pai Band 1 Safety Architecture */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-mono text-[#991B1B]">
              Chapter 1.3 &amp; 11.2.4 · Critical Cross-System Boundary &amp; Lineages
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Celestial Circuits &amp; Mo Pai vs. Classical Neidan Guardrails
            </h3>
          </div>

          <div className="inline-flex gap-1 p-1 bg-[#F5F3EE] rounded-lg self-start">
            <button
              type="button"
              onClick={() => setOrbitCompare('mopai-safety')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                orbitCompare === 'mopai-safety'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E]'
              }`}
            >
              Mo Pai vs. Neidan Boundary
            </button>
            <button
              type="button"
              onClick={() => setOrbitCompare('orbits')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                orbitCompare === 'orbits' ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
              }`}
            >
              Xiao/Da Zhoutian &amp; Lineages
            </button>
          </div>
        </div>

        {orbitCompare === 'mopai-safety' ? (
          <div className="space-y-5">
            <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs text-[#7F1D1D] leading-relaxed">
                <p className="font-semibold">
                  CRITICAL CROSS-SYSTEM CONFLICT — NEVER MIX IN THE SAME SESSION
                </p>
                <p>
                  Mo Pai Band 1 (Levels 1–2b, archival Track B reference only) strictly confines
                  accumulation/compression to the Lower Dantian and{' '}
                  <strong>prohibits intentionally routing Qi up the Du Mai spine</strong>, whereas
                  Classical Neidan Stage 2 routes the Microcosmic Orbit (Du Mai ascent → Que Qiao
                  → Ren Mai descent).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2 text-xs text-[#44403C]">
                <div className="font-semibold text-[#1C1917] inline-flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#B45309]" />
                  <span>Mo Pai Band 1 (Archival Compilation · L1–L2b)</span>
                </div>
                <p>
                  <strong>Spine / Du Mai:</strong> Strictly prohibited.
                </p>
                <p>
                  <strong>Hands:</strong> Full-Lotus open palms up; Half-Lotus thumb-index seal
                  (LU-11 ↔ LI-1).
                </p>
                <p>
                  <strong>Core:</strong> Single-point Lower Dantian only (L1 passive; L2a
                  compression carries high Valsalva barotrauma risk).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-2 text-xs text-[#115E59]">
                <div className="font-semibold inline-flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span>Classical Neidan (Wuzhen Pian / Cantong Qi)</span>
                </div>
                <p>
                  <strong>Circuit:</strong> Du Mai posterior ascent → Que Qiao tongue bridge → Ren
                  Mai anterior descent.
                </p>
                <p>
                  <strong>Hands:</strong> Ziwu Jue bimanual seal or Wo Gu (thumb tucked capping
                  PC-8).
                </p>
                <p>
                  <strong>Hard Session Buffers:</strong> 20–30 min pre-meal / 2+ hr post-meal
                  buffer; 60 min thermal/water lockout; 3–5 min Shou Gong exit; abort on cranial
                  pressure, tinnitus spike, dizziness, or chest tightness.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                <div className="font-semibold text-[#1C1917]">
                  Lesser Celestial Circuit (Xiao Zhoutian 小周天)
                </div>
                <p className="text-[#57534E] leading-relaxed">
                  Stage 2 (<em>Lianjing Huaqi</em>). Triggered by Living Zi Hour (<em>Huo Zi Shi</em>
                  ). Active pacing along Du Mai → Que Qiao → Ren Mai using Martial Fire ascent,
                  Civil Fire descent, and Muyu bathing at Mao &amp; You.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                <div className="font-semibold text-[#1C1917]">
                  Greater Celestial Circuit (Da Zhoutian 大周天)
                </div>
                <p className="text-[#57534E] leading-relaxed">
                  Stage 3 (<em>Lianqi Huashen</em>). Triggered by True Zi Hour (<em>Zheng Zi Shi</em>
                  ). Spontaneous Wuwei circulation through all 8 Extraordinary Vessels governed by
                  Embryonic Breathing (<em>Taixi</em>).
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {NEIDAN_LINEAGES.map((l) => (
                <div
                  key={l.lineage}
                  className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1"
                >
                  <div className="text-xs font-semibold text-[#1C1917]">{l.lineage}</div>
                  <div className="text-[11px] font-mono text-[#0F766E]">{l.sequence}</div>
                  <p className="text-xs text-[#57534E] leading-relaxed">{l.focus}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AttachedPlatesStrip
        plateIds={[
          'plate-1-mopai-neidan',
          'plate-3-seals-valves',
          'mp-01-level1',
          'mp-02-level2a-seated',
          'mp-03-level2a-standing',
          'mp-04-level2b-mobilization',
          'mp-05-band1-progression',
        ]}
        heading="Attached Chapter 1.4 Plates · Neidan Architecture, Canonical Seals & Mo Pai Band 1 Deck (MP-01 – MP-05)"
        compact
      />
    </div>
  );
}
