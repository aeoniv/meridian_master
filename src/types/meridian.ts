export type ElementId = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export type CurriculumTrack = 'classical' | 'fractal';

export type ClassicalView =
  | 'elements'
  | 'yinyang'
  | 'substances'
  | 'organs'
  | 'acupoints';

export type FractalView =
  | 'triad-hexagrams'
  | 'saito-meridians'
  | 'kiiko-pulse'
  | 'fractal-geometry'
  | 'bioelectricity-pioneers';

export type WorkspaceView = ClassicalView | FractalView;

export type PentagramMode = 'generating' | 'controlling' | 'invading' | 'insulting';

export interface FiveElementProfile {
  id: ElementId;
  name: string;
  phaseLabel: string;
  polarity: 'Yang' | 'Yin' | 'Balance';
  yinOrgans: string;
  yangOrgans: string;
  emotion: string;
  orifice: string;
  tissue: string;
  liquid: string;
  sense: string;
  smell: string;
  motion: string;
  voice: string;
  timeOfDay: string;
  direction: string;
  activity: string;
  season: string;
  colorName: string;
  weather: string;
  flavor: string;
  animal: string;
  grain: string;
  food: string;
  hex: string;
  softBg: string;
  borderHex: string;
  generates: ElementId;
  generatedBy: ElementId;
  controls: ElementId;
  controlledBy: ElementId;
  clinicalNote: string;
}

export interface YinYangAspect {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  clinicalExample: string;
}

export interface YinYangImbalance {
  id: string;
  name: string;
  category: 'Excess (Full)' | 'Deficiency (Empty)';
  yinLevel: number; // 0 to 100
  yangLevel: number; // 0 to 100
  mechanism: string;
  clinicalPicture: string;
  treatmentPrinciple: string;
}

export interface EightPatternPair {
  id: string;
  yinPole: string;
  yangPole: string;
  dimension: string;
  yinDescription: string;
  yangDescription: string;
  yinSigns: string[];
  yangSigns: string[];
}

export interface YinYangCorrespondenceRow {
  category: string;
  yin: string;
  yang: string;
}

export interface ClinicalSignRow {
  domain: string;
  yinSign: string;
  yangSign: string;
}

export interface FundamentalSubstance {
  id: 'qi' | 'blood' | 'jing' | 'shen' | 'fluids';
  name: string;
  chineseName: string;
  polarity: string;
  inThreeTreasures: boolean;
  summary: string;
  sourcesOrOrgans: string[];
  keyFunctions: string[];
  disharmonies: {
    name: string;
    detail: string;
  }[];
  clinicalPearls: string[];
}

export interface PerniciousInfluence {
  id: string;
  name: string;
  polarity: 'Yang' | 'Yin';
  season: string;
  element: ElementId;
  nature: string;
  externalSigns: string;
  internalRelation: string;
}

export interface SevenEmotionItem {
  id: string;
  emotion: string;
  organ: string;
  element: ElementId;
  qiEffect: string;
  qiVector: 'scatter' | 'ascend' | 'knot' | 'descend' | 'chaotic' | 'weaken';
  description: string;
}

export interface OrganClassicalFunction {
  title: string;
  summary: string;
  symptoms?: string;
}

export interface OrganPairProfile {
  id: string;
  element: ElementId;
  pairTitle: string;
  subtitle: string;
  yinOrgan: {
    code: string;
    name: string;
    role: string;
  };
  yangOrgan: {
    code: string;
    name: string;
    role: string;
  };
  peakHours?: string;
  sideOfBody?: string;
  keyRememberPoints: string[];
  classicalFunctions: OrganClassicalFunction[];
  yangOrganDetail: {
    title: string;
    summary: string;
    symptoms: string;
    psychologicalNote?: string;
  };
  hammerProfile?: {
    title: string;
    elementEmotion: string;
    coreTheme: string;
    yinAspect: string;
    yangAspect: string;
    imbalancePatterns: string[];
    clinicalQuotes: string[];
  };
  linkedPointCodes: string[];
}

export type MeridianCode =
  | 'LU'
  | 'LI'
  | 'ST'
  | 'SP'
  | 'HT'
  | 'SI'
  | 'BL'
  | 'KI'
  | 'PC'
  | 'TH'
  | 'GB'
  | 'LV'
  | 'DU'
  | 'REN';

export interface AcupointEntry {
  code: string;
  meridian: MeridianCode;
  meridianName: string;
  element: ElementId | 'extraordinary';
  polarity: 'Yin' | 'Yang' | 'Extraordinary';
  name?: string;
  categories: string[];
  isMeredithFocus: boolean;
  pregnancyContraindicated?: boolean;
  noNeedling?: boolean;
  location: string;
  indications: string[];
  clinicalNote?: string;
}

export interface MeridianMeta {
  code: MeridianCode;
  name: string;
  totalPoints: number;
  element: ElementId | 'extraordinary';
  polarity: 'Yin' | 'Yang' | 'Extraordinary';
  pairedWith?: MeridianCode;
}

export interface QuizQuestion {
  id: string;
  module: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceDoc: string;
}
