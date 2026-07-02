export interface TianGan {
  name: string;
  order: number;
  pinyin: string;
  yinYang: string;
  wuXing: string;
  direction: string;
}

export const TIAN_GAN: TianGan[] = [
  { name: '甲', order: 1, pinyin: 'jiǎ', yinYang: '阳', wuXing: '木', direction: '东方' },
  { name: '乙', order: 2, pinyin: 'yǐ', yinYang: '阴', wuXing: '木', direction: '东方' },
  { name: '丙', order: 3, pinyin: 'bǐng', yinYang: '阳', wuXing: '火', direction: '南方' },
  { name: '丁', order: 4, pinyin: 'dīng', yinYang: '阴', wuXing: '火', direction: '南方' },
  { name: '戊', order: 5, pinyin: 'wù', yinYang: '阳', wuXing: '土', direction: '中央' },
  { name: '己', order: 6, pinyin: 'jǐ', yinYang: '阴', wuXing: '土', direction: '中央' },
  { name: '庚', order: 7, pinyin: 'gēng', yinYang: '阳', wuXing: '金', direction: '西方' },
  { name: '辛', order: 8, pinyin: 'xīn', yinYang: '阴', wuXing: '金', direction: '西方' },
  { name: '壬', order: 9, pinyin: 'rén', yinYang: '阳', wuXing: '水', direction: '北方' },
  { name: '癸', order: 10, pinyin: 'guǐ', yinYang: '阴', wuXing: '水', direction: '北方' },
];
