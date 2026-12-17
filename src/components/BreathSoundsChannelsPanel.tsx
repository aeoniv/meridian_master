import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, Wind } from 'lucide-react';
import {
  SIX_CHANNELS_LIU_JING,
  SIX_HEALING_SOUNDS,
} from '../data/meridianMastery/batch3TriadSystems';

interface BreathSoundsChannelsPanelProps {
  mode: 'breath-sounds' | 'six-channels';
}

type BreathProtocolId = '4-2-6' | '0.1hz' | '4-4-8';

const BREATH_PROTOCOLS: Record<
  BreathProtocolId,
  {
    name: string;
    subtitle: string;
    inhale: number;
    hold: number;
    exhale: number;
    note: string;
  }
> = {
  '4-2-6': {
    name: '4-2-6 Diaphragmatic Qi Wave',
    subtitle: 'Chapter 3 · San Bao Qi Regulation',
    inhale: 4,
    hold: 2,
    exhale: 6,
    note: 'Silent nasal 360° lower-rib inhale (4s), open-glottis soft pause (2s — never Valsalva), continuous nasal exhale (6s). 12–18 cycles.',
  },
  '0.1hz': {
    name: '0.1 Hz (5s / 5s) HRV Coherence',
    subtitle: 'Chapter 6 & 10 · Vagal-Cardiac Resonance',
    inhale: 5,
    hold: 0,
    exhale: 5,
    note: 'Six breaths per minute maximizes respiratory sinus arrhythmia (RSA), baroreflex gain, and thoracic autonomic braking.',
  },
  '4-4-8': {
    name: '4-4-8 Lung Clearing Cadence',
    subtitle: 'Chapter 8 · Yin (03:00–05:00) Metal Phase',
    inhale: 4,
    hold: 4,
    exhale: 8,
    note: 'Extended smooth exhalation clears stale thoracic tension and pairs naturally with the Si (Metal) Healing Sound.',
  },
};

export function BreathSoundsChannelsPanel({
  mode,
}: BreathSoundsChannelsPanelProps) {
  const [protocolId, setProtocolId] = useState<BreathProtocolId>('4-2-6');
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [selectedSoundIdx, setSelectedSoundIdx] = useState<number>(0);

  const protocol = BREATH_PROTOCOLS[protocolId];
  const totalCycle = protocol.inhale + protocol.hold + protocol.exhale;

  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => +(prev + 0.1).toFixed(1));
    }, 100);
    return () => window.clearInterval(id);
  }, [isRunning]);

  const handleSelectProtocol = (next: BreathProtocolId) => {
    setProtocolId(next);
    setElapsedSec(0);
    setIsRunning(false);
  };

  const posInCycle = elapsedSec % totalCycle;
  const completedCycles = Math.floor(elapsedSec / totalCycle);

  let phaseLabel: 'Inhale' | 'Soft Pause' | 'Exhale' = 'Inhale';
  let phaseRemaining = protocol.inhale;
  let breathAmplitude = 0; // 0..1

  if (posInCycle < protocol.inhale) {
    phaseLabel = 'Inhale';
    phaseRemaining = Math.ceil(protocol.inhale - posInCycle);
    breathAmplitude = posInCycle / protocol.inhale;
  } else if (posInCycle < protocol.inhale + protocol.hold) {
    phaseLabel = 'Soft Pause';
    phaseRemaining = Math.ceil(protocol.inhale + protocol.hold - posInCycle);
    breathAmplitude = 1;
  } else {
    phaseLabel = 'Exhale';
    const exPos = posInCycle - protocol.inhale - protocol.hold;
    phaseRemaining = Math.ceil(protocol.exhale - exPos);
    breathAmplitude = Math.max(0, 1 - exPos / protocol.exhale);
  }

  const activeSound = SIX_HEALING_SOUNDS[selectedSoundIdx] ?? SIX_HEALING_SOUNDS[0];

  if (mode === 'six-channels') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 5 · Shanghan Lun Six Conformations (Liu Jing 六經)
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Six Channels Depth Ladder &amp; Pathogenic Factors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SIX_CHANNELS_LIU_JING.map((ch, idx) => (
              <div
                key={ch.name}
                className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#0F766E] font-semibold">0{idx + 1}</span>
                  <span className="text-[#78716C]">{ch.layer}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#1C1917]">{ch.name}</h3>
                <p className="text-xs text-[#44403C]">
                  <strong>Zang-Fu Pair:</strong> {ch.pair}
                </p>
                <p className="text-xs text-[#57534E]">
                  <strong>Pathogenic Factors:</strong> {ch.factors}
                </p>
                <p className="text-xs text-[#78716C]">
                  <strong>Orifice &amp; Sense:</strong> {ch.orifice}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-2 text-xs text-[#57534E] leading-relaxed">
            <p className="font-semibold text-[#1C1917]">
              Contemplative Somatic Body-Scan Reference (Cross-Tradition Interoception)
            </p>
            <p>
              <strong>32 Parts of the Body (Dvattimsakara):</strong> 20 solid/earth components
              (hair, nails, teeth, skin, flesh, sinews, bones, marrow, organs, brain) + 12
              fluid/water components (bile, phlegm, blood, sweat, fat, tears, saliva, synovial
              fluid, urine). <strong>Five Aggregates (Skandhas):</strong> Form (Rupa), Feeling
              (Vedana), Perception (Sanna), Mental Formations (Sankhara), Consciousness (Vinnana).
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Live Breath Pacer + Six Healing Sounds
  const circleRadius = 38 + breathAmplitude * 36;

  return (
    <div className="space-y-8">
      {/* Live Sinusoidal Breath Pacer */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5E2DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3EE] rounded-lg">
            {(['4-2-6', '0.1hz', '4-4-8'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectProtocol(id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                  protocolId === id ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                }`}
              >
                {id === '0.1hz' ? '0.1 Hz (5s / 5s)' : `${id} Cadence`}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-lg bg-[#0F766E] text-white hover:bg-[#115E59] cursor-pointer"
            >
              {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isRunning ? 'Pause Pacer' : 'Start Pacer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsRunning(false);
                setElapsedSec(0);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-[#E5E2DC] bg-white text-[#1C1917] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 canvas-grid-bg p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#E5E2DC] flex flex-col items-center justify-center gap-4">
            <svg viewBox="0 0 240 200" className="w-60 h-48" role="img" aria-label="Sinusoidal diaphragmatic breath pacer">
              <circle
                cx="120"
                cy="100"
                r="76"
                fill="none"
                stroke="#D6D3CD"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="120"
                cy="100"
                r={circleRadius}
                fill="#0F766E"
                fillOpacity="0.16"
                stroke="#0F766E"
                strokeWidth="2.5"
              />
              <text
                x="120"
                y="94"
                textAnchor="middle"
                className="fill-[#1C1917] text-[14px] font-display font-semibold"
              >
                {phaseLabel}
              </text>
              <text
                x="120"
                y="114"
                textAnchor="middle"
                className="fill-[#0F766E] text-[15px] font-mono font-semibold tabular-nums"
              >
                {isRunning ? `${phaseRemaining}s` : `${totalCycle}s cycle`}
              </text>
            </svg>

            <div className="flex items-center gap-4 text-xs font-mono text-[#57534E] tabular-nums">
              <span>Inhale: {protocol.inhale}s</span>
              <span>·</span>
              <span>Pause: {protocol.hold}s</span>
              <span>·</span>
              <span>Exhale: {protocol.exhale}s</span>
              <span>·</span>
              <span className="text-[#0F766E] font-semibold">Cycles: {completedCycles}</span>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center space-y-4 bg-white">
            <div className="flex items-center gap-2 text-xs font-mono text-[#0F766E]">
              <Wind className="w-4 h-4" />
              <span>{protocol.subtitle}</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#1C1917]">{protocol.name}</h2>
            <p className="text-sm text-[#44403C] leading-relaxed">{protocol.note}</p>
            <div className="p-3.5 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] text-xs text-[#57534E]">
              <strong>Safety Cue:</strong> Keep shoulders still and glottis open on any pause
              (never strain or force Valsalva pressure). Stop immediately if dizzy.
            </div>
          </div>
        </div>
      </div>

      {/* Six Healing Sounds (Liu Zi Jue) */}
      <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-mono text-[#0F766E]">
              Chapter 5 · Liu Zi Jue (六字訣) in Sheng Generating Order
            </p>
            <h3 className="font-display text-2xl font-semibold text-[#1C1917] mt-0.5">
              Six Healing Sounds Acoustic Protocol
            </h3>
          </div>
          <span className="text-xs text-[#78716C]">
            6 soft sub-vocal repetitions per sound · Zero throat strain
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {SIX_HEALING_SOUNDS.map((s, idx) => {
            const isSel = idx === selectedSoundIdx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSoundIdx(idx)}
                className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                  isSel
                    ? 'bg-[#0F766E] border-[#0F766E] text-white'
                    : 'bg-[#FAF9F6] border-[#E5E2DC] text-[#1C1917] hover:border-[#0F766E]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{s.sound.split(' ')[0]}</span>
                  <span className="text-base">{s.hanzi}</span>
                </div>
                <div
                  className={`text-[11px] mt-1 ${
                    isSel ? 'text-[#CCFBF1]' : 'text-[#78716C]'
                  }`}
                >
                  {s.organ}
                </div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#E5E2DC]">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
              <Volume2 className="w-3.5 h-3.5 text-[#0F766E]" />
              <span>Acoustic Cue · {activeSound.sound}</span>
            </div>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeSound.mouth}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E5E2DC] space-y-1">
            <div className="text-xs font-semibold text-[#1C1917]">Paired Somatic Movement</div>
            <p className="text-xs text-[#57534E] leading-relaxed">{activeSound.movement}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] space-y-1">
            <div className="text-xs font-semibold text-[#115E59]">Emotion → Virtue Alchemy</div>
            <p className="text-sm font-display font-semibold text-[#0F766E]">
              {activeSound.alchemy}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
