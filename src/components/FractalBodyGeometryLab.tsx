import { useState } from 'react';
import { AlertTriangle, ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import {
  CALF_TORSO_ZONES,
  EVERYDAY_FRACTAL_DOMAINS,
  JOINT_SPIDER_WEB_LINKS,
  PLATONIC_SOLIDS,
  PlatonicSolidSpec,
} from '../data/meridianMastery/batch2GeometryScience';
import { MeridianCode } from '../types/meridian';
import { BaguaCompassPanel } from './BaguaCompassPanel';

interface FractalBodyGeometryLabProps {
  onJumpToPoint: (meridian: MeridianCode, pointCode: string) => void;
}

function PlatonicWireframeSvg({ solid }: { solid: PlatonicSolidSpec }) {
  return (
    <svg
      viewBox="0 0 200 180"
      className="w-full h-44"
      role="img"
      aria-label={`${solid.name} sacred geometry wireframe`}
    >
      <circle
        cx="100"
        cy="90"
        r="70"
        fill="#FFFFFF"
        fillOpacity="0.85"
        stroke="#E5E2DC"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      {solid.id === 'tetrahedron' && (
        <g stroke={solid.color} strokeWidth="2" fill={solid.color} fillOpacity="0.09">
          <polygon points="100,26 158,132 42,132" />
          <line x1="100" y1="26" x2="100" y2="102" strokeDasharray="4 3" />
          <line x1="42" y1="132" x2="100" y2="102" strokeDasharray="4 3" />
          <line x1="158" y1="132" x2="100" y2="102" strokeDasharray="4 3" />
        </g>
      )}
      {solid.id === 'octahedron' && (
        <g stroke={solid.color} strokeWidth="2" fill={solid.color} fillOpacity="0.09">
          <polygon points="100,22 156,90 100,158 44,90" />
          <polygon points="44,90 100,72 156,90 100,108" fillOpacity="0.14" />
          <line x1="100" y1="22" x2="100" y2="158" strokeDasharray="4 3" />
        </g>
      )}
      {solid.id === 'cube' && (
        <g stroke={solid.color} strokeWidth="2" fill={solid.color} fillOpacity="0.09">
          <rect x="52" y="54" width="76" height="76" />
          <rect x="74" y="34" width="76" height="76" fillOpacity="0.05" />
          <line x1="52" y1="54" x2="74" y2="34" />
          <line x1="128" y1="54" x2="150" y2="34" />
          <line x1="52" y1="130" x2="74" y2="110" strokeDasharray="4 3" />
          <line x1="128" y1="130" x2="150" y2="110" />
        </g>
      )}
      {solid.id === 'icosahedron' && (
        <g stroke={solid.color} strokeWidth="1.8" fill={solid.color} fillOpacity="0.08">
          <polygon points="100,22 158,56 158,124 100,158 42,124 42,56" />
          <polygon points="100,52 138,116 62,116" fillOpacity="0.14" />
          <line x1="100" y1="22" x2="100" y2="52" />
          <line x1="42" y1="56" x2="100" y2="52" />
          <line x1="158" y1="56" x2="100" y2="52" />
          <line x1="42" y1="56" x2="62" y2="116" />
          <line x1="158" y1="56" x2="138" y2="116" />
          <line x1="42" y1="124" x2="62" y2="116" />
          <line x1="158" y1="124" x2="138" y2="116" />
          <line x1="100" y1="158" x2="62" y2="116" />
          <line x1="100" y1="158" x2="138" y2="116" />
        </g>
      )}
      {solid.id === 'dodecahedron' && (
        <g stroke={solid.color} strokeWidth="1.8" fill={solid.color} fillOpacity="0.08">
          <polygon points="100,24 152,50 162,108 128,152 72,152 38,108 48,50" />
          <polygon points="100,56 130,78 118,114 82,114 70,78" fillOpacity="0.16" />
          <line x1="100" y1="24" x2="100" y2="56" />
          <line x1="152" y1="50" x2="130" y2="78" />
          <line x1="128" y1="152" x2="118" y2="114" />
          <line x1="72" y1="152" x2="82" y2="114" />
          <line x1="48" y1="50" x2="70" y2="78" />
        </g>
      )}
    </svg>
  );
}

export function FractalBodyGeometryLab({
  onJumpToPoint,
}: FractalBodyGeometryLabProps) {
  const [subView, setSubView] = useState<'fractal' | 'bagua-compass'>('fractal');
  const [somaticMode, setSomaticMode] = useState<'calf-torso' | 'joint-web'>('calf-torso');
  const [selectedZoneId, setSelectedZoneId] = useState<'upper' | 'middle' | 'lower'>('lower');
  const [selectedJointId, setSelectedJointId] = useState<
    'shoulder-hip' | 'elbow-knee' | 'wrist-ankle'
  >('shoulder-hip');

  const [selectedSolidId, setSelectedSolidId] =
    useState<PlatonicSolidSpec['id']>('dodecahedron');
  const [lightMode, setLightMode] = useState<'emitted' | 'subtractive'>('emitted');
  const [showRefractionLines, setShowRefractionLines] = useState<boolean>(true);
  const [selectedFractalId, setSelectedFractalId] = useState<string>('microsystems');

  const activeZone =
    CALF_TORSO_ZONES.find((z) => z.id === selectedZoneId) ?? CALF_TORSO_ZONES[0];
  const activeJoint =
    JOINT_SPIDER_WEB_LINKS.find((j) => j.id === selectedJointId) ?? JOINT_SPIDER_WEB_LINKS[0];
  const activeSolid =
    PLATONIC_SOLIDS.find((s) => s.id === selectedSolidId) ?? PLATONIC_SOLIDS[4];
  const activeFractal =
    EVERYDAY_FRACTAL_DOMAINS.find((f) => f.id === selectedFractalId) ??
    EVERYDAY_FRACTAL_DOMAINS[1];

  return (
    <div className="space-y-12">
      {/* Editorial Header */}
      <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[#E5E2DC] pb-5">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
            <span>Fractal &amp; Science Track</span>
            <span aria-hidden="true">·</span>
            <span>Fractal Anatomy · Sacred Geometry · Bagua Compass &amp; 9 Seals</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917]">
            Fractal Body Lab, Platonic Solids &amp; Bagua Compass
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
            Explore somatic calf-to-torso and joint spider-web exercises, the Five Platonic Solids,
            and Clay Taylor’s 27.3° Phi refraction—or switch to the Later Heaven Bagua compass, 8
            Mother Palms, 8 Extraordinary Vessels, and 9 Baopuzi Seals.
          </p>
        </div>

        <div className="flex flex-wrap gap-1 p-1 rounded-xl border border-[#E5E2DC] bg-white self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSubView('fractal')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'fractal'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Fractal Body &amp; Platonic Solids
          </button>
          <button
            type="button"
            onClick={() => setSubView('bagua-compass')}
            className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              subView === 'bagua-compass'
                ? 'bg-[#0F766E] text-white'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            Bagua Compass, Palms &amp; 9 Seals
          </button>
        </div>
      </section>

      {subView === 'bagua-compass' ? (
        <BaguaCompassPanel mode="compass" onJumpToPoint={onJumpToPoint} />
      ) : (
        <>
          {/* Primary Two-Zone Somatic Sandbox */}
      <section className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg self-start">
            <button
              type="button"
              onClick={() => setSomaticMode('calf-torso')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                somaticMode === 'calf-torso'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Calf-to-Torso Fractal Mirror
            </button>
            <button
              type="button"
              onClick={() => setSomaticMode('joint-web')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                somaticMode === 'joint-web'
                  ? 'bg-white text-[#1C1917] shadow-sm'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Joint Spider-Web &amp; Tandem Pairing
            </button>
          </div>

          <span className="text-xs font-mono text-[#78716C]">
            {somaticMode === 'calf-torso'
              ? 'Filter of Three · Self-Exploration'
              : 'Hips = Lower Shoulders · Shoulders = Upper Hips'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Interactive SVG Stage (7 cols) */}
          <div className="lg:col-span-7 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col justify-between">
            {somaticMode === 'calf-torso' ? (
              <svg
                viewBox="0 0 520 340"
                className="w-full h-auto max-h-[360px]"
                role="img"
                aria-label="Interactive Calf-to-Torso 3-zone fractal mirror diagram"
              >
                {/* Labels */}
                <text x="115" y="28" textAnchor="middle" className="fill-[#1C1917] text-[12px] font-semibold">
                  Lower Leg / Calf (Micro-Scale)
                </text>
                <text x="392" y="28" textAnchor="middle" className="fill-[#1C1917] text-[12px] font-semibold">
                  Torso &amp; Pelvis (Macro-Scale)
                </text>

                {/* Calf Silhouette */}
                <path
                  d="M 88 48 C 82 88, 72 128, 78 176 C 84 218, 92 254, 94 294 L 138 294 C 142 254, 152 212, 156 168 C 160 124, 152 86, 144 48 Z"
                  fill="#FFFFFF"
                  stroke="#A8A29E"
                  strokeWidth="1.8"
                />

                {/* Torso Silhouette */}
                <path
                  d="M 326 62 C 344 48, 440 48, 458 62 L 470 118 C 460 162, 452 204, 464 252 C 454 282, 424 296, 392 296 C 360 296, 330 282, 320 252 C 332 204, 324 162, 314 118 Z"
                  fill="#FFFFFF"
                  stroke="#A8A29E"
                  strokeWidth="1.8"
                />

                {/* 3 Synchronized Clickable Zones */}
                {(
                  [
                    {
                      id: 'upper',
                      calfY: 66,
                      calfH: 66,
                      torsoY: 64,
                      torsoH: 68,
                      color: '#0F766E',
                      calfLabel: 'Upper Calf',
                      torsoLabel: 'Upper Back & Scapulae',
                    },
                    {
                      id: 'middle',
                      calfY: 138,
                      calfH: 68,
                      torsoY: 138,
                      torsoH: 68,
                      color: '#B45309',
                      calfLabel: 'Middle Calf',
                      torsoLabel: 'Digestive / Ribs',
                    },
                    {
                      id: 'lower',
                      calfY: 212,
                      calfH: 68,
                      torsoY: 212,
                      torsoH: 72,
                      color: '#1D4ED8',
                      calfLabel: 'Lower Calf (SP 6)',
                      torsoLabel: 'Pelvis & Uterus',
                    },
                  ] as const
                ).map((z) => {
                  const isSel = z.id === activeZone.id;
                  const midY = z.calfY + z.calfH / 2;
                  return (
                    <g
                      key={z.id}
                      onClick={() => setSelectedZoneId(z.id)}
                      className="cursor-pointer"
                    >
                      {/* Calf Zone */}
                      <rect
                        x="84"
                        y={z.calfY}
                        width="64"
                        height={z.calfH}
                        rx="10"
                        fill={z.color}
                        fillOpacity={isSel ? 0.24 : 0.06}
                        stroke={z.color}
                        strokeWidth={isSel ? 2.4 : 1.2}
                      />
                      <text
                        x="116"
                        y={midY + 4}
                        textAnchor="middle"
                        className="fill-[#1C1917] text-[9.5px] font-semibold"
                      >
                        {z.calfLabel}
                      </text>

                      {/* Torso Zone */}
                      <rect
                        x="332"
                        y={z.torsoY}
                        width="120"
                        height={z.torsoH}
                        rx="12"
                        fill={z.color}
                        fillOpacity={isSel ? 0.24 : 0.06}
                        stroke={z.color}
                        strokeWidth={isSel ? 2.4 : 1.2}
                      />
                      <text
                        x="392"
                        y={z.torsoY + z.torsoH / 2 + 4}
                        textAnchor="middle"
                        className="fill-[#1C1917] text-[10px] font-semibold"
                      >
                        {z.torsoLabel}
                      </text>

                      {/* Holographic Mirror Arc */}
                      <path
                        d={`M 152 ${midY} C 215 ${midY - 12}, 265 ${midY - 12}, 328 ${midY}`}
                        fill="none"
                        stroke={z.color}
                        strokeWidth={isSel ? 2.8 : 1.2}
                        strokeDasharray={isSel ? '6 4' : '3 4'}
                        opacity={isSel ? 1 : 0.35}
                        className={isSel ? 'edge-flow-animated' : ''}
                      />
                    </g>
                  );
                })}

                {/* SP 6 Marker on Lower Calf */}
                <circle cx="96" cy="248" r="5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.5" />
                <text x="68" y="252" textAnchor="end" className="fill-[#1D4ED8] text-[9.5px] font-mono font-semibold">
                  SP 6
                </text>

                <text x="260" y="324" textAnchor="middle" className="fill-[#78716C] text-[10px]">
                  Click any band on the calf or torso to highlight its fractal counterpart
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 520 340"
                className="w-full h-auto max-h-[360px]"
                role="img"
                aria-label="Joint spider-web tandem pairing diagram linking shoulders with hips, elbows with knees, and wrists with ankles"
              >
                {/* Spider-Web Background Rings */}
                {[52, 96, 138].map((r) => (
                  <circle
                    key={r}
                    cx="260"
                    cy="168"
                    r={r}
                    fill="none"
                    stroke="#D6D3CD"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Central Spine Axis */}
                <line x1="260" y1="42" x2="260" y2="294" stroke="#A8A29E" strokeWidth="2" />
                <circle cx="260" cy="48" r="14" fill="#FFFFFF" stroke="#A8A29E" strokeWidth="1.8" />

                {/* Cross-Body Geometric Tension Lines */}
                {/* Shoulder <-> Hip */}
                <g
                  onClick={() => setSelectedJointId('shoulder-hip')}
                  className="cursor-pointer"
                >
                  <line
                    x1="192"
                    y1="94"
                    x2="314"
                    y2="188"
                    stroke="#0F766E"
                    strokeWidth={activeJoint.id === 'shoulder-hip' ? 3 : 1.3}
                    strokeDasharray="6 4"
                    opacity={activeJoint.id === 'shoulder-hip' ? 1 : 0.35}
                    className={activeJoint.id === 'shoulder-hip' ? 'edge-flow-animated' : ''}
                  />
                  <line
                    x1="328"
                    y1="94"
                    x2="206"
                    y2="188"
                    stroke="#0F766E"
                    strokeWidth={activeJoint.id === 'shoulder-hip' ? 3 : 1.3}
                    strokeDasharray="6 4"
                    opacity={activeJoint.id === 'shoulder-hip' ? 1 : 0.35}
                    className={activeJoint.id === 'shoulder-hip' ? 'edge-flow-animated' : ''}
                  />
                  {[
                    [192, 94, 'L Shoulder'],
                    [328, 94, 'R Shoulder'],
                    [206, 188, 'L Hip'],
                    [314, 188, 'R Hip'],
                  ].map(([cx, cy, lbl]) => (
                    <g key={String(lbl)}>
                      <circle
                        cx={Number(cx)}
                        cy={Number(cy)}
                        r={activeJoint.id === 'shoulder-hip' ? 12 : 9}
                        fill={activeJoint.id === 'shoulder-hip' ? '#0F766E' : '#FFFFFF'}
                        stroke="#0F766E"
                        strokeWidth="2"
                      />
                      <text
                        x={Number(cx) < 260 ? Number(cx) - 18 : Number(cx) + 18}
                        y={Number(cy) + 4}
                        textAnchor={Number(cx) < 260 ? 'end' : 'start'}
                        className="fill-[#1C1917] text-[10px] font-semibold"
                      >
                        {lbl}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Elbow <-> Knee */}
                <g
                  onClick={() => setSelectedJointId('elbow-knee')}
                  className="cursor-pointer"
                >
                  <path
                    d="M 150 144 Q 178 194, 212 246"
                    fill="none"
                    stroke="#B45309"
                    strokeWidth={activeJoint.id === 'elbow-knee' ? 2.8 : 1.2}
                    strokeDasharray="5 4"
                    opacity={activeJoint.id === 'elbow-knee' ? 1 : 0.35}
                  />
                  <path
                    d="M 370 144 Q 342 194, 308 246"
                    fill="none"
                    stroke="#B45309"
                    strokeWidth={activeJoint.id === 'elbow-knee' ? 2.8 : 1.2}
                    strokeDasharray="5 4"
                    opacity={activeJoint.id === 'elbow-knee' ? 1 : 0.35}
                  />
                  {[
                    [150, 144, 'Elbow'],
                    [370, 144, 'Elbow'],
                    [212, 246, 'Knee'],
                    [308, 246, 'Knee'],
                  ].map(([cx, cy, lbl], i) => (
                    <g key={`${lbl}-${i}`}>
                      <circle
                        cx={Number(cx)}
                        cy={Number(cy)}
                        r={activeJoint.id === 'elbow-knee' ? 10 : 8}
                        fill={activeJoint.id === 'elbow-knee' ? '#B45309' : '#FFFFFF'}
                        stroke="#B45309"
                        strokeWidth="2"
                      />
                      <text
                        x={Number(cx) < 260 ? Number(cx) - 14 : Number(cx) + 14}
                        y={Number(cy) + 3}
                        textAnchor={Number(cx) < 260 ? 'end' : 'start'}
                        className="fill-[#57534E] text-[9.5px]"
                      >
                        {lbl}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Wrist <-> Ankle */}
                <g
                  onClick={() => setSelectedJointId('wrist-ankle')}
                  className="cursor-pointer"
                >
                  {[
                    [126, 196, 'Wrist'],
                    [394, 196, 'Wrist'],
                    [218, 298, 'Ankle'],
                    [302, 298, 'Ankle'],
                  ].map(([cx, cy, lbl], i) => (
                    <g key={`${lbl}-${i}`}>
                      <circle
                        cx={Number(cx)}
                        cy={Number(cy)}
                        r={activeJoint.id === 'wrist-ankle' ? 10 : 7.5}
                        fill={activeJoint.id === 'wrist-ankle' ? '#1D4ED8' : '#FFFFFF'}
                        stroke="#1D4ED8"
                        strokeWidth="2"
                      />
                      <text
                        x={Number(cx) < 260 ? Number(cx) - 14 : Number(cx) + 14}
                        y={Number(cy) + 3}
                        textAnchor={Number(cx) < 260 ? 'end' : 'start'}
                        className="fill-[#57534E] text-[9.5px]"
                      >
                        {lbl}
                      </text>
                    </g>
                  ))}
                </g>

                <text x="260" y="330" textAnchor="middle" className="fill-[#78716C] text-[10px]">
                  Joints behave like water droplets on a spider’s web—shifting one shifts all
                </text>
              </svg>
            )}
          </div>

          {/* Right Guidance & Action Panel (5 cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
            {somaticMode === 'calf-torso' ? (
              <>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] mb-1">
                      {activeZone.label} · Calf-to-Torso Exercise
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      {activeZone.calfArea}
                    </h2>
                    <p className="text-xs font-medium text-[#57534E] mt-1">
                      Mirrors: {activeZone.torsoMirror}
                    </p>
                  </div>

                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {activeZone.clinicalInsight}
                  </p>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Somatic Practice Cue
                    </p>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {activeZone.somaticCue}
                    </p>
                  </div>

                  {activeZone.pointCode && activeZone.meridian && (
                    <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] space-y-2">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#991B1B]">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>Anchor Point: {activeZone.pointAnchor} · Avoid in Pregnancy</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onJumpToPoint(activeZone.meridian!, activeZone.pointCode!)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F766E] hover:text-[#115E59] cursor-pointer"
                      >
                        Open {activeZone.pointCode} in Acupoint Atlas
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex items-center gap-1.5">
                  {CALF_TORSO_ZONES.map((z) => (
                    <button
                      key={z.id}
                      type="button"
                      onClick={() => setSelectedZoneId(z.id)}
                      className={`flex-1 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        z.id === activeZone.id
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-white border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-mono text-[#0F766E] mb-1">
                      {activeJoint.pairing}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                      {activeJoint.title}
                    </h2>
                    <p className="text-xs font-medium text-[#57534E] mt-1">
                      {activeJoint.somaticTerm}
                    </p>
                  </div>

                  <p className="text-sm text-[#44403C] leading-relaxed">
                    {activeJoint.clinicalStory}
                  </p>

                  <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1.5">
                    <p className="text-xs font-semibold text-[#1C1917]">
                      Spider-Web Geometric Principle
                    </p>
                    <p className="text-xs text-[#57534E] leading-relaxed">
                      {activeJoint.geometricPrinciple}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E2DC] flex flex-wrap gap-1.5">
                  {JOINT_SPIDER_WEB_LINKS.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => setSelectedJointId(j.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        j.id === activeJoint.id
                          ? 'bg-[#0F766E] border-[#0F766E] text-white'
                          : 'bg-white border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {j.id === 'shoulder-hip'
                        ? 'Shoulder ↔ Hip'
                        : j.id === 'elbow-knee'
                        ? 'Elbow ↔ Knee'
                        : 'Wrist ↔ Ankle'}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Five Platonic Solids + 27.3° Phi Light Refraction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Five Platonic Solids */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <p className="text-xs text-[#78716C]">
              Unified Family: Pi · Phi (1.618) · Fibonacci · Platonic Solids · Fractals
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              The Five Platonic Solids
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap gap-1.5">
              {PLATONIC_SOLIDS.map((solid) => (
                <button
                  key={solid.id}
                  type="button"
                  onClick={() => setSelectedSolidId(solid.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    solid.id === activeSolid.id
                      ? 'bg-[#1C1917] border-[#1C1917] text-white'
                      : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {solid.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-2 border-t border-[#E5E2DC]">
              <div className="sm:col-span-5 canvas-grid-bg rounded-xl border border-[#E5E2DC] p-3">
                <PlatonicWireframeSvg solid={activeSolid} />
              </div>

              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                    {activeSolid.name}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-[#0F766E]">
                    Element: {activeSolid.element}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#E5E2DC] text-center">
                  <div>
                    <div className="text-[11px] text-[#78716C]">Faces</div>
                    <div className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                      {activeSolid.faces}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">Face Angle</div>
                    <div className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                      {activeSolid.interiorAngle}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">Total Sum</div>
                    <div className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                      {activeSolid.totalDegrees}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#57534E] leading-relaxed">
                  {activeSolid.significance}
                </p>
                <p className="text-[11px] text-[#78716C]">
                  <strong>Phi (1.618 — “The Sacred Cut”):</strong> Denies circular closure so
                  growth spirals outward fractally instead of looping back on itself.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Clay Taylor 27.3° Phi Scaling Angle & Light Rays */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <p className="text-xs text-[#78716C]">
              Clay Taylor · Spherical Refraction &amp; Primary Rays
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              27.3° Phi Angle &amp; Light Rays
            </h2>
          </div>

          <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
                <button
                  type="button"
                  onClick={() => setLightMode('emitted')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    lightMode === 'emitted'
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E]'
                  }`}
                >
                  Emitted (RGB)
                </button>
                <button
                  type="button"
                  onClick={() => setLightMode('subtractive')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    lightMode === 'subtractive'
                      ? 'bg-white text-[#1C1917] shadow-sm'
                      : 'text-[#57534E]'
                  }`}
                >
                  Subtractive (CMY)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowRefractionLines((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-mono text-[#0F766E] cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                27.3° Overlay: {showRefractionLines ? 'On' : 'Off'}
              </button>
            </div>

            <div className="canvas-grid-bg rounded-xl border border-[#E5E2DC] p-3">
              <svg
                viewBox="0 0 320 200"
                className="w-full h-44"
                role="img"
                aria-label="Clay Taylor 27.3 degree spherical refraction overlaid on torso aligning with GB 21 and heart core"
              >
                {/* Torso Outline */}
                <path
                  d="M 108 62 Q 160 44, 212 62 L 222 152 Q 160 174, 98 152 Z"
                  fill="#FFFFFF"
                  fillOpacity="0.88"
                  stroke="#A8A29E"
                  strokeWidth="1.5"
                />
                {/* Spherical Field */}
                <circle
                  cx="160"
                  cy="104"
                  r="64"
                  fill="none"
                  stroke="#0F766E"
                  strokeWidth="1.3"
                  strokeDasharray="4 4"
                />

                {/* 3 Overlapping Light Circles */}
                <circle
                  cx="160"
                  cy="86"
                  r="26"
                  fill={lightMode === 'emitted' ? '#EF4444' : '#06B6D4'}
                  fillOpacity="0.22"
                />
                <circle
                  cx="144"
                  cy="114"
                  r="26"
                  fill={lightMode === 'emitted' ? '#22C55E' : '#EC4899'}
                  fillOpacity="0.22"
                />
                <circle
                  cx="176"
                  cy="114"
                  r="26"
                  fill={lightMode === 'emitted' ? '#3B82F6' : '#EAB308'}
                  fillOpacity="0.22"
                />

                {/* Heart Center Node */}
                <circle
                  cx="160"
                  cy="104"
                  r="10"
                  fill={lightMode === 'emitted' ? '#16A34A' : '#DB2777'}
                  fillOpacity="0.85"
                />
                <text x="160" y="107" textAnchor="middle" className="fill-white text-[7.5px] font-mono font-semibold">
                  CORE
                </text>

                {/* 27.3° Phi Refraction Rays aligning to GB 21 */}
                {showRefractionLines && (
                  <g>
                    <line x1="160" y1="104" x2="112" y2="54" stroke="#B45309" strokeWidth="1.8" />
                    <line x1="160" y1="104" x2="208" y2="54" stroke="#B45309" strokeWidth="1.8" />
                    <circle cx="118" cy="60" r="5" fill="#B45309" />
                    <circle cx="202" cy="60" r="5" fill="#B45309" />
                    <text x="104" y="50" textAnchor="end" className="fill-[#B45309] text-[9.5px] font-mono font-semibold">
                      GB 21
                    </text>
                    <text x="216" y="50" textAnchor="start" className="fill-[#B45309] text-[9.5px] font-mono font-semibold">
                      27.3°
                    </text>
                  </g>
                )}

                <text x="160" y="190" textAnchor="middle" className="fill-[#57534E] text-[9.5px] font-mono">
                  {lightMode === 'emitted'
                    ? 'Emitted RGB Center = Green (Heart Frequency)'
                    : 'Subtractive CMY Center = Magenta'}
                </text>
              </svg>
            </div>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="text-[#57534E]">
                Refraction intersects the shoulders at <strong>GB 21</strong> &amp; Heart core.
              </span>
              <button
                type="button"
                onClick={() => onJumpToPoint('GB', 'GB 21')}
                className="inline-flex items-center gap-1 font-medium text-[#0F766E] hover:text-[#115E59] whitespace-nowrap cursor-pointer"
              >
                GB 21 <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Everyday Fractals, Microsystems & Chaos ECG */}
      <section className="space-y-5">
        <div>
          <p className="text-xs text-[#78716C]">
            Li (Chu Hsi) · Biological Microsystems · Chaos Theory
          </p>
          <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
            Fractals in Your Every Day
          </h2>
        </div>

        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            {EVERYDAY_FRACTAL_DOMAINS.map((domain) => (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedFractalId(domain.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  domain.id === activeFractal.id
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-[#E5E2DC]">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E]">
                <Layers className="w-3.5 h-3.5" />
                <span>{activeFractal.subtitle}</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                {activeFractal.title}
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                {activeFractal.corePattern}
              </p>

              <ul className="space-y-2 pt-1">
                {activeFractal.keyFacts.map((fact) => (
                  <li key={fact} className="text-xs text-[#57534E] leading-relaxed flex gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#0F766E] shrink-0 mt-0.5" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Contextual Visual Panel */}
            <div className="lg:col-span-5 canvas-grid-bg rounded-xl border border-[#E5E2DC] p-5 flex flex-col justify-center gap-4">
              {activeFractal.id === 'chaos-ecg' ? (
                <div className="space-y-3">
                  <p className="text-xs font-mono font-semibold text-[#1C1917]">
                    Fractal Heartbeat Complexity (Harvard ECG Research)
                  </p>
                  <svg viewBox="0 0 300 120" className="w-full h-28">
                    <text x="6" y="14" className="fill-[#0F766E] text-[9px] font-mono font-semibold">
                      ● HEALTHY (Rich Fractal Variability)
                    </text>
                    <path
                      d="M 6 42 L 26 42 L 32 22 L 38 52 L 44 42 L 62 42 L 68 28 L 72 48 L 78 42 L 92 42 L 100 18 L 106 54 L 112 42 L 136 42 L 142 25 L 147 49 L 154 42 L 182 42 L 190 20 L 196 53 L 204 42 L 234 42 L 241 26 L 248 49 L 256 42 L 292 42"
                      fill="none"
                      stroke="#0F766E"
                      strokeWidth="2"
                    />
                    <text x="6" y="80" className="fill-[#B91C1C] text-[9px] font-mono font-semibold">
                      ▲ DISEASED (Loss of Fractal Complexity)
                    </text>
                    <path
                      d="M 6 102 L 46 102 L 50 92 L 54 106 L 58 102 L 106 102 L 110 92 L 114 106 L 118 102 L 166 102 L 170 92 L 174 106 L 178 102 L 226 102 L 230 92 L 234 106 L 238 102 L 292 102"
                      fill="none"
                      stroke="#B91C1C"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-[#0F766E]">Holographic Principle</p>
                  <p className="text-sm font-medium text-[#1C1917] leading-relaxed">
                    Every microsystem—ear, foot, iris, cortex, calf, or wrist pulse—encodes the
                    architecture of the entire organism through self-similar scaling.
                  </p>
                </div>
              )}

              {activeFractal.quote && (
                <p className="text-xs italic text-[#57534E] pt-3 border-t border-[#E5E2DC]">
                  {activeFractal.quote}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
}
