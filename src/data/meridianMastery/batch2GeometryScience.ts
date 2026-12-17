import { ElementId, MeridianCode } from '../../types/meridian';

/* ============================================================================
 * 1. THREE-BAND MERIDIANS, ARM HEXAGRAM, EMBRYOLOGY & CURIOUS ORGANS
 * ========================================================================== */

export interface SaitoPointNode {
  code: string;
  meridian: MeridianCode;
  band: 1 | 2 | 3; // 1 = Posterior/Deepest, 2 = Middle, 3 = Anterior/Superficial
  classicalX: number;
  classicalY: number;
  saitoX: number;
  saitoY: number;
  note: string;
}

export const SAITO_KIDNEY_ANKLE_POINTS: SaitoPointNode[] = [
  {
    code: 'KI 3',
    meridian: 'KI',
    band: 2,
    classicalX: 250,
    classicalY: 132,
    saitoX: 250,
    saitoY: 132,
    note: 'Source point between medial malleolus and Achilles tendon — anchors the central density band.',
  },
  {
    code: 'KI 4',
    meridian: 'KI',
    band: 1,
    classicalX: 304,
    classicalY: 176,
    saitoX: 304,
    saitoY: 176,
    note: 'Luo-Connecting point stepping posteriorly toward the heel — classical line jags backward to reach Band 1.',
  },
  {
    code: 'KI 5',
    meridian: 'KI',
    band: 2,
    classicalX: 252,
    classicalY: 224,
    saitoX: 252,
    saitoY: 224,
    note: 'Xi-Cleft point below KI 3 — classical line jags back inward toward the central meridian stream.',
  },
  {
    code: 'KI 6',
    meridian: 'KI',
    band: 3,
    classicalX: 196,
    classicalY: 184,
    saitoX: 196,
    saitoY: 184,
    note: 'Directly below the medial malleolus — classical line loops anteriorly to catch Band 3, creating the famous ankle jag.',
  },
];

export interface ArmHexStrip {
  id: 'upper' | 'middle' | 'lower';
  label: string;
  burnerEcho: string;
  yinCode: MeridianCode;
  yinName: string;
  yangCode: MeridianCode;
  yangName: string;
  organPairId: string;
  element: ElementId;
  color: string;
  positionDescription: string;
  clinicalInsight: string;
  samplePoint: string;
}

export const ARM_HEXAGRAM_STRIPS: ArmHexStrip[] = [
  {
    id: 'upper',
    label: 'Top Strip (Radial / Thumb Axis)',
    burnerEcho: 'Upper Burner Reflection',
    yinCode: 'LU',
    yinName: 'Lung',
    yangCode: 'LI',
    yangName: 'Large Intestine',
    organPairId: 'lu-li',
    element: 'metal',
    color: '#64748B',
    positionDescription: 'Runs along the thumb / radial edge of the arm — Lung on the Yin inner strip, Large Intestine on the Yang outer strip.',
    clinicalInsight: 'Forms the upper axis of the 6-point arm hexagram: taking in pure inspiration (LU) and releasing what no longer serves (LI).',
    samplePoint: 'LU 7',
  },
  {
    id: 'middle',
    label: 'Middle Strip (Central Axis)',
    burnerEcho: 'Middle Burner Reflection',
    yinCode: 'PC',
    yinName: 'Pericardium',
    yangCode: 'TH',
    yangName: 'Triple Heater',
    organPairId: 'pc-th',
    element: 'fire',
    color: '#D97706',
    positionDescription: 'Runs cleanly down the center line of the arm — Pericardium protecting the Heart inside, Triple Heater regulating planes outside.',
    clinicalInsight: 'Directly echoes the Triple Heater’s 3-fold fractal organization across upper, middle, and lower planes of the torso and limbs.',
    samplePoint: 'PC 6',
  },
  {
    id: 'lower',
    label: 'Bottom Strip (Ulnar / Little Finger Axis)',
    burnerEcho: 'Lower Burner Reflection',
    yinCode: 'HT',
    yinName: 'Heart',
    yangCode: 'SI',
    yangName: 'Small Intestine',
    organPairId: 'ht-si',
    element: 'fire',
    color: '#DC2626',
    positionDescription: 'Runs along the little-finger / ulnar edge — Heart on the inner Yin line, Small Intestine on the outer Yang line.',
    clinicalInsight: 'Completes the 6-point Star of David / Hexagram cross-section of the limb, showing planes of energy extending through and beyond skin.',
    samplePoint: 'HT 7',
  },
];

export interface EmbryoStage {
  cells: string;
  title: string;
  geometry: string;
  meridianLink: string;
  detail: string;
}

export const EMBRYOLOGY_STAGES: EmbryoStage[] = [
  {
    cells: '1 Cell',
    title: 'Single Sphere (Zygote)',
    geometry: 'Undivided Point / Sphere',
    meridianLink: 'Origin of Yuan Qi & Jing',
    detail: 'Before polarity splits, the single cell holds the complete holographic blueprint of the organism.',
  },
  {
    cells: '2 Cells',
    title: 'First Axis & Midline Split',
    geometry: 'Central Polar Axis',
    meridianLink: 'Chong Mai & REN / DU Core',
    detail: 'When the first cell divides, a central vertical electrical channel forms—corresponding to the Extraordinary core (Chong Mai, REN front, DU back).',
  },
  {
    cells: '4 Cells',
    title: 'Tetrahedral Plane Division',
    geometry: 'Tetrahedron (Left/Right · Front/Back)',
    meridianLink: '8 Extraordinary Matrix',
    detail: 'Left/right, front/back, and above/below bioelectrical axes establish the fascial and energetic matrix prior to organs.',
  },
  {
    cells: '8 Cells',
    title: 'Star Tetrahedron (Merkaba)',
    geometry: 'Interlocking Dual Tetrahedra',
    meridianLink: 'Classical 14-Meridian Blueprint',
    detail: 'Eight cells nest into a Star Tetrahedron—an interlocking 3D geometric lattice from which the 12 Main Meridians branch and Katsupaku’s 1341 chart borrows REN and DU.',
  },
];

export interface StagnationStep {
  step: number;
  label: string;
  mechanism: string;
  somaticNote: string;
}

export const STAGNATION_CASCADE: StagnationStep[] = [
  {
    step: 1,
    label: 'Unprocessed Emotion',
    mechanism: 'Meridians carry emotional currency like story-rich cards; shock, grief, or anger registers instantaneously in the field.',
    somaticNote: 'Example: Stomach digestion processes both food and difficult concepts or grief.',
  },
  {
    step: 2,
    label: 'Microscopic Breath-Holding',
    mechanism: 'The body instinctively arrests or shallows the breath to brace against emotional intensity.',
    somaticNote: 'Even imperceptible diaphragm bracing alters internal pressure and rhythm.',
  },
  {
    step: 3,
    label: 'Soft-Tissue Contraction',
    mechanism: 'Muscles and fascial planes tighten around the held breath—“the body is a physiological expression of a psychological state of mind.”',
    somaticNote: 'Chronic bracing shapes posture and creates palpable Excess (Jitsu) or Deficiency (Kyo) zones.',
  },
  {
    step: 4,
    label: 'Reduced Blood & Qi Flow',
    mechanism: 'Sustained myofascial compression restricts micro-circulation and dampens meridian conductivity.',
    somaticNote: 'Tissues receive less warmth, nourishment, and bioelectrical signaling.',
  },
  {
    step: 5,
    label: 'Stasis & Toxin Accumulation',
    mechanism: 'Stagnant Blood allows metabolic waste and lactic acid to pool inside contracted tissue planes.',
    somaticNote: 'Internal heat builds beneath the surface like magma inside a volcano.',
  },
  {
    step: 6,
    label: 'Pain, Eruption & Organ Strain',
    mechanism: 'Physical pain emerges, organ function weakens, or pathology vents outward along meridian pathways (e.g., boils or cysts erupting on skin from deep interior excess heat).',
    somaticNote: 'Volcano Metaphor: Surface skin symptoms trace back to deep internal imbalance.',
  },
];

export interface MeridianClassSummary {
  id: 'main' | 'extraordinary' | 'collateral';
  count: string;
  name: string;
  role: string;
  clinicalDetail: string;
}

export const MERIDIAN_HIERARCHY: MeridianClassSummary[] = [
  {
    id: 'main',
    count: '12',
    name: 'Main (Primary) Meridians',
    role: 'Primary rivers circulating Qi & Blood between Zang-Fu organs and limbs.',
    clinicalDetail: 'Six Yin-Yang pairs following fascial planes. Katsupaku’s 1341 classic added REN and DU to form the standard 14-meridian clinical chart.',
  },
  {
    id: 'extraordinary',
    count: '8',
    name: 'Extraordinary Meridians',
    role: 'Deep embryological reservoirs formed first in utero.',
    clinicalDetail: 'Absorb overflow or replenish depletion during deep trauma or shock. REN (front) and DU (back) are the two Extraordinary channels with independent acupoints.',
  },
  {
    id: 'collateral',
    count: '16',
    name: 'Collateral (Luo) Meridians',
    role: 'Fine branching net (JingLuo — “threads that connect like a net”).',
    clinicalDetail: 'Weave interior organs, exterior skin, bones, tendons, and paired Yin-Yang channels into one continuous frequency web.',
  },
];

export interface CuriousOrganItem {
  id: string;
  name: string;
  classicalTitle: string;
  nature: string;
  governedBy: string;
  clinicalSigns: string;
  treatmentApproach: string;
}

export const SIX_CURIOUS_ORGANS: CuriousOrganItem[] = [
  {
    id: 'brain',
    name: 'Brain',
    classicalTitle: 'Sea of Marrow',
    nature: 'Hollow Yang shape, yet stores pure Yin Essence without dispersing.',
    governedBy: 'Kidney Jing & Heart Shen',
    clinicalSigns: 'Insufficiency manifests as tremors, tinnitus, dizziness, poor memory, or dulled eye/ear sensitivity.',
    treatmentApproach: 'Treated primarily by nourishing the Kidneys and replenishing Essence/Marrow.',
  },
  {
    id: 'marrow',
    name: 'Marrow',
    classicalTitle: 'Matrix of Bone & Spine',
    nature: 'Encompasses bone marrow, spinal cord, and brain substance.',
    governedBy: 'Kidney Essence (Jing)',
    clinicalSigns: 'Weakness in legs, brittle frame, fatigue, or mental sluggishness when depleted.',
    treatmentApproach: 'Support Kidney Yin/Yang and post-natal nourishment via Spleen and Stomach.',
  },
  {
    id: 'bone',
    name: 'Bone',
    classicalTitle: 'Structural Framework',
    nature: 'Inseparable triad with Kidney and Marrow; houses structural vitality.',
    governedBy: 'Kidney',
    clinicalSigns: 'Slow healing fractures, weak knees/low back, loose teeth, or premature brittleness.',
    treatmentApproach: 'Tonify Kidney and open marrow-nourishing points such as GB 39 / KI 3.',
  },
  {
    id: 'blood-vessels',
    name: 'Blood Vessels',
    classicalTitle: 'Yang Organ of Blood',
    nature: 'Hollow conduits carrying predominantly Blood, whereas meridians carry predominantly Qi.',
    governedBy: 'Heart, Liver & Spleen',
    clinicalSigns: 'Varicosities, bruising, cold extremities, or circulatory stagnation.',
    treatmentApproach: 'Harmonized clinically through Liver (smooth flow), Spleen (holding Blood), and Heart (propulsion).',
  },
  {
    id: 'uterus',
    name: 'Uterus',
    classicalTitle: 'Palace of Child & Menstruation',
    nature: 'Hollow cavity that cyclically stores pure Yin Blood and discharges only in rhythm.',
    governedBy: 'Liver, Spleen, Kidney & Jing',
    clinicalSigns: 'Irregular cycles, cramping, fertility challenges, or pelvic cold/stasis.',
    treatmentApproach: 'Regulate REN & Chong Mai alongside Liver Blood, Spleen Qi, and Kidney Jing (mirrors Lower Calf / SP 6).',
  },
  {
    id: 'gall-bladder',
    name: 'Gall Bladder',
    classicalTitle: 'Dual Yang & Curious Organ',
    nature: 'Uniquely classified as BOTH a standard Yang organ AND a Curious organ because it stores pure, refined Bile rather than waste.',
    governedBy: 'Paired with Liver (Wood)',
    clinicalSigns: 'Indecisiveness, timidity, bitter taste, rib-side tightness, or tendon stiffness.',
    treatmentApproach: 'Clear Liver/GB stagnation and restore courageous judgment.',
  },
];

/* ============================================================================
 * 2. DOUBLE-HELIX PULSE & TCM DIFFERENTIAL INTAKE LAB
 * ========================================================================== */

export interface PulseCompartment {
  id: string;
  wrist: 'left' | 'right';
  position: 'upper' | 'middle' | 'lower';
  burnerLabel: string;
  organName: string;
  pairedYang: string;
  element: ElementId;
  helixOrder: number; // 1..6 along the serpentine spine path
  spineX: number;
  spineY: number;
  color: string;
  organPairId: string;
  depthNotes: {
    superficial: string;
    middle: string;
    deep: string;
  };
  lifecycleLink: string;
}

export const KIIKO_PULSE_COMPARTMENTS: PulseCompartment[] = [
  {
    id: 'left-upper',
    wrist: 'left',
    position: 'upper',
    burnerLabel: 'Upper Burner (Cun)',
    organName: 'Heart',
    pairedYang: 'Small Intestine',
    element: 'fire',
    helixOrder: 1,
    spineX: 162,
    spineY: 78,
    color: '#DC2626',
    organPairId: 'ht-si',
    depthNotes: {
      superficial: 'Assesses Small Intestine clarity and upper-body surface heat or agitation.',
      middle: 'Reflects rhythmic Blood propulsion and emotional Shen steadiness.',
      deep: 'Reveals foundational Heart Yin/Blood reserve and sovereign calm.',
    },
    lifecycleLink: 'Upper-left origin of the spiral weave — crosses diagonally down to the Liver on the middle right.',
  },
  {
    id: 'left-middle',
    wrist: 'left',
    position: 'middle',
    burnerLabel: 'Middle Burner (Guan)',
    organName: 'Liver',
    pairedYang: 'Gall Bladder',
    element: 'wood',
    helixOrder: 2,
    spineX: 258,
    spineY: 164,
    color: '#15803D',
    organPairId: 'lv-gb',
    depthNotes: {
      superficial: 'Reads Gall Bladder tension, rib-side constraint, and decisive flow.',
      middle: 'Evaluates smooth coursing of Qi; wiry tightness indicates Liver Excess.',
      deep: 'Measures deep Liver Blood storage nourishing sinews, nails, and eyes.',
    },
    lifecycleLink: 'Anatomically middle-right torso crossing back to Left-Middle pulse — feeds diagonally down to Kidney Yin.',
  },
  {
    id: 'left-lower',
    wrist: 'left',
    position: 'lower',
    burnerLabel: 'Lower Burner (Chi)',
    organName: 'Kidney Yin',
    pairedYang: 'Urinary Bladder',
    element: 'water',
    helixOrder: 3,
    spineX: 162,
    spineY: 254,
    color: '#1D4ED8',
    organPairId: 'ki-bl',
    depthNotes: {
      superficial: 'Monitors Bladder fluid transformation and lower-back surface tension.',
      middle: 'Indicates water-fluid lubrication and cooling constitutional stability.',
      deep: 'Deepest root of Pre-Natal Jing, structural fluids, and restorative quiet.',
    },
    lifecycleLink: 'Anchors the lower-left pole of the Caduceus, crossing horizontally at the base to ignite Kidney Yang.',
  },
  {
    id: 'right-lower',
    wrist: 'right',
    position: 'lower',
    burnerLabel: 'Lower Burner (Chi)',
    organName: 'Kidney Yang',
    pairedYang: 'Triple Heater / Ming Men',
    element: 'water',
    helixOrder: 4,
    spineX: 258,
    spineY: 254,
    color: '#0369A1',
    organPairId: 'ki-bl',
    depthNotes: {
      superficial: 'Tracks Triple Heater metabolic warmth across lower cavities.',
      middle: 'Reflects digestive fire supporting Spleen transformation.',
      deep: 'Gate of Vitality (Ming Men) — motive spark that warms the entire double helix upward.',
    },
    lifecycleLink: 'Ascends diagonally from lower right to the Spleen/Stomach center on the middle left.',
  },
  {
    id: 'right-middle',
    wrist: 'right',
    position: 'middle',
    burnerLabel: 'Middle Burner (Guan)',
    organName: 'Spleen',
    pairedYang: 'Stomach',
    element: 'earth',
    helixOrder: 5,
    spineX: 162,
    spineY: 164,
    color: '#B45309',
    organPairId: 'sp-st',
    depthNotes: {
      superficial: 'Checks Stomach descending action, appetite, and epigastric comfort.',
      middle: 'Evaluates transformation & transportation of nourishment and dampness.',
      deep: 'Deep Earth root holding Blood in vessels and stabilizing muscle tone.',
    },
    lifecycleLink: 'Middle-left digestive hub receiving Kidney Yang warmth and ascending diagonally to the Lung on upper right.',
  },
  {
    id: 'right-upper',
    wrist: 'right',
    position: 'upper',
    burnerLabel: 'Upper Burner (Cun)',
    organName: 'Lung',
    pairedYang: 'Large Intestine',
    element: 'metal',
    helixOrder: 6,
    spineX: 258,
    spineY: 78,
    color: '#475569',
    organPairId: 'lu-li',
    depthNotes: {
      superficial: 'Guards Wei (Defensive) Qi at skin/pores and Large Intestine release.',
      middle: 'Monitors respiratory rhythm, voice strength, and breath openness.',
      deep: 'Deep Metal intake descending clean Qi back down to nourish Heart & Kidneys.',
    },
    lifecycleLink: 'Completes the serpentine double-helix figure-8 across the spine, linking Chinese pulses directly to the Chakra/Caduceus axis.',
  },
];

export interface TcmComputerFile {
  id: string;
  order: string;
  name: string;
  role: 'Observation File' | 'Diagnose & Treat Bridge';
  summary: string;
  example: string;
}

export const TCM_COMPUTER_FILES: TcmComputerFile[] = [
  {
    id: 'yinyang',
    order: '01',
    name: 'Yin / Yang Theory',
    role: 'Observation File',
    summary: 'Relational compass assessing heat/cold, activity/rest, exterior/interior, and dynamic polarity.',
    example: 'Distinguishes whether symptoms flare at night (Yin) or with daytime exertion (Yang).',
  },
  {
    id: 'eight-patterns',
    order: '02',
    name: 'Eight Principal Patterns',
    role: 'Observation File',
    summary: 'Maps Interior/Exterior, Hot/Cold, Excess/Deficiency, and Yin/Yang to locate depth and intensity.',
    example: 'Determines whether to tonify weakness or sedate excess before picking points.',
  },
  {
    id: 'five-elements',
    order: '03',
    name: 'Five Element Theory',
    role: 'Observation File',
    summary: 'Pattern-recognition map (Sheng / Ke cycles) linking seasons, colors, odors, voices, and organ pairs.',
    example: 'Explains why Liver Excess (Wood) over-controls and weakens Spleen (Earth).',
  },
  {
    id: 'six-influences',
    order: '04',
    name: 'Six Pernicious Influences',
    role: 'Observation File',
    summary: 'Climatic patterns (Wind, Cold, Heat, Damp, Dryness, Summerheat) observed externally and internally.',
    example: 'Damp heaviness or migrating Wind joint pain guides environmental and herbal choices.',
  },
  {
    id: 'four-exams',
    order: '05',
    name: 'Four Examinations',
    role: 'Observation File',
    summary: 'Looking (complexion/tongue), Listening/Smelling, Asking (history), and Touching (pulses/abdomen).',
    example: 'Six patients with a Western “stomach ulcer” yield six distinct Eastern root patterns.',
  },
  {
    id: 'meridians-bridge',
    order: '06',
    name: 'Meridians (The Unique Bridge)',
    role: 'Diagnose & Treat Bridge',
    summary: 'Unlike the five observational “files,” Meridians follow fascial planes and BOTH diagnose (via palpation of tension/Excess or weakness/Deficiency) AND directly treat.',
    example: 'Bridge between matter (body) and non-matter (mind) via acupressure, palpation, stretches, or needles.',
  },
];

export interface MatterStateLens {
  id: 'ice' | 'water' | 'vapor';
  stateLabel: string;
  domain: string;
  focus: string;
  description: string;
}

export const STATES_OF_MATTER_LENS: MatterStateLens[] = [
  {
    id: 'ice',
    stateLabel: 'Ice (Dense Physical Form)',
    domain: 'Western Biomedical Focus',
    focus: 'Biochemical assays, CT/MRI, surgery & targeted drugs',
    description: 'Addresses materialized physical symptoms and structural pathology once pattern shifts have crystallized into tissue.',
  },
  {
    id: 'water',
    stateLabel: 'Water (Dynamic Energetic Flow)',
    domain: 'Eastern Meridian Focus',
    focus: 'Bioelectrical fields, fascial homeostasis, pulses & diet',
    description: 'Reads and adjusts the fluid energetic blueprint governing organs and channels before—or alongside—structural illness.',
  },
  {
    id: 'vapor',
    stateLabel: 'Vapor / Condensation (Thought & Field)',
    domain: 'Consciousness & Creative Origin',
    focus: 'Intention, emotional currency & pattern awareness',
    description: 'Subtle mental and emotional patterns that condense downward into breath, posture, energy, and eventually physical tissue.',
  },
];

export interface HiatalHerniaPatient {
  id: 'patient-a' | 'patient-b';
  label: string;
  westernDiagnosis: string;
  easternPattern: string;
  patternType: 'Deficiency (Kyo)' | 'Excess (Jitsu)';
  treatmentPrinciple: string;
  findings: {
    domain: string;
    observation: string;
  }[];
  clinicalTakeaway: string;
}

export const HIATAL_HERNIA_CASES: HiatalHerniaPatient[] = [
  {
    id: 'patient-a',
    label: 'Patient A · Spleen & Kidney Deficiency',
    westernDiagnosis: 'Hiatal Hernia',
    easternPattern: 'Spleen Qi & Kidney Yang Deficiency',
    patternType: 'Deficiency (Kyo)',
    treatmentPrinciple: 'Tonify Spleen & Warm Kidneys',
    findings: [
      { domain: 'Build & Complexion', observation: 'Frail frame with pale, washed-out facial tone' },
      { domain: 'Perspiration & Energy', observation: 'Sweats easily with minimal exertion; low stamina' },
      { domain: 'Digestion', observation: 'Weak digestive transformation, bloating, sluggishness after meals' },
      { domain: 'Pulse & Palpation', observation: 'Weak, thin, deep pulse; soft, under-toned Spleen/Kidney channels' },
    ],
    clinicalTakeaway: 'Because structural holding power (Spleen Qi) and foundational warmth (Kidney Yang) are depleted, sedating would worsen the hernia. Gentle warming and tonification rebuilds lift.',
  },
  {
    id: 'patient-b',
    label: 'Patient B · Liver Excess Invading Spleen',
    westernDiagnosis: 'Hiatal Hernia',
    easternPattern: 'Wood Over-Controlling Earth (Liver Excess)',
    patternType: 'Excess (Jitsu)',
    treatmentPrinciple: 'Sedate Liver in order to Tonify Spleen',
    findings: [
      { domain: 'Face & Eyes', observation: 'Very red complexion with red, bloodshot eyes' },
      { domain: 'Nails & Tissue', observation: 'Ridged nails; tight, rigid, immobile muscular body' },
      { domain: 'Disposition & Odor', observation: 'Angry, pressurized temperament; distinct rancid Wood odor' },
      { domain: 'Digestion', observation: 'Burning acid reflux driven by Liver Qi rebelliously attacking Stomach/Spleen' },
    ],
    clinicalTakeaway: 'Same Western diagnosis as Patient A, yet the exact opposite Eastern strategy: calm and vent excess Liver heat/tension first so the compressed Spleen can recover.',
  },
];

/* ============================================================================
 * 3. FRACTAL BODY LAB, SACRED GEOMETRY & SOMATIC PRACTICE
 * Sources:
 *  - Summary_Level_One_Audio.pdf
 *  - Fractal_and_Chaos_Theory.pdf
 *  - Fractals_and_your_Every_Day_2019.pdf
 *  - Jagged_lines_and_geometry.pdf
 * ========================================================================== */

export interface CalfTorsoZone {
  id: 'upper' | 'middle' | 'lower';
  label: string;
  calfArea: string;
  torsoMirror: string;
  pointAnchor?: string;
  pointCode?: string;
  meridian?: MeridianCode;
  somaticCue: string;
  clinicalInsight: string;
  color: string;
}

export const CALF_TORSO_ZONES: CalfTorsoZone[] = [
  {
    id: 'upper',
    label: 'Upper Third',
    calfArea: 'Upper Calf (Below Knee Crease)',
    torsoMirror: 'Upper Back, Shoulders & Between Shoulder Blades',
    somaticCue: 'Work gently INTO sensitive knots rather than pressing harshly ONTO them; breathe into the upper back as tension melts.',
    clinicalInsight: 'Applies the “Filter of Three” fractally across the lower leg—releasing upper-calf tenderness often softens tight rhomboids and thoracic tension.',
    color: '#0F766E',
  },
  {
    id: 'middle',
    label: 'Middle Third',
    calfArea: 'Middle Calf Belly',
    torsoMirror: 'Digestive Organs & Lower Ribcage (Middle Burner)',
    somaticCue: 'Sink slowly into tight bands along the middle calf while noticing diaphragm and solar-plexus relaxation.',
    clinicalInsight: 'Mirrors Stomach, Spleen, Liver, and Gall Bladder terrain—reflecting both food digestion and emotional processing.',
    color: '#B45309',
  },
  {
    id: 'lower',
    label: 'Lower Third',
    calfArea: 'Lower Calf (Around SP 6 above Medial Ankle)',
    torsoMirror: 'Lower Abdomen, Intestines & Uterus / Reproductive Area',
    pointAnchor: 'SP 6 (Three Yin Intersection)',
    pointCode: 'SP 6',
    meridian: 'SP',
    somaticCue: 'Use slow, respectful listening pressure around the lower inner calf (caution: SP 6 is contraindicated in pregnancy).',
    clinicalInsight: 'Demonstrates why SP 6—where Spleen, Liver, and Kidney Yin converge—profoundly influences pelvic, intestinal, and uterine health.',
    color: '#1D4ED8',
  },
];

export interface JointTandemLink {
  id: 'shoulder-hip' | 'elbow-knee' | 'wrist-ankle';
  title: string;
  pairing: string;
  somaticTerm: string;
  clinicalStory: string;
  geometricPrinciple: string;
}

export const JOINT_SPIDER_WEB_LINKS: JointTandemLink[] = [
  {
    id: 'shoulder-hip',
    title: 'Primary Tandem: Shoulder ↔ Hip',
    pairing: 'Glenohumeral Joint ↔ Hip Socket',
    somaticTerm: 'Hips are “Lower Shoulders” · Shoulders are “Upper Hips”',
    clinicalStory: 'Releasing deep tension along a matching geometric angle in the hip can immediately free a painful rotator cuff overhead reach without directly touching the shoulder.',
    geometricPrinciple: 'Joints act like water droplets on a spider’s web—shifting tension at one geometric node reverberates across the entire web.',
  },
  {
    id: 'elbow-knee',
    title: 'Mid-Limb Mirror: Elbow ↔ Knee',
    pairing: 'Hinge Joint ↔ Hinge Joint',
    somaticTerm: 'Middle Filter of the Limb Axis',
    clinicalStory: 'Tension held in the back of the knee or inner elbow tracks along continuous spiral myofascial lines.',
    geometricPrinciple: 'Self-similar hinge mechanics repeat at upper and lower scales across the human fractal.',
  },
  {
    id: 'wrist-ankle',
    title: 'Distal Mirror: Wrist ↔ Ankle',
    pairing: 'Carpal Ring ↔ Tarsal Ring (Source Points)',
    somaticTerm: 'Gateways of Yuan (Source) Qi',
    clinicalStory: 'Both rings host primary Yin/Yang Source acupoints (such as LU 9, HT 7, KI 3, LV 3) where meridian polarity turns.',
    geometricPrinciple: 'Distal joint rings mirror the neck and waist—allowing gentle distal work to unwind deep central strain.',
  },
];

export interface PlatonicSolidSpec {
  id: 'tetrahedron' | 'octahedron' | 'cube' | 'icosahedron' | 'dodecahedron';
  name: string;
  element: string;
  faces: number;
  faceShape: string;
  interiorAngle: string;
  totalDegrees: string;
  color: string;
  significance: string;
}

export const PLATONIC_SOLIDS: PlatonicSolidSpec[] = [
  {
    id: 'tetrahedron',
    name: 'Tetrahedron',
    element: 'Fire',
    faces: 4,
    faceShape: 'Equilateral Triangle',
    interiorAngle: '60°',
    totalDegrees: '720°',
    color: '#DC2626',
    significance: 'Sharpest, most foundational 3D form; two interlocking tetrahedra create the 8-cell embryological Star Tetrahedron.',
  },
  {
    id: 'octahedron',
    name: 'Octahedron',
    element: 'Air',
    faces: 8,
    faceShape: 'Equilateral Triangle',
    interiorAngle: '60°',
    totalDegrees: '1,440°',
    color: '#0284C7',
    significance: 'Dual of the Cube; embodies balance, breath, and symmetrical expansion across all three Cartesian axes.',
  },
  {
    id: 'cube',
    name: 'Hexahedron (Cube)',
    element: 'Earth',
    faces: 6,
    faceShape: 'Square',
    interiorAngle: '90°',
    totalDegrees: '2,160°',
    color: '#B45309',
    significance: 'Grounded stability and right-angle structure—anchoring physical manifestation and structural density.',
  },
  {
    id: 'icosahedron',
    name: 'Icosahedron',
    element: 'Water',
    faces: 20,
    faceShape: 'Equilateral Triangle',
    interiorAngle: '60°',
    totalDegrees: '3,600°',
    color: '#1D4ED8',
    significance: 'Fluid, near-spherical symmetry representing flow, adaptability, and cellular water geometry.',
  },
  {
    id: 'dodecahedron',
    name: 'Dodecahedron',
    element: 'Aether / Cosmos',
    faces: 12,
    faceShape: 'Regular Pentagon',
    interiorAngle: '108°',
    totalDegrees: '6,480°',
    color: '#0F766E',
    significance: 'Built from pentagons encoding the Golden Mean (Phi = 1.618)—the sacred geometry of the Pentacle and cosmic field.',
  },
];

export interface EverydayFractalDomain {
  id: 'breathing' | 'microsystems' | 'chaos-ecg' | 'relationships' | 'cancer';
  title: string;
  subtitle: string;
  corePattern: string;
  keyFacts: string[];
  quote?: string;
}

export const EVERYDAY_FRACTAL_DOMAINS: EverydayFractalDomain[] = [
  {
    id: 'breathing',
    title: 'Breathing Across Scales',
    subtitle: 'Human Lungs ↔ Leaf Stomata',
    corePattern: 'The branching architecture of human lungs matches the branching tree—maximizing surface access—and breathes in exact inverse rhythm with plant stomata.',
    keyFacts: [
      'Human breath cycles every few seconds; leaf stomata on leaf undersides cycle over 24 hours (open by day for CO₂/O₂ exchange, closed at night).',
      'David Wade’s Li (organic pattern recognition): veinlike patterns in nature, bamboo grain, rivers, lightning, and lungs follow identical branching efficiency.',
    ],
  },
  {
    id: 'microsystems',
    title: 'Fractal Anatomy & Microsystems',
    subtitle: 'Holographic Body Mapping',
    corePattern: 'Every biological microsystem contains a complete holographic map of the whole body—just as every shard of a hologram preserves the entire image.',
    keyFacts: [
      'Cortical Homunculus (Wilder Penfield): First Western biological fractal map; hippocampus also exhibits fractal structure.',
      'Foot Reflexology: Documented in Egypt’s Tomb of Ankmahor (~2330 BC).',
      'Auricular Acupuncture: 100+ ear points mapped as an upside-down fetus (recognized by WHO in 1990 as the best-documented microsystem).',
      'Iridology: Iris tissue blueprint traced back ~3,000 years across Egypt, China, India, and Tibet.',
    ],
  },
  {
    id: 'chaos-ecg',
    title: 'Chaos Theory & Fractal Heartbeats',
    subtitle: '1986 Royal Society Definition',
    corePattern: 'Chaos is “stochastic behavior occurring in a deterministic system”—lawless-looking behavior governed entirely by underlying mathematical law (Mandelbrot feedback loops).',
    keyFacts: [
      'Healthy human ECG heartbeats are richly fractal across scales; diseased hearts lose fractal complexity and become overly rigid/periodic.',
      'Branching fractals appear in brain/gut neurons, cardiac Purkinje cells, tumor vasculature, and even compact fractal cellphone antennas.',
      'Pi, Phi (1.618 — “the sacred cut” preventing circle closure so spirals expand), Fibonacci, Platonic Solids, and Fractals form one unified mathematical family.',
    ],
    quote: '“Lawless behavior governed entirely by law.” — Ian Stewart, Does God Play Dice?',
  },
  {
    id: 'relationships',
    title: 'Relational Fractals',
    subtitle: 'Recognizing Repeating Life Loops',
    corePattern: 'Subconscious relational cycles (such as repeated abandonment or conflict patterns) act like behavioral fractals repeating across different partners and decades.',
    keyFacts: [
      'Treating only the surface episode leaves the generating equation intact.',
      'Once the overlying fractal pattern becomes conscious, the feedback loop can shift at its source.',
    ],
  },
  {
    id: 'cancer',
    title: 'Ecological Fractals & The Warburg Lens',
    subtitle: 'Micro-Cellular Disconnect ↔ Macro Ecology',
    corePattern: 'Cells operating under the Warburg effect (<60% normal oxygen, rapid glucose consumption, severing communication with the host) mirror humanity’s ecological disconnect from Earth.',
    keyFacts: [
      'Health at every scale—cellular, somatic, and planetary—depends on reciprocal feedback with the surrounding field.',
    ],
    quote: '“Undivided wholeness in flowing movement.” — David Bohm',
  },
];

/* ============================================================================
 * 4. BIOELECTRICITY, ELECTROMAGNETIC SPECTRUM & CHAKRA SINGULARITIES
 * ========================================================================== */

export interface EmsBand {
  id: string;
  name: string;
  wavelengthLabel: string;
  frequencyScale: string;
  color: string;
  note: string;
  isVisible?: boolean;
}

export const EMS_BANDS: EmsBand[] = [
  {
    id: 'gamma',
    name: 'Gamma Rays',
    wavelengthLabel: '< 0.01 nm',
    frequencyScale: 'Highest frequency · Nuclear scale',
    color: '#6D28D9',
    note: 'Subatomic and cosmic nuclear transitions at extreme energy density.',
  },
  {
    id: 'xray',
    name: 'X-Rays',
    wavelengthLabel: '0.01 – 10 nm',
    frequencyScale: 'Atomic scale · Medical imaging',
    color: '#4F46E5',
    note: 'Penetrates soft tissue to reveal skeletal structure (Western diagnostic ice-level lens).',
  },
  {
    id: 'uv',
    name: 'Ultraviolet',
    wavelengthLabel: '10 – 400 nm',
    frequencyScale: 'Molecular scale · Vitamin D synthesis',
    color: '#2563EB',
    note: 'Just beyond human visual perception yet biologically active in skin and plants.',
  },
  {
    id: 'visible',
    name: 'Visible Light',
    wavelengthLabel: '400 – 700 nm',
    frequencyScale: 'Tiny slice perceptible to human eyes',
    color: '#0F766E',
    note: 'Only a razor-thin sliver of the electromagnetic spectrum is visible—reminding us that “invisible” energetic phenomena (fields, waves, meridians) dominate physical reality.',
    isVisible: true,
  },
  {
    id: 'infrared',
    name: 'Infrared',
    wavelengthLabel: '700 nm – 1 mm',
    frequencyScale: 'Thermal radiation · Cellular warmth',
    color: '#DC2626',
    note: 'Emitted continuously by warm living tissues, blood circulation, and moxibustion heat.',
  },
  {
    id: 'microwave',
    name: 'Microwave',
    wavelengthLabel: '1 mm – 1 m',
    frequencyScale: 'Centimeter scale · Communications',
    color: '#D97706',
    note: 'Interacts with water molecule rotation and modern wireless infrastructure.',
  },
  {
    id: 'radio',
    name: 'FM / AM & Long Radio',
    wavelengthLabel: '1 m – 100 km+',
    frequencyScale: 'Architectural & planetary scale',
    color: '#57534E',
    note: 'Long waves spanning cities and Earth’s ionosphere—part of one continuous electromagnetic spectrum.',
  },
];

export interface ChakraHistoryStep {
  era: string;
  figure: string;
  milestone: string;
}

export const CHAKRA_HISTORY_TIMELINE: ChakraHistoryStep[] = [
  {
    era: '600 – 1300 CE',
    figure: 'Classical Tantrik Yoga',
    milestone: 'Diverse living traditions mapped 5, 6, 7, or 23+ focal vortexes; geometric shapes were tied to Elements rather than fixed anatomical organs.',
  },
  {
    era: '1577 CE',
    figure: 'Sat-Chakra-Nirupana',
    milestone: 'One late Sanskrit treatise describing a specific 6+1 meditative visualization sequence.',
  },
  {
    era: '1918',
    figure: 'Sir John Woodroffe',
    milestone: 'Published The Serpent Power—an influential yet imperfect Western translation of the 1577 text.',
  },
  {
    era: '1927 → Modern',
    figure: 'C.W. Leadbeater & Anodea Judith',
    milestone: 'Layered Theosophical rainbow colors and Western psychological frameworks onto the modern 7-chakra rainbow model (documented by scholar Christopher Wallis in Tantra Illuminated).',
  },
];

export interface SingularityConcept {
  id: string;
  term: string;
  definition: string;
  bodyParallel: string;
}

export const SINGULARITY_CONCEPTS: SingularityConcept[] = [
  {
    id: 'singularity',
    term: 'Singularity (Kip Thorne)',
    definition: '“A point where all laws of physics break down”—a threshold where one state transforms into another.',
    bodyParallel: 'Chakras are not solid anatomical organs; they are dynamic vortex singularities where nadis and meridians converge.',
  },
  {
    id: 'proton',
    term: '7 × 10²⁷ Proton-Singularities (Nassim Haramein)',
    definition: 'Haramein’s holographic proton calculation proposes that each proton encodes the mass-energy relationship of all protons in the cosmos.',
    bodyParallel: 'With ~7 billion billion billion atoms in the human body, we contain ~7 × 10²⁷ micro-chakras alongside macro-chakras: “Chakras, protons, and galaxies — they’re all the same dynamic.”',
  },
  {
    id: 'torus',
    term: 'Torus · Event Horizon · Zero Point Field',
    definition: 'Self-sustaining toroidal flow circulating energy inward through a center point (event horizon) and outward through a unified field.',
    bodyParallel: 'Mirrors the heart’s electromagnetic torus and the Head–Heart–Abdomen Universal Trinity shared across every wisdom tradition.',
  },
];
