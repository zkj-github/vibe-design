/** 信赖蓝 blue */
const bluePalette = [
  '#E8F4FF',
  '#DCE8FF',
  '#C6DAFF',
  '#9DBFFF',
  '#4D8CFF',
  '#1165FF',
  '#0B4AD2',
  '#0633A6',
  '#022079',
  '#00114D',
] as const;

/** 薄暮红 red */
const redPalette = [
  '#FFEBE8',
  '#FEDEE0',
  '#FDCCCE',
  '#FBA4A8',
  '#F85962',
  '#F5222D',
  '#CB1524',
  '#A10B1D',
  '#770415',
  '#4D000E',
] as const;

/** 极光绿 green */
const greenPalette = [
  '#EDFAE0',
  '#E5F6DD',
  '#D7F1CA',
  '#B1E498',
  '#7DD353',
  '#52C41A',
  '#3DA611',
  '#2B8809',
  '#1C6A04',
  '#0F4D00',
] as const;

/** 金盏黄 yellow */
const yellowPalette = [
  '#FEF7DD',
  '#FEF0D5',
  '#FEE6B8',
  '#FDDA95',
  '#FBC24F',
  '#FAAD14',
  '#CF870C',
  '#A36507',
  '#784502',
  '#4D2900',
] as const;

/** 未来紫 future purple */
const fPurplePalette = [
  '#F2E8FF',
  '#EAE2FF',
  '#E2D8FF',
  '#CBB9FF',
  '#A180FF',
  '#8155FF',
  '#5935D2',
  '#371CA6',
  '#1D0A79',
  '#0A004D',
] as const;

/** 温暖紫 warm purple */
const wPurplePalette = [
  '#F9E8FF',
  '#F3E2FF',
  '#EDD4FF',
  '#E4C0FF',
  '#CE8CFF',
  '#BD66FF',
  '#8E3FD2',
  '#6321A6',
  '#3F0C79',
  '#21004D',
] as const;

/** 中性灰 gray */
const grayPalette = [
  '#F8F9FC',
  '#F3F4F8',
  '#E9EBF2',
  '#DBDFEA',
  '#C7CCDB',
  '#BCC1CE', // 5
  '#A1A9B3',
  '#7B848F',
  '#4B5461',
  '#21262C',
] as const;

/** 透明度灰度 */
const tGrayPalette = [
  'rgba(15, 41, 115, 0.1)',
  'rgba(15, 41, 115, 0.04)',
  'rgba(15, 41, 115, 0.05)',
  'rgba(15, 41, 115, 0.1)',
  'rgba(15, 41, 115, 0.15)',
] as const;

/** 遮罩 */
export const tMask = {
  primary: 'rgba(33, 38, 44, 0.6)',
} as const;

export const blue = {
  palette: bluePalette,
  primary: bluePalette[5],
};

export const red = {
  palette: redPalette,
  primary: redPalette[5],
};

export const yellow = {
  palette: yellowPalette,
  primary: yellowPalette[5],
};
export const green = {
  palette: greenPalette,
  primary: greenPalette[5],
};

/** 来自ui的定义-未来紫 future purple */
export const fPurple = {
  palette: fPurplePalette,
  primary: fPurplePalette[5],
};

/** 来自ui的定义-温暖紫 warm purple */
export const wPurple = {
  palette: wPurplePalette,
  primary: wPurplePalette[5],
};

export const gray = {
  palette: grayPalette,
  textPrimary: grayPalette[9],
};

export const tGray = {
  palette: tGrayPalette,
};
/** 统一的禁用纹理背景 */
export const tGradient =
  'repeating-linear-gradient(45deg, rgba(219, 223, 234, 0.4) -0.5px, rgba(219, 223, 234, 0.4) 1.5px, transparent 1.8px, transparent 8px)';
