import { HEXAGRAMS_64 } from './batch3Hexagrams';

export type VisualPlateCategory =
  | 'chapter-plate'
  | 'mo-pai-deck'
  | 'celestial-12-phase'
  | 'empirical-overlay'
  | 'system-reference'
  | 'hexagram-card'
  | 'appendix-telemetry'
  | 'extended-hex-card';

export interface VisualPlateSpec {
  id: string;
  filename: string;
  title: string;
  category: VisualPlateCategory;
  chapterRef: string;
  description: string;
  driveFolderHint?: string;
  /** Optional mapping to 0..11 organ clock branch index */
  clockBranchIndex?: number;
  /** Optional mapping to King Wen hexagram number 1..64 */
  hexNumber?: number;
  /** Keywords used to match Drive filenames and inline images extracted from Google Docs */
  matchTokens: string[];
}

export const TRIAD_DRIVE_FOLDER_NAME = 'Triad_64_Hexagram_Visual_Deck';

const VERIFIED_HEX_CARDS = [
  { num: 1, file: 'Hex_01_Qian_Card.jpg', name: 'Qian (Creative Heaven)' },
  { num: 3, file: 'Hex_03_Zhun_Card.jpg', name: 'Zhun (Difficulty at the Beginning)' },
  { num: 4, file: 'Hex_04_Meng_Card.jpg', name: 'Meng (Youthful Folly)' },
  { num: 5, file: 'Hex_05_Xu_Card.jpg', name: 'Xu (Waiting / Nourishment)' },
  { num: 7, file: 'Hex_07_Shi_Card.jpg', name: 'Shi (The Army)' },
  { num: 8, file: 'Hex_08_Bi_Card.jpg', name: 'Bi (Holding Together)' },
  { num: 9, file: 'Hex_09_Xiao_Chu_Card.jpg', name: 'Xiao Chu (Small Taming)' },
  { num: 10, file: 'Hex_10_Lu_Card.jpg', name: 'Lu (Treading)' },
  { num: 11, file: 'Hex_11_Tai_Card.jpg', name: 'Tai (Peace / Tranquility)' },
  { num: 12, file: 'Hex_12_Pi_Card.jpg', name: 'Pi (Standstill)' },
  { num: 13, file: 'Hex_13_Tong_Ren_Card.jpg', name: 'Tong Ren (Fellowship)' },
  { num: 14, file: 'Hex_14_Da_You_Card.jpg', name: 'Da You (Great Possession)' },
  { num: 15, file: 'Hex_15_Qian_Modesty_Card.jpg', name: 'Qian (Modesty)' },
  { num: 16, file: 'Hex_16_Yu_Card.jpg', name: 'Yu (Enthusiasm)' },
  { num: 17, file: 'Hex_17_Sui_Card.jpg', name: 'Sui (Following)' },
  { num: 18, file: 'Hex_18_Gu_Card.jpg', name: 'Gu (Work on the Decayed)' },
  { num: 20, file: 'Hex_20_Guan_Card.jpg', name: 'Guan (Contemplation)' },
  { num: 39, file: 'Hex_39_Jian_Card.jpg', name: 'Jian (Obstruction — Dual-T1 Posterior)' },
  { num: 42, file: 'Hex_42_Yi_Card.jpg', name: 'Yi (Increase — Fu-Qi Wood Archetype)' },
  { num: 52, file: 'Hex_52_Gen_Card.jpg', name: 'Gen (Keeping Still — Dual-T1 Anterior)' },
];

const VERIFIED_HEX_NUMBERS = new Set(VERIFIED_HEX_CARDS.map((c) => c.num));

/**
 * Complete 52 explicitly referenced visual plates in the Triad Course Blueprint:
 * - 3 Chapter Technical Plates (Plates 1–3)
 * - 5 Dedicated Mo Pai Band 1 Plates (MP-01 – MP-05)
 * - 12 Celestial Blueprint Phase Plates (Stage_B_Phase_01 – 12)
 * - 3 Chapter 9 & 10 Empirical Overlays (Section_9_4_Overlay_1 – 3)
 * - 5 Chapter 10 System Reference Plates (Plates 10A – 10E)
 * - 20 Verified 6-Slot Hexagram Protocol Master Cards
 * - 4 Appendix A Digital Telemetry & Software Instrumentation Plates (HEX-SW-01 – 04)
 */
export const TRIAD_VISUAL_PLATES: VisualPlateSpec[] = [
  // 1. Chapter Technical Plates (3)
  {
    id: 'plate-1-mopai-neidan',
    filename: 'Plate_1_Mo_Pai_vs_Classical_Neidan_Architecture.jpg',
    title: 'Plate 1 — Mo Pai (Band 1) vs. Classical Neidan Structural Architecture',
    category: 'chapter-plate',
    chapterRef: 'Chapter 1.4',
    description:
      'Compares Mo Pai Band 1 seated bare-ground accumulation against classical Neidan Three Dantians and Ren/Du orbital circulation.',
    matchTokens: ['plate_1', 'plate 1', 'plate-1', 'mo_pai_vs_classical', 'neidan_architecture'],
  },
  {
    id: 'plate-2-huohou-clock',
    filename: 'Plate_2_Huohou_12_Sovereign_Hexagrams_24Hr_TCM_Clock.jpg',
    title: 'Plate 2 — Huohou 12 Sovereign Hexagrams & 24-Hour TCM Organ Clock',
    category: 'chapter-plate',
    chapterRef: 'Chapter 8.1',
    description:
      'Maps the 12 Earthly Branches, 24-hour organ peaks, Martial vs. Civil Fire arcs, and 12 Sovereign Hexagrams.',
    matchTokens: ['plate_2', 'plate 2', 'plate-2', 'huohou', 'sovereign_hexagrams', '24hr_tcm_clock'],
  },
  {
    id: 'plate-3-seals-valves',
    filename: 'Plate_3_Canonical_Seals_and_Axial_Valves.jpg',
    title: 'Plate 3 — Canonical Seals, Axial Valves & Pneumatic Interlock State Machine',
    category: 'chapter-plate',
    chapterRef: 'Chapter 1.4',
    description:
      'Illustrates Que Qiao tongue bridge, Huiyin lift, diaphragmatic pressure regulation, and canonical terminal seals.',
    matchTokens: ['plate_3', 'plate 3', 'plate-3', 'canonical_seals', 'axial_valves'],
  },

  // 2. Dedicated Mo Pai Band 1 Plate Deck (5 — Chapter 1.4)
  {
    id: 'mp-01-level1',
    filename: 'MP_01_Mo_Pai_Level_1_Accumulation.jpg',
    title: 'MP-01 — Mo Pai Level 1 Accumulation',
    category: 'mo-pai-deck',
    chapterRef: 'Chapter 1.4',
    description:
      'Band 1 Level 1 seated bare-ground accumulation: vertical spine, full-lotus open palms or half-lotus thumb-index seal, passive nasal breath, single-point Lower Dantian focus.',
    matchTokens: ['mp_01', 'mp-01', 'mp 01', 'mp_1', 'level_1_accumulation'],
  },
  {
    id: 'mp-02-level2a-seated',
    filename: 'MP_02_Mo_Pai_Level_2a_Seated_Compression.jpg',
    title: 'MP-02 — Mo Pai Level 2a Seated Compression',
    category: 'mo-pai-deck',
    chapterRef: 'Chapter 1.4',
    description:
      'Band 1 Level 2a seated compression mechanics: chest inhale driven into Lower Dantian under abdominal tension with forceful Huiyin lock (40–45s hold) and safety abort guardrails.',
    matchTokens: ['mp_02', 'mp-02', 'mp 02', 'mp_2', 'level_2a_seated_compression', 'seated_compression'],
  },
  {
    id: 'mp-03-level2a-standing',
    filename: 'MP_03_Mo_Pai_Level_2a_Standing_3_Phase_Push.jpg',
    title: 'MP-03 — Mo Pai Level 2a Standing 3-Phase Push',
    category: 'mo-pai-deck',
    chapterRef: 'Chapter 1.4',
    description:
      'Band 1 Level 2a standing Horse Stance (Ma Bu) 3-phase push sequence: retracted full hold → 50% forward / 50% exhale / half-open palms → 100% extended / full exhale.',
    matchTokens: ['mp_03', 'mp-03', 'mp 03', 'mp_3', 'standing_3_phase_push', '3_phase_push'],
  },
  {
    id: 'mp-04-level2b-mobilization',
    filename: 'MP_04_Mo_Pai_Level_2b_Mobilization.jpg',
    title: 'MP-04 — Mo Pai Level 2b Mobilization',
    category: 'mo-pai-deck',
    chapterRef: 'Chapter 1.4',
    description:
      'Band 1 Level 2b cord-cutting & sphere mobilization: bimanual isometric shear sweep across Lower Dantian and empty-lung seated internal rotation to perineum.',
    matchTokens: ['mp_04', 'mp-04', 'mp 04', 'mp_4', 'level_2b_mobilization', '2b_mobilization'],
  },
  {
    id: 'mp-05-band1-progression',
    filename: 'MP_05_Mo_Pai_Band_1_Progression_and_Boundaries.jpg',
    title: 'MP-05 — Mo Pai Band 1 Progression & Boundaries',
    category: 'mo-pai-deck',
    chapterRef: 'Chapter 1.4',
    description:
      'Complete Band 1 progression roadmap (L1 → L2a → L2b), exit gates, digestive/thermal buffers, Shou Gong closing, and cross-system conflict boundary against Neidan Du Mai routing.',
    matchTokens: ['mp_05', 'mp-05', 'mp 05', 'mp_5', 'band_1_progression', 'progression_and_boundaries'],
  },

  // 3. Complete 12-Phase Celestial Blueprint Plate Deck (12/12)
  {
    id: 'phase-01-lung',
    filename: 'Stage_B_Phase_01_Yin_Lung_Tai_Du_Mai.jpg',
    title: 'Phase 01 — Yin · Lung · #11 Tai · Du Mai (Binary Awakening)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 2 & 8',
    description: '03:00–05:00 Lung Yin window paired with Sovereign #11 Tai and Du Mai axial alignment.',
    clockBranchIndex: 0,
    matchTokens: ['phase_01', 'phase 01', 'phase-01', 'yin_lung_tai'],
  },
  {
    id: 'phase-02-li',
    filename: 'Stage_B_Phase_02_Mao_Large_Intestine_Da_Zhuang_Ren_Mai.jpg',
    title: 'Phase 02 — Mao · Large Intestine · #34 Da Zhuang · Ren Mai (Polarity Helix)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 2 & 8',
    description: '05:00–07:00 Large Intestine window paired with #34 Da Zhuang and Ren Mai polarity.',
    clockBranchIndex: 1,
    matchTokens: ['phase_02', 'phase 02', 'phase-02', 'mao_large_intestine'],
  },
  {
    id: 'phase-03-st',
    filename: 'Stage_B_Phase_03_Chen_Stomach_Guai_Chong_Mai.jpg',
    title: 'Phase 03 — Chen · Stomach · #43 Guai · Chong Mai (Cubic Root & Earth Cauldron)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 3 & 8',
    description: '07:00–09:00 Stomach window paired with #43 Guai and Chong Mai central cauldron.',
    clockBranchIndex: 2,
    matchTokens: ['phase_03', 'phase 03', 'phase-03', 'chen_stomach'],
  },
  {
    id: 'phase-04-sp',
    filename: 'Stage_B_Phase_04_Si_Spleen_Qian_Dai_Mai.jpg',
    title: 'Phase 04 — Si · Spleen · #01 Qian · Dai Mai (Four Seasons & Belt Torus)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 4 & 8',
    description: '09:00–11:00 Spleen window paired with #01 Qian peak Yang and Dai Mai horizontal belt torus.',
    clockBranchIndex: 3,
    matchTokens: ['phase_04', 'phase 04', 'phase-04', 'si_spleen'],
  },
  {
    id: 'phase-05-ht',
    filename: 'Stage_B_Phase_05_Wu_Heart_Gou_Yang_Qiao_Mai.jpg',
    title: 'Phase 05 — Wu · Heart · #44 Gou · Yang Qiao Mai (Five Elements Pentagram)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 4 & 8',
    description: '11:00–13:00 Heart midday Muyu window paired with #44 Gou and Five Elements pentagram.',
    clockBranchIndex: 4,
    matchTokens: ['phase_05', 'phase 05', 'phase-05', 'wu_heart'],
  },
  {
    id: 'phase-06-si',
    filename: 'Stage_B_Phase_06_Wei_Small_Intestine_Dun_Yin_Qiao_Mai.jpg',
    title: 'Phase 06 — Wei · Small Intestine · #33 Dun · Yin Qiao Mai (Hexagonal Six-Channel Lattice)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 5 & 8',
    description: '13:00–15:00 Small Intestine window paired with #33 Dun and Hexagonal Six-Channel lattice.',
    clockBranchIndex: 5,
    matchTokens: ['phase_06', 'phase 06', 'phase-06', 'wei_small_intestine'],
  },
  {
    id: 'phase-07-bl',
    filename: 'Stage_B_Phase_07_Shen_Bladder_Pi_Yang_Wei_Mai.jpg',
    title: 'Phase 07 — Shen · Bladder · #12 Pi · Yang Wei Mai (Seven-Stage Posterior Sinew Axis)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 6 & 8',
    description: '15:00–17:00 Bladder window paired with #12 Pi and seven-stage posterior sinew axis.',
    clockBranchIndex: 6,
    matchTokens: ['phase_07', 'phase 07', 'phase-07', 'shen_bladder'],
  },
  {
    id: 'phase-08-ki',
    filename: 'Stage_B_Phase_08_You_Kidney_Guan_Yin_Wei_Mai.jpg',
    title: 'Phase 08 — You · Kidney · #20 Guan · Yin Wei Mai (Dual Octagonal Bagua Compass)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 7 & 8',
    description: '17:00–19:00 Kidney window paired with #20 Guan and Dual Octagonal Bagua compass.',
    clockBranchIndex: 7,
    matchTokens: ['phase_08', 'phase 08', 'phase-08', 'you_kidney'],
  },
  {
    id: 'phase-09-pc',
    filename: 'Stage_B_Phase_09_Xu_Pericardium_Bo_Microcosmic_Orbit.jpg',
    title: 'Phase 09 — Xu · Pericardium · #23 Bo · Microcosmic Orbit (Luo Shu Nine-Palace Spiral)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 7 & 8',
    description: '19:00–21:00 Pericardium window paired with #23 Bo and Luo Shu Nine-Palace spiral.',
    clockBranchIndex: 8,
    matchTokens: ['phase_09', 'phase 09', 'phase-09', 'xu_pericardium'],
  },
  {
    id: 'phase-10-te',
    filename: 'Stage_B_Phase_10_Hai_Triple_Heater_Kun_Macrocosmic_Orbit_TE6.jpg',
    title: 'Phase 10 — Hai · Triple Heater · #02 Kun · Macrocosmic Orbit (10×12 Gears)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 8 & 11',
    description: '21:00–23:00 Triple Heater window paired with #02 Kun and 10×12 Jiazi gears.',
    clockBranchIndex: 9,
    matchTokens: ['phase_10', 'phase 10', 'phase-10', 'hai_triple_heater'],
  },
  {
    id: 'phase-11-gb',
    filename: 'Stage_B_Phase_11_Zi_Gallbladder_Fu_Daoist_Waterwheel.jpg',
    title: 'Phase 11 — Zi · Gallbladder · #24 Fu · Daoist Waterwheel (Q6 Hypercube & Lateral Chain)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 8 & 11',
    description: '23:00–01:00 Gallbladder midnight return of One Yang (#24 Fu) and Daoist Waterwheel.',
    clockBranchIndex: 10,
    matchTokens: ['phase_11', 'phase 11', 'phase-11', 'zi_gallbladder'],
  },
  {
    id: 'phase-12-lv',
    filename: 'Stage_B_Phase_12_Chou_Liver_Lin_Full_Synthesis.jpg',
    title: 'Phase 12 — Chou · Liver · #19 Lin · Full Synthesis (Ouroboros Toroidal Synthesis)',
    category: 'celestial-12-phase',
    chapterRef: 'Chapters 8 & 12',
    description: '01:00–03:00 Liver restoration window paired with #19 Lin and Ouroboros Toroidal Synthesis.',
    clockBranchIndex: 11,
    matchTokens: ['phase_12', 'phase 12', 'phase-12', 'chou_liver'],
  },

  // 4. Chapter 9 & 10 Empirical Overlays (3)
  {
    id: 'overlay-1-neuroanatomy',
    filename: 'Section_9_4_Overlay_1_Neuroanatomical_Layer_T1_T2.jpg',
    title: 'Overlay 1 — Neuroanatomical Layer (WHO Registry T1/T2)',
    category: 'empirical-overlay',
    chapterRef: 'Chapter 10',
    description: 'Maps Layer 2 empirical peripheral nerve trunks and spinal segments across the 14 WHO nodes.',
    matchTokens: ['overlay_1', 'overlay 1', 'overlay-1', 'neuroanatomical_layer'],
  },
  {
    id: 'overlay-2-myofascial',
    filename: 'Section_9_4_Overlay_2_Myofascial_Tensegrity_Meridian_Chains.jpg',
    title: 'Overlay 2 — Myofascial Tensegrity & Meridian Chains',
    category: 'empirical-overlay',
    chapterRef: 'Chapter 9.2',
    description: 'Overlays Anatomy Trains myofascial chains (SBL, SFL, LL, DFL, Arm & Spiral Lines) onto primary meridians.',
    matchTokens: ['overlay_2', 'overlay 2', 'overlay-2', 'myofascial_tensegrity'],
  },
  {
    id: 'overlay-3-dosing-safety',
    filename: 'Section_9_4_Overlay_3_Neuromodulation_Dosing_Safety_Interlocks.jpg',
    title: 'Overlay 3 — Neuromodulation Dosing & Safety Interlocks',
    category: 'empirical-overlay',
    chapterRef: 'Chapter 10',
    description: 'Details ST-36 0.5 mA vs. 3.0 mA pathway bifurcation, 2 Hz/100 Hz dosing, and clinical safety interlocks.',
    matchTokens: ['overlay_3', 'overlay 3', 'overlay-3', 'neuromodulation_dosing'],
  },

  // 5. Chapter 10 System Reference Plates (5/5 — Triad_64_Hexagram_Visual_Deck)
  {
    id: 'plate-10a-architecture',
    filename: 'Plate_10A_Two_Layer_Architecture.jpg',
    title: 'Plate 10A — Two-Layer Architecture & Epistemic Quarantine',
    category: 'system-reference',
    chapterRef: 'Chapter 10.5',
    description: 'Decouples Layer 1 Symbolic Canon (T3) from Layer 2 Empirical Neuroanatomy (T1/T2) with DNA-hexagram quarantine.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['plate_10a', 'plate 10a', 'plate-10a', 'two_layer_architecture'],
  },
  {
    id: 'plate-10b-shuo-gua',
    filename: 'Plate_10B_Shuo_Gua_LGBF_Coupling_Mandala.jpg',
    title: 'Plate 10B — Canonical Shuo Gua & Ling Gui Ba Fa Coupling Mandala',
    category: 'system-reference',
    chapterRef: 'Chapter 10.5',
    description: 'Later Heaven Luo Shu octagon with Zhen/Xun Wood alignment, 8 WHO Confluent Points, and 4 Fu-Qi chords.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['plate_10b', 'plate 10b', 'plate-10b', 'shuo_gua_lgbf'],
  },
  {
    id: 'plate-10c-q6-hypercube',
    filename: 'Plate_10C_Q6_Hypercube_12_Meridian_Vectors.jpg',
    title: 'Plate 10C — 6D Hypercube (Q6) Topology & 12-Meridian Distal Vectors',
    category: 'system-reference',
    chapterRef: 'Chapter 10.5',
    description: '7 Hamming-weight shells (1-6-15-20-15-6-1), #42 Yi → #32 Heng geodesic path, and L1–L6 distal transport vectors.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['plate_10c', 'plate 10c', 'plate-10c', 'q6_hypercube'],
  },
  {
    id: 'plate-10d-neuro-fascia',
    filename: 'Plate_10D_Neuroanatomy_Fascia_Dosing_Interlocks.jpg',
    title: 'Plate 10D — Neuroanatomy, Myofascial Planes & Dosing Safety Interlocks',
    category: 'system-reference',
    chapterRef: 'Chapter 10.5',
    description: 'Anterior/posterior wireframes (C6–T1, L4–S2, SBL/SFL/LL/DFL), ST-36 bifurcation, 0.1 Hz HRV wave, and interlocks.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['plate_10d', 'plate 10d', 'plate-10d', 'neuroanatomy_fascia_dosing'],
  },
  {
    id: 'plate-10e-dual-t1',
    filename: 'Plate_10E_Dual_T1_Site_Cards_PC6_ST36.jpg',
    title: 'Plate 10E — Dual-T1 Neuroanatomical Site Cards (PC6 & ST36)',
    category: 'system-reference',
    chapterRef: 'Chapter 10.5',
    description: 'Split surface/deep neural anatomy, landmarks, mechanisms, and hexagram reverse-index for PC-6 and ST-36.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['plate_10e', 'plate 10e', 'plate-10e', 'dual_t1_site_cards'],
  },

  // 6. Verified 6-Slot Hexagram Protocol Master Cards (20/64 — Triad_64_Hexagram_Visual_Deck)
  ...VERIFIED_HEX_CARDS.map<VisualPlateSpec>((c) => {
    const padded = String(c.num).padStart(2, '0');
    return {
      id: `hex-${padded}`,
      filename: c.file,
      title: `Hexagram #${padded} — ${c.name} Master Card`,
      category: 'hexagram-card',
      chapterRef: 'Chapter 10.5',
      description:
        'Verified 6-slot deterministic protocol card: Master Confluent, Host Confluent, Wu Shu Command Point, Cuo Gua, Active 6-Line Vector, and Safety Anchor.',
      driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
      hexNumber: c.num,
      matchTokens: [`hex_${padded}`, `hex ${padded}`, `hex-${padded}`, `#${padded}`],
    };
  }),

  // 7. Appendix A — Digital Telemetry & Software Instrumentation (4)
  {
    id: 'hex-sw-01-cockpit',
    filename: 'HEX_SW_01_6_Ring_Circular_Cockpit_Star_Hexagram_Topology.jpg',
    title: 'HEX-SW-01 — 6-Ring Circular Cockpit & Star Hexagram Topology',
    category: 'appendix-telemetry',
    chapterRef: 'Appendix A',
    description:
      'Digital telemetry schematic documenting the 6-ring circular cockpit interface and star hexagram topology (session software synthesis, quarantined from lineage canon).',
    matchTokens: ['hex_sw_01', 'hex-sw-01', 'hex sw 01', '6_ring_circular_cockpit', 'star_hexagram_topology'],
  },
  {
    id: 'hex-sw-02-circuit-breaker',
    filename: 'HEX_SW_02_Hexagram_64_to_Circuit_Breaker_Mapping.jpg',
    title: 'HEX-SW-02 — Hexagram #64 to Circuit Breaker Mapping',
    category: 'appendix-telemetry',
    chapterRef: 'Appendix A',
    description:
      'Software switchboard abstraction mapping Hexagram #64 six-channel states to digital circuit-breaker telemetry states (quarantined in Appendix A).',
    matchTokens: ['hex_sw_02', 'hex-sw-02', 'hex sw 02', 'circuit_breaker_mapping', 'hexagram_64_to_circuit'],
  },
  {
    id: 'hex-sw-03-breath-bus',
    filename: 'HEX_SW_03_Pneumatic_Breath_Bus_and_Phase_Interlocks.jpg',
    title: 'HEX-SW-03 — Pneumatic Breath Bus & Phase Interlocks',
    category: 'appendix-telemetry',
    chapterRef: 'Appendix A',
    description:
      'Companion telemetry architecture for the pneumatic breath bus state machine and real-time phase interlocks.',
    matchTokens: ['hex_sw_03', 'hex-sw-03', 'hex sw 03', 'pneumatic_breath_bus', 'phase_interlocks'],
  },
  {
    id: 'hex-sw-04-breath-dsp',
    filename: 'HEX_SW_04_Real_Time_Breath_DSP_and_Fault_Auditor_Pipeline.jpg',
    title: 'HEX-SW-04 — Real-Time Breath DSP & Fault Auditor Pipeline',
    category: 'appendix-telemetry',
    chapterRef: 'Appendix A',
    description:
      'Browser-based Web Audio breath DSP signal-processing pipeline and real-time fault auditor instrumentation.',
    matchTokens: ['hex_sw_04', 'hex-sw-04', 'hex sw 04', 'breath_dsp', 'fault_auditor_pipeline'],
  },
];

/**
 * Extended hexagram card specs (remaining 44 King Wen hexagrams + 8x8 Master Index)
 * automatically matched and imported if present in Google Drive (e.g. Triad_64_Hexagram_Visual_Deck),
 * without inflating the 52 canonical Blueprint reference count when absent.
 */
export const EXTENDED_HEXAGRAM_PLATES: VisualPlateSpec[] = [
  {
    id: 'master-index-8x8',
    filename: 'Triad_8x8_Master_Index_Chart.jpg',
    title: '8×8 Master Index Chart (All 64 Hexagrams)',
    category: 'extended-hex-card',
    chapterRef: 'Chapter 10.5',
    description:
      'Complete 8×8 hexagram-to-meridian master index grid from the Triad_64_Hexagram_Visual_Deck.',
    driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
    matchTokens: ['8x8_master_index', 'master_index', '8x8 master index', '64_hexagram_index'],
  },
  ...HEXAGRAMS_64.filter((h) => !VERIFIED_HEX_NUMBERS.has(h.number)).map<VisualPlateSpec>((h) => {
    const padded = String(h.number).padStart(2, '0');
    const slug = h.name.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_|_$/g, '');
    return {
      id: `hex-${padded}`,
      filename: `Hex_${padded}_${slug}_Card.jpg`,
      title: `Hexagram #${padded} — ${h.name} (${h.english}) Card`,
      category: 'extended-hex-card',
      chapterRef: 'Chapter 10.5',
      description: `6-slot protocol card for Hexagram #${padded} ${h.name} (${h.lgbfUpper} + ${h.lgbfLower} · Wu Shu ${h.wuShu}).`,
      driveFolderHint: TRIAD_DRIVE_FOLDER_NAME,
      hexNumber: h.number,
      matchTokens: [`hex_${padded}`, `hex ${padded}`, `hex-${padded}`],
    };
  }),
];

export const ALL_KNOWN_PLATES: VisualPlateSpec[] = [
  ...TRIAD_VISUAL_PLATES,
  ...EXTENDED_HEXAGRAM_PLATES,
];

export const PLATE_BY_ID: Record<string, VisualPlateSpec> = Object.fromEntries(
  ALL_KNOWN_PLATES.map((p) => [p.id, p])
);

export function getPlateForHexagram(hexNumber: number): VisualPlateSpec | undefined {
  return ALL_KNOWN_PLATES.find((p) => p.hexNumber === hexNumber);
}

export function getPlateForClockBranch(branchIndex: number): VisualPlateSpec | undefined {
  return TRIAD_VISUAL_PLATES.find((p) => p.clockBranchIndex === branchIndex);
}

function normalizePlateName(str: string): string {
  return str
    .toLowerCase()
    .replace(/\.(jpg|jpeg|png|webp|gif|svg)$/i, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function tokenMatchesBoundary(haystack: string, token: string): boolean {
  const normToken = token.toLowerCase().trim();
  if (!normToken) return false;
  const pattern = new RegExp(`(^|[^a-z0-9])${escapeRegExp(normToken)}($|[^a-z0-9])`, 'i');
  return pattern.test(haystack);
}

function findMatchingSpecInList(
  name: string,
  specs: VisualPlateSpec[]
): VisualPlateSpec | undefined {
  const lower = name.toLowerCase();
  const norm = normalizePlateName(name);

  const exact = specs.find((p) => p.filename.toLowerCase() === lower);
  if (exact) return exact;

  const byNorm = specs.find((p) => normalizePlateName(p.filename) === norm);
  if (byNorm) return byNorm;

  const sortedBySpecificity = [...specs].sort((a, b) => b.filename.length - a.filename.length);

  for (const plate of sortedBySpecificity) {
    for (const tok of plate.matchTokens) {
      if (
        tokenMatchesBoundary(lower, tok) ||
        tokenMatchesBoundary(norm, tok.replace(/[\s-]+/g, '_'))
      ) {
        return plate;
      }
    }

    if (plate.hexNumber !== undefined && !/hex[_ -]?sw/i.test(lower)) {
      const n = plate.hexNumber;
      const padded = String(n).padStart(2, '0');
      if (
        tokenMatchesBoundary(norm, `hex_${n}`) ||
        tokenMatchesBoundary(norm, `hex_${padded}`) ||
        tokenMatchesBoundary(norm, `hexagram_${n}`) ||
        tokenMatchesBoundary(norm, `hexagram_${padded}`)
      ) {
        return plate;
      }
    }

    if (plate.clockBranchIndex !== undefined) {
      const phaseNum = plate.clockBranchIndex + 1;
      const padded = String(phaseNum).padStart(2, '0');
      if (
        tokenMatchesBoundary(norm, `phase_${phaseNum}`) ||
        tokenMatchesBoundary(norm, `phase_${padded}`)
      ) {
        return plate;
      }
    }
  }

  return undefined;
}

export function matchFilenameToPlate(name: string): VisualPlateSpec | undefined {
  return (
    findMatchingSpecInList(name, TRIAD_VISUAL_PLATES) ??
    findMatchingSpecInList(name, ALL_KNOWN_PLATES)
  );
}
