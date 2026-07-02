export interface DiZhi {
  name: string;
  order: number;
  pinyin: string;
  yinYang: string;
  wuXing: string;
  zodiac: string;
  direction: string;
  season: string;
  hour: string;
}

export const DI_ZHI: DiZhi[] = [
  { name: '子', order: 1, pinyin: 'zǐ', yinYang: '阳', wuXing: '水', zodiac: '鼠', direction: '北方', season: '冬季（仲冬）', hour: '23:00 - 01:00' },
  { name: '丑', order: 2, pinyin: 'chǒu', yinYang: '阴', wuXing: '土', zodiac: '牛', direction: '东北', season: '冬季末（季冬）', hour: '01:00 - 03:00' },
  { name: '寅', order: 3, pinyin: 'yín', yinYang: '阳', wuXing: '木', zodiac: '虎', direction: '东北', season: '春季（孟春）', hour: '03:00 - 05:00' },
  { name: '卯', order: 4, pinyin: 'mǎo', yinYang: '阴', wuXing: '木', zodiac: '兔', direction: '东方', season: '春季（仲春）', hour: '05:00 - 07:00' },
  { name: '辰', order: 5, pinyin: 'chén', yinYang: '阳', wuXing: '土', zodiac: '龙', direction: '东南', season: '春季末（季春）', hour: '07:00 - 09:00' },
  { name: '巳', order: 6, pinyin: 'sì', yinYang: '阴', wuXing: '火', zodiac: '蛇', direction: '东南', season: '夏季（孟夏）', hour: '09:00 - 11:00' },
  { name: '午', order: 7, pinyin: 'wǔ', yinYang: '阳', wuXing: '火', zodiac: '马', direction: '南方', season: '夏季（仲夏）', hour: '11:00 - 13:00' },
  { name: '未', order: 8, pinyin: 'wèi', yinYang: '阴', wuXing: '土', zodiac: '羊', direction: '西南', season: '夏季末（季夏）', hour: '13:00 - 15:00' },
  { name: '申', order: 9, pinyin: 'shēn', yinYang: '阳', wuXing: '金', zodiac: '猴', direction: '西南', season: '秋季（孟秋）', hour: '15:00 - 17:00' },
  { name: '酉', order: 10, pinyin: 'yǒu', yinYang: '阴', wuXing: '金', zodiac: '鸡', direction: '西方', season: '秋季（仲秋）', hour: '17:00 - 19:00' },
  { name: '戌', order: 11, pinyin: 'xū', yinYang: '阳', wuXing: '土', zodiac: '狗', direction: '西北', season: '秋季末（季秋）', hour: '19:00 - 21:00' },
  { name: '亥', order: 12, pinyin: 'hài', yinYang: '阴', wuXing: '水', zodiac: '猪', direction: '西北', season: '冬季（孟冬）', hour: '21:00 - 23:00' },
];
