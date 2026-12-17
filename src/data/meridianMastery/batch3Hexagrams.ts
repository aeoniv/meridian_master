import { MeridianCode } from '../../types/meridian';

export interface HexagramEntry {
  number: number;
  name: string;
  english: string;
  bits: string; // L1..L6 (bottom to top: '1' = Yang, '0' = Yin)
  upperTrigram: string;
  lowerTrigram: string;
  lgbfUpper: string;
  lgbfLower: string;
  isFuQi: boolean;
  wuShu: string;
  hostMeridian: string;
  layer2Nodes: string[];
  isDualT1?: boolean;
}

const RAW_HEXAGRAMS: [
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  boolean,
  string,
  string,
  string[],
  boolean?
][] = [
  [1, 'Qian', 'Creative', '111111', 'Qian', 'Qian', 'SP4', 'SP4', false, 'LI1', 'LI', ['SP4(T2)']],
  [2, 'Kun', 'Receptive', '000000', 'Kun', 'Kun', 'KI6', 'KI6', false, 'SP3', 'SP', ['KI6(T2)']],
  [3, 'Zhun', 'Difficulty', '100010', 'Kan', 'Zhen', 'BL62', 'TE5', false, 'BL65', 'BL', ['BL62(T2)', 'TE5(T2)']],
  [4, 'Meng', 'Folly', '010001', 'Gen', 'Kan', 'PC6', 'BL62', false, 'ST44', 'ST', ['PC6(T1)', 'BL62(T2)']],
  [5, 'Xu', 'Waiting', '111010', 'Kan', 'Qian', 'BL62', 'SP4', false, 'BL67', 'BL', ['BL62(T2)', 'SP4(T2)']],
  [6, 'Song', 'Conflict', '010111', 'Qian', 'Kan', 'SP4', 'BL62', false, 'LI2', 'LI', ['SP4(T2)', 'BL62(T2)']],
  [7, 'Shi', 'Army', '010000', 'Kun', 'Kan', 'KI6', 'BL62', false, 'SP9', 'SP', ['KI6(T2)', 'BL62(T2)']],
  [8, 'Bi', 'Holding Together', '000010', 'Kan', 'Kun', 'BL62', 'KI6', false, 'KI3', 'KI', ['BL62(T2)', 'KI6(T2)']],
  [9, 'Xiao Chu', 'Small Taming', '111011', 'Xun', 'Qian', 'GB41', 'SP4', false, 'LV4', 'LV', ['GB41(T2)', 'SP4(T2)']],
  [10, 'Lu', 'Treading', '110111', 'Qian', 'Dui', 'SP4', 'SI3', false, 'LI1', 'LI', ['SP4(T2)', 'SI3(T2)']],
  [11, 'Tai', 'Peace', '111000', 'Kun', 'Qian', 'KI6', 'SP4', false, 'SP5', 'SP', ['KI6(T2)', 'SP4(T2)']],
  [12, 'Pi', 'Standstill', '000111', 'Qian', 'Kun', 'SP4', 'KI6', false, 'LI11', 'LI', ['SP4(T2)', 'KI6(T2)']],
  [13, 'Tong Ren', 'Fellowship', '101111', 'Qian', 'Li', 'SP4', 'LU7', false, 'LI5', 'LI', ['SP4(T2)', 'LU7(T2)']],
  [14, 'Da You', 'Great Possession', '111101', 'Li', 'Qian', 'LU7', 'SP4', false, 'SI1', 'SI', ['LU7(T2)', 'SP4(T2)']],
  [15, 'Qian', 'Modesty', '001000', 'Kun', 'Gen', 'KI6', 'PC6', false, 'SP3', 'SP', ['PC6(T1)', 'KI6(T2)']],
  [16, 'Yu', 'Enthusiasm', '000100', 'Zhen', 'Kun', 'TE5', 'KI6', false, 'GB34', 'GB', ['TE5(T2)', 'KI6(T2)']],
  [17, 'Sui', 'Following', '100110', 'Dui', 'Zhen', 'SI3', 'TE5', false, 'LU11', 'LU', ['SI3(T2)', 'TE5(T2)']],
  [18, 'Gu', 'Decay / Work', '011001', 'Gen', 'Xun', 'PC6', 'GB41', false, 'ST43', 'ST', ['PC6(T1)', 'GB41(T2)']],
  [19, 'Lin', 'Approach', '110000', 'Kun', 'Dui', 'KI6', 'SI3', false, 'SP5', 'SP', ['KI6(T2)', 'SI3(T2)']],
  [20, 'Guan', 'Contemplation', '000011', 'Xun', 'Kun', 'GB41', 'KI6', false, 'LV3', 'LV', ['GB41(T2)', 'KI6(T2)', 'LV3(T2)']],
  [21, 'Shi He', 'Biting Through', '100101', 'Li', 'Zhen', 'LU7', 'TE5', false, 'SI3', 'SI', ['LU7(T2)', 'TE5(T2)', 'SI3(T2)']],
  [22, 'Bi', 'Grace', '101001', 'Gen', 'Li', 'PC6', 'LU7', false, 'ST41', 'ST', ['PC6(T1)', 'LU7(T2)']],
  [23, 'Bo', 'Splitting Apart', '000001', 'Gen', 'Kun', 'PC6', 'KI6', false, 'ST36', 'ST', ['PC6(T1)', 'ST36(T1)', 'KI6(T2)'], true],
  [24, 'Fu', 'Return', '100000', 'Kun', 'Zhen', 'KI6', 'TE5', false, 'SP1', 'SP', ['KI6(T2)', 'TE5(T2)']],
  [25, 'Wu Wang', 'Innocence', '100111', 'Qian', 'Zhen', 'SP4', 'TE5', false, 'LI3', 'LI', ['SP4(T2)', 'TE5(T2)']],
  [26, 'Da Chu', 'Great Taming', '111001', 'Gen', 'Qian', 'PC6', 'SP4', true, 'ST45', 'ST', ['PC6(T1)', 'SP4(T2)']],
  [27, 'Yi', 'Nourishment', '100001', 'Gen', 'Zhen', 'PC6', 'TE5', false, 'ST43', 'ST', ['PC6(T1)', 'TE5(T2)']],
  [28, 'Da Guo', 'Great Preponderance', '011110', 'Dui', 'Xun', 'SI3', 'GB41', false, 'LU11', 'LU', ['SI3(T2)', 'GB41(T2)']],
  [29, 'Kan', 'Abysmal', '010010', 'Kan', 'Kan', 'BL62', 'BL62', false, 'BL66', 'BL', ['BL62(T2)']],
  [30, 'Li', 'Clinging Fire', '101101', 'Li', 'Li', 'LU7', 'LU7', false, 'HT8', 'HT', ['LU7(T2)']],
  [31, 'Xian', 'Influence', '001110', 'Dui', 'Gen', 'SI3', 'PC6', false, 'LU9', 'LU', ['PC6(T1)', 'SI3(T2)']],
  [32, 'Heng', 'Duration', '011100', 'Zhen', 'Xun', 'TE5', 'GB41', true, 'GB41', 'GB', ['TE5(T2)', 'GB41(T2)']],
  [33, 'Dun', 'Retreat', '001111', 'Qian', 'Gen', 'SP4', 'PC6', true, 'LI11', 'LI', ['PC6(T1)', 'SP4(T2)']],
  [34, 'Da Zhuang', 'Great Power', '111100', 'Zhen', 'Qian', 'TE5', 'SP4', false, 'GB44', 'GB', ['TE5(T2)', 'SP4(T2)']],
  [35, 'Jin', 'Progress', '000101', 'Li', 'Kun', 'LU7', 'KI6', true, 'HT7', 'HT', ['LU7(T2)', 'KI6(T2)', 'HT7(T2)']],
  [36, 'Ming Yi', 'Darkening Light', '101000', 'Kun', 'Li', 'KI6', 'LU7', true, 'SP2', 'SP', ['KI6(T2)', 'LU7(T2)']],
  [37, 'Jia Ren', 'Family', '101011', 'Xun', 'Li', 'GB41', 'LU7', false, 'LV2', 'LV', ['GB41(T2)', 'LU7(T2)']],
  [38, 'Kui', 'Opposition', '110101', 'Li', 'Dui', 'LU7', 'SI3', false, 'HT4', 'HT', ['LU7(T2)', 'SI3(T2)']],
  [39, 'Jian', 'Obstruction', '001010', 'Kan', 'Gen', 'BL62', 'PC6', false, 'BL40', 'BL', ['PC6(T1)', 'BL40(T1)', 'BL62(T2)'], true],
  [40, 'Xie', 'Deliverance', '010100', 'Zhen', 'Kan', 'TE5', 'BL62', false, 'GB43', 'GB', ['TE5(T2)', 'BL62(T2)']],
  [41, 'Sun', 'Decrease', '110001', 'Gen', 'Dui', 'PC6', 'SI3', false, 'ST45', 'ST', ['PC6(T1)', 'SI3(T2)']],
  [42, 'Yi', 'Increase', '100011', 'Xun', 'Zhen', 'GB41', 'TE5', true, 'LV1', 'LV', ['GB41(T2)', 'TE5(T2)']],
  [43, 'Guai', 'Breakthrough', '111110', 'Dui', 'Qian', 'SI3', 'SP4', false, 'LU8', 'LU', ['SI3(T2)', 'SP4(T2)']],
  [44, 'Gou', 'Coming to Meet', '011111', 'Qian', 'Xun', 'SP4', 'GB41', false, 'LI3', 'LI', ['SP4(T2)', 'GB41(T2)']],
  [45, 'Cui', 'Gathering', '000110', 'Dui', 'Kun', 'SI3', 'KI6', false, 'LU9', 'LU', ['SI3(T2)', 'KI6(T2)']],
  [46, 'Sheng', 'Pushing Upward', '011000', 'Kun', 'Xun', 'KI6', 'GB41', false, 'SP1', 'SP', ['KI6(T2)', 'GB41(T2)']],
  [47, 'Kun', 'Oppression', '010110', 'Dui', 'Kan', 'SI3', 'BL62', true, 'LU5', 'LU', ['SI3(T2)', 'BL62(T2)']],
  [48, 'Jing', 'The Well', '011010', 'Kan', 'Xun', 'BL62', 'GB41', false, 'KI1', 'KI', ['BL62(T2)', 'GB41(T2)']],
  [49, 'Ge', 'Revolution', '101110', 'Dui', 'Li', 'SI3', 'LU7', false, 'LU10', 'LU', ['SI3(T2)', 'LU7(T2)']],
  [50, 'Ding', 'Cauldron', '011101', 'Li', 'Xun', 'LU7', 'GB41', false, 'HT9', 'HT', ['LU7(T2)', 'GB41(T2)']],
  [51, 'Zhen', 'Arousing', '100100', 'Zhen', 'Zhen', 'TE5', 'TE5', false, 'GB41', 'GB', ['TE5(T2)', 'GB41(T2)']],
  [52, 'Gen', 'Keeping Still', '001001', 'Gen', 'Gen', 'PC6', 'PC6', false, 'ST36', 'ST', ['PC6(T1)', 'ST36(T1)'], true],
  [53, 'Jian', 'Development', '001011', 'Xun', 'Gen', 'GB41', 'PC6', false, 'LV3', 'LV', ['PC6(T1)', 'GB41(T2)', 'LV3(T2)']],
  [54, 'Gui Mei', 'Marrying Maiden', '110100', 'Zhen', 'Dui', 'TE5', 'SI3', false, 'GB44', 'GB', ['TE5(T2)', 'SI3(T2)']],
  [55, 'Feng', 'Abundance', '101100', 'Zhen', 'Li', 'TE5', 'LU7', false, 'GB38', 'GB', ['TE5(T2)', 'LU7(T2)']],
  [56, 'Lu', 'Wanderer', '001101', 'Li', 'Gen', 'LU7', 'PC6', false, 'SI8', 'SI', ['PC6(T1)', 'LU7(T2)']],
  [57, 'Xun', 'Gentle Wind', '011011', 'Xun', 'Xun', 'GB41', 'GB41', false, 'LV1', 'LV', ['GB41(T2)']],
  [58, 'Dui', 'Joyous Lake', '110110', 'Dui', 'Dui', 'SI3', 'SI3', false, 'LU8', 'LU', ['SI3(T2)']],
  [59, 'Huan', 'Dispersion', '010011', 'Xun', 'Kan', 'GB41', 'BL62', false, 'LV8', 'LV', ['GB41(T2)', 'BL62(T2)']],
  [60, 'Jie', 'Limitation', '110010', 'Kan', 'Dui', 'BL62', 'SI3', true, 'KI7', 'KI', ['BL62(T2)', 'SI3(T2)']],
  [61, 'Zhong Fu', 'Inner Truth', '110011', 'Xun', 'Dui', 'GB41', 'SI3', false, 'LV4', 'LV', ['GB41(T2)', 'SI3(T2)']],
  [62, 'Xiao Guo', 'Small Preponderance', '001100', 'Zhen', 'Gen', 'TE5', 'PC6', false, 'GB34', 'GB', ['PC6(T1)', 'TE5(T2)']],
  [63, 'Ji Ji', 'After Completion', '101010', 'Kan', 'Li', 'BL62', 'LU7', false, 'KI2', 'KI', ['BL62(T2)', 'LU7(T2)']],
  [64, 'Wei Ji', 'Before Completion', '010101', 'Li', 'Kan', 'LU7', 'BL62', false, 'SI2', 'SI', ['LU7(T2)', 'BL62(T2)']],
];

export const HEXAGRAMS_64: HexagramEntry[] = RAW_HEXAGRAMS.map(
  ([
    number,
    name,
    english,
    bits,
    upperTrigram,
    lowerTrigram,
    lgbfUpper,
    lgbfLower,
    isFuQi,
    wuShu,
    hostMeridian,
    layer2Nodes,
    isDualT1,
  ]) => ({
    number,
    name,
    english,
    bits,
    upperTrigram,
    lowerTrigram,
    lgbfUpper,
    lgbfLower,
    isFuQi,
    wuShu,
    hostMeridian,
    layer2Nodes,
    isDualT1,
  })
);

const HEX_BY_BITS = new Map<string, HexagramEntry>(HEXAGRAMS_64.map((h) => [h.bits, h]));

export function getHexByBits(bits: string): HexagramEntry | undefined {
  return HEX_BY_BITS.get(bits);
}

/** Cuo Gua (~H): invert all 6 bits */
export function getCuoGua(hex: HexagramEntry): HexagramEntry {
  const flipped = hex.bits
    .split('')
    .map((b) => (b === '1' ? '0' : '1'))
    .join('');
  return HEX_BY_BITS.get(flipped) ?? hex;
}

/** Zong Gua: reverse top-to-bottom */
export function getZongGua(hex: HexagramEntry): HexagramEntry {
  const reversed = hex.bits.split('').reverse().join('');
  return HEX_BY_BITS.get(reversed) ?? hex;
}

/** Hu Gua (Nuclear Hexagram): L2-L3-L4 as lower + L3-L4-L5 as upper */
export function getHuGua(hex: HexagramEntry): HexagramEntry {
  const b = hex.bits;
  const nuclear = `${b[1]}${b[2]}${b[3]}${b[2]}${b[3]}${b[4]}`;
  return HEX_BY_BITS.get(nuclear) ?? hex;
}

/** Convert WHO code like 'TE5' or 'PC6' to Acupoint Atlas MeridianCode + space-formatted code */
export function parsePointToAtlasTarget(rawCode: string): {
  meridian: MeridianCode;
  pointCode: string;
} {
  const clean = rawCode.replace(/\(.*\)/, '').trim().toUpperCase();
  const match = clean.match(/^([A-Z]+)-?(\d+)$/);
  if (!match) {
    return { meridian: 'ST', pointCode: 'ST 36' };
  }
  let prefix = match[1];
  const num = match[2];
  if (prefix === 'TE') prefix = 'TH';
  if (prefix === 'LR') prefix = 'LV';
  if (prefix === 'GV') prefix = 'DU';
  if (prefix === 'CV') prefix = 'REN';
  return {
    meridian: prefix as MeridianCode,
    pointCode: `${prefix} ${num}`,
  };
}

export interface JiaziEntry {
  no: number;
  ganzhi: string;
  stemElement: string;
  branchElement: string;
  relation: 'Generating' | 'Controlling' | 'Same';
  relationDetail: string;
  image: string;
}

const RAW_JIAZI: [number, string, string, string, 'Generating' | 'Controlling' | 'Same', string, string][] = [
  [1, '甲子 (Jia-Zi)', 'Yang Wood', 'Yang Water', 'Generating', 'Water → Wood', '“Tree on the Ocean” — supported initiation.'],
  [2, '乙丑 (Yi-Chou)', 'Yin Wood', 'Yin Earth', 'Controlling', 'Wood → Earth', '“Flower on Winter Field” — resilient growth under constraint.'],
  [3, '丙寅 (Bing-Yin)', 'Yang Fire', 'Yang Wood', 'Generating', 'Wood → Fire', '“Sun Rising through Forest” — expansive clarity and drive.'],
  [4, '丁卯 (Ding-Mao)', 'Yin Fire', 'Yin Wood', 'Generating', 'Wood → Fire', '“Candle Fed by Kindling” — focused, steady warmth.'],
  [5, '戊辰 (Wu-Chen)', 'Yang Earth', 'Yang Earth', 'Same', 'Earth / Earth', '“Mountain on Dragon Earth” — stability and endurance.'],
  [6, '己巳 (Ji-Si)', 'Yin Earth', 'Yin Fire', 'Generating', 'Fire → Earth', '“Volcanic Soil” — fertile transformation from insight.'],
  [7, '庚午 (Geng-Wu)', 'Yang Metal', 'Yang Fire', 'Controlling', 'Fire → Metal', '“Sword in the Forge” — refinement through pressure.'],
  [8, '辛未 (Xin-Wei)', 'Yin Metal', 'Yin Earth', 'Generating', 'Earth → Metal', '“Jewel in Soil” — latent value emerging.'],
  [9, '壬申 (Ren-Shen)', 'Yang Water', 'Yang Metal', 'Generating', 'Metal → Water', '“Mountain River” — clear, continuous flow.'],
  [10, '癸酉 (Gui-You)', 'Yin Water', 'Yin Metal', 'Generating', 'Metal → Water', '“Dew on a Metal Bell” — purity and precision.'],
  [11, '甲戌 (Jia-Xu)', 'Yang Wood', 'Yang Earth', 'Controlling', 'Wood → Earth', '“Tree on a Dry Hill” — tenacity amid limited resources.'],
  [12, '乙亥 (Yi-Hai)', 'Yin Wood', 'Yin Water', 'Generating', 'Water → Wood', '“Lotus on the Lake” — grace and adaptability.'],
  [13, '丙子 (Bing-Zi)', 'Yang Fire', 'Yang Water', 'Controlling', 'Water → Fire', '“Sun Reflected on Ocean” — dynamic polarity tension.'],
  [14, '丁丑 (Ding-Chou)', 'Yin Fire', 'Yin Earth', 'Generating', 'Fire → Earth', '“Warmth in Winter Soil” — patient nurturing.'],
  [15, '戊寅 (Wu-Yin)', 'Yang Earth', 'Yang Wood', 'Controlling', 'Wood → Earth', '“Mountain Covered by Forest” — stability challenged by expansion.'],
  [16, '己卯 (Ji-Mao)', 'Yin Earth', 'Yin Wood', 'Controlling', 'Wood → Earth', '“Garden Soil” — structured cultivation.'],
  [17, '庚辰 (Geng-Chen)', 'Yang Metal', 'Yang Earth', 'Generating', 'Earth → Metal', '“Gold in the Mountain” — strength held in reserve.'],
  [18, '辛巳 (Xin-Si)', 'Yin Metal', 'Yin Fire', 'Controlling', 'Fire → Metal', '“Jewelry in Lamplight” — testing and polishing.'],
  [19, '壬午 (Ren-Wu)', 'Yang Water', 'Yang Fire', 'Controlling', 'Water → Fire', '“Storm over Wildfire” — intense opposition requiring balance.'],
  [20, '癸未 (Gui-Wei)', 'Yin Water', 'Yin Earth', 'Controlling', 'Earth → Water', '“Rain on the Pasture” — steady, absorbed nourishment.'],
  [21, '甲申 (Jia-Shen)', 'Yang Wood', 'Yang Metal', 'Controlling', 'Metal → Wood', '“Tree Being Pruned” — disciplined restructuring.'],
  [22, '乙酉 (Yi-You)', 'Yin Wood', 'Yin Metal', 'Controlling', 'Metal → Wood', '“Bonsai Tree” — artistry shaped by boundaries.'],
  [23, '丙戌 (Bing-Xu)', 'Yang Fire', 'Yang Earth', 'Generating', 'Fire → Earth', '“Volcano” — energetic surge forming lasting ground.'],
  [24, '丁亥 (Ding-Hai)', 'Yin Fire', 'Yin Water', 'Controlling', 'Water → Fire', '“Lantern on Night Sea” — quiet guidance in obscurity.'],
  [25, '戊子 (Wu-Zi)', 'Yang Earth', 'Yang Water', 'Controlling', 'Earth → Water', '“Dam Holding a River” — containment of deep force.'],
  [26, '己丑 (Ji-Chou)', 'Yin Earth', 'Yin Earth', 'Same', 'Earth / Earth', '“Frozen Field” — latency and patient waiting.'],
  [27, '庚寅 (Geng-Yin)', 'Yang Metal', 'Yang Wood', 'Controlling', 'Metal → Wood', '“Woodsman’s Axe” — decisive clearing.'],
  [28, '辛卯 (Xin-Mao)', 'Yin Metal', 'Yin Wood', 'Controlling', 'Metal → Wood', '“Sculptor’s Chisel” — careful refinement.'],
  [29, '壬辰 (Ren-Chen)', 'Yang Water', 'Yang Earth', 'Controlling', 'Earth → Water', '“The Reservoir” — wisdom applied practically.'],
  [30, '癸巳 (Gui-Si)', 'Yin Water', 'Yin Fire', 'Controlling', 'Water → Fire', '“Mist Quenching a Flame” — subtle, strategic restraint.'],
  [31, '甲午 (Jia-Wu)', 'Yang Wood', 'Yang Fire', 'Generating', 'Wood → Fire', '“Blazing Forest” — peak creative momentum; guard against burnout.'],
  [32, '乙未 (Yi-Wei)', 'Yin Wood', 'Yin Earth', 'Controlling', 'Wood → Earth', '“Vines on a Wall” — persistent, gradual breakthrough.'],
  [33, '丙申 (Bing-Shen)', 'Yang Fire', 'Yang Metal', 'Controlling', 'Fire → Metal', '“Smelting Ore” — purifying essentials under heat.'],
  [34, '丁酉 (Ding-You)', 'Yin Fire', 'Yin Metal', 'Controlling', 'Fire → Metal', '“Candle Illuminating a Jewel” — gentle discernment.'],
  [35, '戊戌 (Wu-Xu)', 'Yang Earth', 'Yang Earth', 'Same', 'Earth / Earth', '“Great Mountain Range” — immovable steadiness; guard against inertia.'],
  [36, '己亥 (Ji-Hai)', 'Yin Earth', 'Yin Water', 'Controlling', 'Earth → Water', '“Muddy Water” — allow turbulence to settle for clarity.'],
  [37, '庚子 (Geng-Zi)', 'Yang Metal', 'Yang Water', 'Generating', 'Metal → Water', '“Spring from a Mine” — fresh flow of insight.'],
  [38, '辛丑 (Xin-Chou)', 'Yin Metal', 'Yin Earth', 'Generating', 'Earth → Metal', '“Treasure in the Field” — steady effort yielding hidden value.'],
  [39, '壬寅 (Ren-Yin)', 'Yang Water', 'Yang Wood', 'Generating', 'Water → Wood', '“River Feeding the Forest” — vigorous supported growth.'],
  [40, '癸卯 (Gui-Mao)', 'Yin Water', 'Yin Wood', 'Generating', 'Water → Wood', '“Morning Dew on a Flower” — gentle renewal.'],
  [41, '甲辰 (Jia-Chen)', 'Yang Wood', 'Yang Earth', 'Controlling', 'Wood → Earth', '“Tree on a Mound” — ascending with deep roots.'],
  [42, '乙巳 (Yi-Si)', 'Yin Wood', 'Yin Fire', 'Generating', 'Wood → Fire', '“Incense Smoke” — transforming substance into clarity.'],
  [43, '丙午 (Bing-Wu)', 'Yang Fire', 'Yang Fire', 'Same', 'Fire / Fire', '“Midday Sun” — maximum radiance; avoid excess heat.'],
  [44, '丁未 (Ding-Wei)', 'Yin Fire', 'Yin Earth', 'Generating', 'Fire → Earth', '“Coals in the Ash” — conserved warmth between cycles.'],
  [45, '戊申 (Wu-Shen)', 'Yang Earth', 'Yang Metal', 'Generating', 'Earth → Metal', '“Mountain of Ore” — solid material foundation.'],
  [46, '己酉 (Ji-You)', 'Yin Earth', 'Yin Metal', 'Generating', 'Earth → Metal', '“Potter’s Clay” — raw potential ready for shaping.'],
  [47, '庚戌 (Geng-Xu)', 'Yang Metal', 'Yang Earth', 'Generating', 'Earth → Metal', '“Sword Buried in a Hill” — dormant strength awaiting discipline.'],
  [48, '辛亥 (Xin-Hai)', 'Yin Metal', 'Yin Water', 'Generating', 'Metal → Water', '“Washing a Jewel” — clarifying authentic nature.'],
  [49, '壬子 (Ren-Zi)', 'Yang Water', 'Yang Water', 'Same', 'Water / Water', '“Great Flood” — vast momentum requiring channels.'],
  [50, '癸丑 (Gui-Chou)', 'Yin Water', 'Yin Earth', 'Controlling', 'Earth → Water', '“Winter Pond” — deep stillness and introspection.'],
  [51, '甲寅 (Jia-Yin)', 'Yang Wood', 'Yang Wood', 'Same', 'Wood / Wood', '“Dense Forest” — robust vitality and outward expansion.'],
  [52, '乙卯 (Yi-Mao)', 'Yin Wood', 'Yin Wood', 'Same', 'Wood / Wood', '“Lush Garden” — flexible, harmonious flourishing.'],
  [53, '丙辰 (Bing-Chen)', 'Yang Fire', 'Yang Earth', 'Generating', 'Fire → Earth', '“Sunlight on the Mountain” — wide perspective and visibility.'],
  [54, '丁巳 (Ding-Si)', 'Yin Fire', 'Yin Fire', 'Same', 'Fire / Fire', '“Hidden Flame” — intense internal focus.'],
  [55, '戊午 (Wu-Wu)', 'Yang Earth', 'Yang Fire', 'Generating', 'Fire → Earth', '“Sun-Baked Earth” — hardened resilience under stress.'],
  [56, '己未 (Ji-Wei)', 'Yin Earth', 'Yin Earth', 'Same', 'Earth / Earth', '“Fertile Plain” — receptivity and harvest readiness.'],
  [57, '庚申 (Geng-Shen)', 'Yang Metal', 'Yang Metal', 'Same', 'Metal / Metal', '“Two Swords Clashing” — decisive discernment and boundaries.'],
  [58, '辛酉 (Xin-You)', 'Yin Metal', 'Yin Metal', 'Same', 'Metal / Metal', '“Polished Jewel” — precision and refinement.'],
  [59, '壬戌 (Ren-Xu)', 'Yang Water', 'Yang Earth', 'Controlling', 'Earth → Water', '“Mountain Lake” — calm exterior containing deep wisdom.'],
  [60, '癸亥 (Gui-Hai)', 'Yin Water', 'Yin Water', 'Same', 'Water / Water', '“Deepest Ocean” — cycle completion and return to stillness.'],
];

export const SIXTY_JIAZI: JiaziEntry[] = RAW_JIAZI.map(
  ([no, ganzhi, stemElement, branchElement, relation, relationDetail, image]) => ({
    no,
    ganzhi,
    stemElement,
    branchElement,
    relation,
    relationDetail,
    image,
  })
);

export const ORACLE_VALENCE_GROUPS = [
  {
    tier: 'Favorable Markers',
    color: '#0F766E',
    terms: 'Yuan (元 sublime) · Heng (亨 pervading) · Li (利 advantageous) · Zhen (貞 steadfast) · Ji (吉 auspicious) · Hui Wang (悔亡 regret vanishes) · Fu (孚 sincerity)',
  },
  {
    tier: 'Neutral / Stabilizing Markers',
    color: '#57534E',
    terms: 'Wu Jiu (无咎 no blame) · Wu You (勿憂 no worries) · Wu Ji (无疾 no illness) · Wu Sang / Wu De (neither loss nor gain)',
  },
  {
    tier: 'Cautionary Markers',
    color: '#B91C1C',
    terms: 'Bu Li (不利 not advantageous) · Xiong (凶 ominous) · Li (厲 danger) · Sheng (眚 error) · Fei Zheng (匪正 misaligned) · Wu Yong (勿用 do not act)',
  },
];

export const NINE_CONSULTATION_DOMAINS = [
  { group: 'Things', items: 'Nature (自然) · Artifacts (物件)' },
  { group: 'Affairs', items: 'Social (社交) · Governance (政治) · Strategy/Warfare (军事) · Family (家事)' },
  { group: 'Inner States', items: 'Mindset (心态) · Emotion (情感) · Senses (感官)' },
];
