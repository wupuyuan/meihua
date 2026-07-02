const LUNAR_INFO = [
  0x04BD8, 0x04AE0, 0x0A570, 0x054D5, 0x0D260, 0x0D950, 0x16554, 0x056A0, 0x09AD0, 0x055D2,
  0x04AE0, 0x0A5B6, 0x0A4D0, 0x0D250, 0x1D255, 0x0B540, 0x0D6A0, 0x0ADA2, 0x095B0, 0x14977,
  0x04970, 0x0A4B0, 0x0B4B5, 0x06A50, 0x06D40, 0x1AB54, 0x02B60, 0x09570, 0x052F2, 0x04970,
  0x06566, 0x0D4A0, 0x0EA50, 0x06E95, 0x05AD0, 0x02B60, 0x186E3, 0x092E0, 0x1C8D7, 0x0C950,
  0x0D4A0, 0x1D8A6, 0x0B550, 0x056A0, 0x1A5B4, 0x025D0, 0x092D0, 0x0D2B2, 0x0A950, 0x0B557,
  0x06CA0, 0x0B550, 0x15355, 0x04DA0, 0x0A5D0, 0x14573, 0x052D0, 0x0A9A8, 0x0E950, 0x06AA0,
  0x0AEA6, 0x0AB50, 0x04B60, 0x0AAE4, 0x0A570, 0x05260, 0x0F263, 0x0D950, 0x05B57, 0x056A0,
  0x096D0, 0x04DD5, 0x04AD0, 0x0A4D0, 0x0D4D4, 0x0D250, 0x0D558, 0x0B540, 0x0B5A0, 0x195A6,
  0x095B0, 0x049B0, 0x0A974, 0x0A4B0, 0x0B27A, 0x06A50, 0x06D40, 0x0AF46, 0x0AB60, 0x09570,
  0x04AF5, 0x04970, 0x064B0, 0x074A3, 0x0EA50, 0x06B58, 0x05AC0, 0x0AB60, 0x096D5, 0x092E0,
  0x0C960, 0x0D954, 0x0D4A0, 0x0DA50, 0x07552, 0x056A0, 0x0ABB7, 0x025D0, 0x092D0, 0x0CAB5,
  0x0A950, 0x0B4A0, 0x0BAA4, 0x0AD50, 0x055D9, 0x04BA0, 0x0A5B0, 0x15176, 0x052B0, 0x0A930,
  0x07954, 0x06AA0, 0x0AD50, 0x05B52, 0x04B60, 0x0A6E6, 0x0A4E0, 0x0D260, 0x0EA65, 0x0D530,
  0x05AA0, 0x076A3, 0x096D0, 0x04BD7, 0x04AD0, 0x0A4D0, 0x1D0B6, 0x0D250, 0x0D520, 0x0DD45,
  0x0B5A0, 0x056D0, 0x055B2, 0x049B0, 0x0A577, 0x0A4B0, 0x0AA50, 0x1B255, 0x06D20, 0x0ADA0,
  0x14B63
];

export const TRIGRAM_BY_REMAINDER: Record<number, string> = { 1: '乾', 2: '兑', 3: '离', 4: '震', 5: '巽', 6: '坎', 7: '艮', 0: '坤' };
export const TRIGRAM_SYMBOL: Record<string, string> = { '乾': '☰', '兑': '☱', '离': '☲', '震': '☳', '巽': '☴', '坎': '☵', '艮': '☶', '坤': '☷' };
export const TRIGRAM_LINES: Record<string, number[]> = {
  '乾': [1, 1, 1], '兑': [1, 1, 0], '离': [1, 0, 1], '震': [0, 0, 1],
  '巽': [0, 1, 1], '坎': [0, 1, 0], '艮': [1, 0, 0], '坤': [0, 0, 0]
};
export const TRIGRAM_WUXING: Record<string, string> = { '乾': '金', '兑': '金', '离': '火', '震': '木', '巽': '木', '坎': '水', '艮': '土', '坤': '土' };
export const HEXAGRAM_NAME: Record<string, string> = {
  '乾-乾': '乾为天', '乾-兑': '天泽履', '乾-离': '天火同人', '乾-震': '天雷无妄', '乾-巽': '天风姤', '乾-坎': '天水讼', '乾-艮': '天山遁', '乾-坤': '天地否',
  '兑-乾': '泽天夬', '兑-兑': '兑为泽', '兑-离': '泽火革', '兑-震': '泽雷随', '兑-巽': '泽风大过', '兑-坎': '泽水困', '兑-艮': '泽山咸', '兑-坤': '泽地萃',
  '离-乾': '火天大有', '离-兑': '火泽睽', '离-离': '离为火', '离-震': '火雷噬嗑', '离-巽': '火风鼎', '离-坎': '火水未济', '离-艮': '火山旅', '离-坤': '火地晋',
  '震-乾': '雷天大壮', '震-兑': '雷泽归妹', '震-离': '雷火丰', '震-震': '震为雷', '震-巽': '雷风恒', '震-坎': '雷水解', '震-艮': '雷山小过', '震-坤': '雷地豫',
  '巽-乾': '风天小畜', '巽-兑': '风泽中孚', '巽-离': '风火家人', '巽-震': '风雷益', '巽-巽': '巽为风', '巽-坎': '风水涣', '巽-艮': '风山渐', '巽-坤': '风地观',
  '坎-乾': '水天需', '坎-兑': '水泽节', '坎-离': '水火既济', '坎-震': '水雷屯', '坎-巽': '水风井', '坎-坎': '坎为水', '坎-艮': '水山蹇', '坎-坤': '水地比',
  '艮-乾': '山天大畜', '艮-兑': '山泽损', '艮-离': '山火贲', '艮-震': '山雷颐', '艮-巽': '山风蛊', '艮-坎': '山水蒙', '艮-艮': '艮为山', '艮-坤': '山地剥',
  '坤-乾': '地天泰', '坤-兑': '地泽临', '坤-离': '地火明夷', '坤-震': '地雷复', '坤-巽': '地风升', '坤-坎': '地水师', '坤-艮': '地山谦', '坤-坤': '坤为地'
};
export const HEXAGRAM_SYMBOL: Record<string, string> = {
  '乾-乾': '䷀', '乾-兑': '䷉', '乾-离': '䷌', '乾-震': '䷘', '乾-巽': '䷫', '乾-坎': '䷅', '乾-艮': '䷠', '乾-坤': '䷋',
  '兑-乾': '䷪', '兑-兑': '䷹', '兑-离': '䷰', '兑-震': '䷐', '兑-巽': '䷛', '兑-坎': '䷮', '兑-艮': '䷞', '兑-坤': '䷬',
  '离-乾': '䷍', '离-兑': '䷥', '离-离': '䷝', '离-震': '䷶', '离-巽': '䷱', '离-坎': '䷿', '离-艮': '䷷', '离-坤': '䷢',
  '震-乾': '䷡', '震-兑': '䷵', '震-离': '䷶', '震-震': '䷲', '震-巽': '䷸', '震-坎': '䷧', '震-艮': '䷽', '震-坤': '䷏',
  '巽-乾': '䷈', '巽-兑': '䷼', '巽-离': '䷤', '巽-震': '䷸', '巽-巽': '䷸', '巽-坎': '䷺', '巽-艮': '䷳', '巽-坤': '䷓',
  '坎-乾': '䷄', '坎-兑': '䷻', '坎-离': '䷾', '坎-震': '䷂', '坎-巽': '䷯', '坎-坎': '䷜', '坎-艮': '䷦', '坎-坤': '䷇',
  '艮-乾': '䷙', '艮-兑': '䷨', '艮-离': '䷕', '艮-震': '䷚', '艮-巽': '䷑', '艮-坎': '䷃', '艮-艮': '䷳', '艮-坤': '䷎',
  '坤-乾': '䷊', '坤-兑': '䷒', '坤-离': '䷣', '坤-震': '䷗', '坤-巽': '䷓', '坤-坎': '䷆', '坤-艮': '䷖', '坤-坤': '䷁'
};
export const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
export const ZODIAC: Record<string, string> = { '子': '鼠', '丑': '牛', '寅': '虎', '卯': '兔', '辰': '龙', '巳': '蛇', '午': '马', '未': '羊', '申': '猴', '酉': '鸡', '戌': '狗', '亥': '猪' };
export const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
export const BRANCH_NUM: Record<string, number> = Object.fromEntries(BRANCHES.map((x, i) => [x, i + 1]));

export const LINE_TO_NAME: Record<number, string> = { 1: '初爻动', 2: '二爻动', 3: '三爻动', 4: '四爻动', 5: '五爻动', 6: '上爻动' };

const LINES_TO_TRIGRAM: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  Object.keys(TRIGRAM_LINES).forEach((k) => { map[TRIGRAM_LINES[k].join('')] = k; });
  return map;
})();

function ganzhiFromIndex(index: number) {
  const i = ((index % 60) + 60) % 60;
  return `${STEMS[i % 10]}${BRANCHES[i % 12]}`;
}

export function getYearGanZhi(lunarYear: number) {
  const stemIndex = (lunarYear - 4) % 10;
  const branchIndex = (lunarYear - 4) % 12;
  return {
    text: `${STEMS[(stemIndex + 10) % 10]}${BRANCHES[(branchIndex + 12) % 12]}`,
    stemIndex: (stemIndex + 10) % 10
  };
}

export function getTermMonth(dt: Date) {
  const m = dt.getMonth() + 1;
  const d = dt.getDate();
  if (m === 1 && d < 6) return 11;
  if (m === 1 || (m === 2 && d < 4)) return 12;
  if (m === 2 || (m === 3 && d < 6)) return 1;
  if (m === 3 || (m === 4 && d < 5)) return 2;
  if (m === 4 || (m === 5 && d < 6)) return 3;
  if (m === 5 || (m === 6 && d < 6)) return 4;
  if (m === 6 || (m === 7 && d < 7)) return 5;
  if (m === 7 || (m === 8 && d < 7)) return 6;
  if (m === 8 || (m === 9 && d < 7)) return 7;
  if (m === 9 || (m === 10 && d < 8)) return 8;
  if (m === 10 || (m === 11 && d < 7)) return 9;
  if (m === 11 || (m === 12 && d < 7)) return 10;
  return 11;
}

export function getMonthGanZhi(yearStemIndex: number, termMonth: number) {
  const monthBranchIndex = (termMonth + 1) % 12;
  const yearStemStart: Record<number, number> = {
    0: 2, 5: 2,
    1: 4, 6: 4,
    2: 6, 7: 6,
    3: 8, 8: 8,
    4: 0, 9: 0
  };
  const startStemIndex = yearStemStart[yearStemIndex];
  const monthStemIndex = (startStemIndex + termMonth - 1) % 10;
  return `${STEMS[monthStemIndex]}${BRANCHES[monthBranchIndex]}`;
}

export function getDayGanZhi(dt: Date) {
  const base = new Date(1984, 0, 31);
  const current = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
  const diffDays = Math.floor((current.getTime() - base.getTime()) / 86400000);
  const idx = ((diffDays % 60) + 60) % 60;
  return {
    text: ganzhiFromIndex(idx),
    stemIndex: idx % 10
  };
}

export function getHourGanZhi(dayStemIndex: number, hour24: number) {
  const hourBranchIndex = Math.floor((hour24 + 1) / 2) % 12;
  const dayStemStart: Record<number, number> = {
    0: 0, 5: 0,
    1: 2, 6: 2,
    2: 4, 7: 4,
    3: 6, 8: 6,
    4: 8, 9: 8
  };
  const startStemIndex = dayStemStart[dayStemIndex];
  const hourStemIndex = (startStemIndex + hourBranchIndex) % 10;
  return `${STEMS[hourStemIndex]}${BRANCHES[hourBranchIndex]}`;
}

function leapMonth(year: number) {
  return LUNAR_INFO[year - 1900] & 0xF;
}

function leapDays(year: number) {
  const lm = leapMonth(year);
  if (lm === 0) return 0;
  return (LUNAR_INFO[year - 1900] & 0x10000) ? 30 : 29;
}

function monthDays(year: number, month: number) {
  return (LUNAR_INFO[year - 1900] & (0x10000 >> month)) ? 30 : 29;
}

function lunarYearDays(year: number) {
  let total = 348;
  let mask = 0x8000;
  const info = LUNAR_INFO[year - 1900];
  while (mask > 0x8) {
    if (info & mask) total += 1;
    mask >>= 1;
  }
  return total + leapDays(year);
}

export function solarToLunar(dt: Date) {
  const base = new Date(1900, 0, 31);
  let offset = Math.floor((new Date(dt.getFullYear(), dt.getMonth(), dt.getDate()).getTime() - base.getTime()) / 86400000);

  let year = 1900;
  while (year < 2100 && offset >= lunarYearDays(year)) {
    offset -= lunarYearDays(year);
    year += 1;
  }

  const leap = leapMonth(year);
  let isLeap = false;
  let month = 1;

  while (month <= 12) {
    let days;
    if (leap && month === (leap + 1) && !isLeap) {
      month -= 1;
      isLeap = true;
      days = leapDays(year);
    } else {
      days = monthDays(year, month);
    }

    if (offset < days) break;
    offset -= days;

    if (isLeap && month === leap) isLeap = false;
    month += 1;
  }

  return { year, month, day: offset + 1, isLeap };
}

export function getYearBranch(lunarYear: number) {
  return BRANCHES[(lunarYear - 4) % 12];
}

export function getHourBranch(hour24: number) {
  const idx = Math.floor((hour24 + 1) / 2) % 12;
  return BRANCHES[idx];
}

export function trigramFromNumber(n: number) {
  return TRIGRAM_BY_REMAINDER[n % 8];
}

export function calcChangedTrigrams(upper: string, lower: string, movingLine: number) {
  const lines = [...TRIGRAM_LINES[lower], ...TRIGRAM_LINES[upper]];
  const idxMap = [2, 1, 0, 5, 4, 3];
  const idx = idxMap[movingLine - 1];
  lines[idx] = lines[idx] ? 0 : 1;
  const changedLower = LINES_TO_TRIGRAM[lines.slice(0, 3).join('')];
  const changedUpper = LINES_TO_TRIGRAM[lines.slice(3, 6).join('')];
  return { changedUpper, changedLower };
}

export function calcHuTrigrams(upper: string, lower: string) {
  const lines = [...TRIGRAM_LINES[lower], ...TRIGRAM_LINES[upper]];
  const huLower = LINES_TO_TRIGRAM[[lines[1], lines[0], lines[5]].join('')];
  const huUpper = LINES_TO_TRIGRAM[[lines[0], lines[5], lines[4]].join('')];
  return { huUpper, huLower };
}

export interface CalcItem {
  item: string;
  result: string;
  logic?: string;
  extra?: string;
}

export interface MeihuaResult {
  calcGroups: CalcItem[][];
  lunarDate: string;
  zodiac: string;
  ganZhi: string;
}

export function meihuaFromDate(dt: Date): MeihuaResult {
  const lunar = solarToLunar(dt);
  const yearBranch = getYearBranch(lunar.year);
  const hourBranch = getHourBranch(dt.getHours());
  const yearGanZhiInfo = getYearGanZhi(lunar.year);
  const termMonth = getTermMonth(dt);
  const monthGanZhi = getMonthGanZhi(yearGanZhiInfo.stemIndex, termMonth);
  const dayGanZhiInfo = getDayGanZhi(dt);
  const hourGanZhi = getHourGanZhi(dayGanZhiInfo.stemIndex, dt.getHours());
  const zodiac = ZODIAC[yearGanZhiInfo.text[1]] || '—';

  const yearNum = BRANCH_NUM[yearBranch];
  const hourNum = BRANCH_NUM[hourBranch];
  const upperSeed = yearNum + lunar.month + lunar.day;
  const lowerSeed = upperSeed + hourNum;
  const upperRem = upperSeed % 8;
  const lowerRem = lowerSeed % 8;
  const movingRawRem = lowerSeed % 6;

  const upper = trigramFromNumber(upperSeed);
  const lower = trigramFromNumber(lowerSeed);

  let moving = movingRawRem;
  if (moving === 0) moving = 6;

  const { changedUpper, changedLower } = calcChangedTrigrams(upper, lower, moving);
  const { huUpper, huLower } = calcHuTrigrams(upper, lower);
  const hexCode = (u: string, l: string) => TRIGRAM_LINES[u].join('') + TRIGRAM_LINES[l].join('');
  const originHex = `${HEXAGRAM_NAME[`${upper}-${lower}`]} ${HEXAGRAM_SYMBOL[`${upper}-${lower}`]} ${hexCode(upper, lower)}`;
  const changedHex = `${HEXAGRAM_NAME[`${changedUpper}-${changedLower}`]} ${HEXAGRAM_SYMBOL[`${changedUpper}-${changedLower}`]} ${hexCode(changedUpper, changedLower)}`;
  const huHex = `${HEXAGRAM_NAME[`${huUpper}-${huLower}`]} ${HEXAGRAM_SYMBOL[`${huUpper}-${huLower}`]} ${hexCode(huUpper, huLower)}`;
  const movingName = LINE_TO_NAME[moving];
  const calcGroups: CalcItem[][] = [
    [
      { item: '本卦', result: originHex },
      {
        item: '上卦',
        logic: `(${yearBranch}${yearNum}+${lunar.month}+${lunar.day})÷8=${Math.floor(upperSeed / 8)}余${upperRem}`,
        result: `${upper} ${TRIGRAM_SYMBOL[upper]} ${TRIGRAM_LINES[upper].join('')} ${TRIGRAM_WUXING[upper]}`
      },
      {
        item: '下卦',
        logic: `(${yearBranch}${yearNum}+${lunar.month}+${lunar.day}+${hourBranch}${hourNum})÷8=${Math.floor(lowerSeed / 8)}余${lowerRem}`,
        result: `${lower} ${TRIGRAM_SYMBOL[lower]} ${TRIGRAM_LINES[lower].join('')} ${TRIGRAM_WUXING[lower]}`
      }
    ],
    [
      { item: '互卦', result: huHex },
      { item: '上互卦', result: `${huUpper} ${TRIGRAM_SYMBOL[huUpper]} ${TRIGRAM_LINES[huUpper].join('')} ${TRIGRAM_WUXING[huUpper]}` },
      { item: '下互卦', result: `${huLower} ${TRIGRAM_SYMBOL[huLower]} ${TRIGRAM_LINES[huLower].join('')} ${TRIGRAM_WUXING[huLower]}` }
    ],
    [
      {
        item: '动爻',
        logic: `(${yearBranch}${yearNum}+${lunar.month}+${lunar.day}+${hourBranch}${hourNum})÷6=${Math.floor(lowerSeed / 6)}余${movingRawRem}`,
        result: movingName,
        extra: changedHex
      },
      { item: '上变卦', result: `${changedUpper} ${TRIGRAM_SYMBOL[changedUpper]} ${TRIGRAM_LINES[changedUpper].join('')} ${TRIGRAM_WUXING[changedUpper]}` },
      { item: '下变卦', result: `${changedLower} ${TRIGRAM_SYMBOL[changedLower]} ${TRIGRAM_LINES[changedLower].join('')} ${TRIGRAM_WUXING[changedLower]}` }
    ]
  ];

  return {
    calcGroups,
    lunarDate: `${lunar.year}年${lunar.isLeap ? '闰' : ''}${lunar.month}月${lunar.day}日`,
    zodiac: `${zodiac}年`,
    ganZhi: `${yearGanZhiInfo.text}年 ${monthGanZhi}月 ${dayGanZhiInfo.text}日 ${hourGanZhi}时`
  };
}

export function toDateTimeTextValue(dt: Date) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())} ${pad(dt.getHours())}:${pad(dt.getMinutes())}`;
}

export function parseDateText(v: string) {
  const text = (v || '').trim();
  if (!text) return null;
  const matched = text.match(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2})$/);
  if (!matched) return null;
  const year = Number(matched[1]);
  const month = Number(matched[2]);
  const day = Number(matched[3]);
  const hour = Number(matched[4]);
  const minute = Number(matched[5]);
  const dt = new Date(year, month - 1, day, hour, minute, 0);
  if (Number.isNaN(dt.getTime())) return null;
  return dt;
}
