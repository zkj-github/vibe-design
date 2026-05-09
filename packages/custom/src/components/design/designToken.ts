import type { ConfigProvider } from 'antd';
import type { ComponentProps } from 'react';
import { blue, fPurple, gray, green, red, tGray, yellow } from './color';
import { tPadding } from './size';

const designToken: ComponentProps<typeof ConfigProvider>['theme'] = {
  token: {
    //字体
    fontFamily:
      "Arial, Helvetica, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue'",

    // 主题色
    colorPrimary: blue.primary,
    colorPrimaryActive: blue.palette[6],
    colorPrimaryHover: blue.palette[4],
    colorPrimaryBg: blue.palette[0],
    colorPrimaryBgHover: blue.palette[1],
    colorPrimaryBorder: blue.palette[3],

    // Success相关
    colorSuccess: green.primary,
    colorSuccessActive: green.palette[6],
    colorSuccessHover: green.palette[4],
    colorSuccessBg: green.palette[0],
    colorSuccessBgHover: green.palette[1],
    colorSuccessBorder: green.palette[3],
    //Warning相关
    colorWarning: yellow.primary,
    colorWarningActive: yellow.palette[6],
    colorWarningHover: yellow.palette[4],
    colorWarningBg: yellow.palette[0],
    colorWarningBgHover: yellow.palette[1],
    colorWarningBorder: yellow.palette[3],
    //Error相关
    colorError: red.primary,
    colorErrorActive: red.palette[6],
    colorErrorHover: red.palette[4],
    colorErrorBg: red.palette[0],
    colorErrorBgHover: red.palette[1],
    colorErrorBgActive: red.palette[2],
    colorErrorBorder: red.palette[3],

    // Fill 变体组件
    colorFillSecondary: tGray.palette[0],
    // fill-hover
    colorFillTertiary: tGray.palette[2],

    // 分割线的颜色
    colorSplit: gray.palette[2],

    //指定颜色
    red: red.primary,
    blue: blue.primary,
    purple: fPurple.primary,
    green: green.primary,
    yellow: yellow.primary,

    // 元素的小内间距
    paddingSM: tPadding.paddingSM,
    // 元素的特小内间距
    paddingXS: tPadding.paddingXS,
  },
  components: {
    Button: {
      // default
      defaultBg: tGray.palette[2],
      defaultHoverBg: tGray.palette[0],
      defaultActiveBg: tGray.palette[4],
      // link
      colorLink: blue.palette[5],
      colorLinkHover: blue.palette[4],
      colorLinkActive: blue.palette[6],
      paddingInline: 12,
    },
    Slider: {
      colorPrimaryBorderHover: blue.palette[4],
      dotBorderColor: blue.primary,
      dotActiveBorderColor: blue.palette[4],
      handleColor: blue.primary,
      handleActiveColor: blue.palette[4],
      trackBg: blue.primary,
      trackHoverBg: blue.palette[4],
    },
    Switch: {
      trackHeight: 24,
      handleSize: 16,
      handleSizeSM: 10,
      trackPadding: 4,
      colorTextQuaternary: gray.palette[5],
      colorTextTertiary: gray.palette[4],
    },
    Select: {
      optionSelectedBg: tGray.palette[2],
      optionActiveBg: tGray.palette[1],
      colorBgContainer: tGray.palette[2],
      activeOutlineColor: tGray.palette[2],
      borderRadiusSM: 0,
    },
    TreeSelect: {
      nodeSelectedBg: tGray.palette[2],
      nodeHoverBg: tGray.palette[1],
      controlOutline: tGray.palette[2],
      fontWeightStrong: 500,
    },
    Cascader: {
      optionSelectedBg: tGray.palette[2],
      controlItemBgHover: tGray.palette[1],
      controlOutline: tGray.palette[2],
      menuPadding: 0,
      borderRadiusSM: 0,
      optionSelectedFontWeight: 500,
    },
    Checkbox: {
      colorBorder: gray.palette[4],
      colorBgContainerDisabled: gray.palette[1],
    },
    Radio: {
      dotColorDisabled: '#ffffff',
      colorBorder: gray.palette[4],
      colorPrimaryBorder: gray.palette[5],
      colorTextDisabled: gray.palette[5],
      // 按钮背景色
      buttonCheckedBg: blue.palette[1],
      // 未选中按钮禁用背景色
      colorBgContainerDisabled: gray.palette[1],
      // 选中按钮禁用背景色
      buttonCheckedBgDisabled: blue.palette[1],
      // 选中按钮禁用文本色
      buttonCheckedColorDisabled: blue.palette[3],
    },
    Input: {
      activeBg: tGray.palette[2],
    },
    InputNumber: {
      activeBg: tGray.palette[2],
      filledHandleBg: tGray.palette[1],
      handleActiveBg: tGray.palette[2],
      handleBg: tGray.palette[2],
    },
    Mentions: {
      activeBg: tGray.palette[2],
      colorIcon: gray.palette[7],
    },
    DatePicker: {
      activeBg: tGray.palette[2],
      controlItemBgActive: tGray.palette[0],
      marginXXS: 0,
      borderRadiusSM: 0,
    },
    Message: {
      contentPadding: '9px 16px',
    },
    Divider: {
      textPaddingInline: '10px 16px',
    },
    Space: {
      colorBorder: 'transparent',
    },
    Badge: {
      colorBorderBg: '#ffffff',
    },
    Avatar: {
      colorTextPlaceholder: blue.palette[1],
      colorTextLightSolid: blue.palette[5],
    },
    Table: {
      headerColor: gray.palette[7],
      fontWeightStrong: 500,
      headerBg: gray.palette[0],
      headerSortActiveBg: gray.palette[1],
      headerSortHoverBg: gray.palette[2],
      fixedHeaderSortActiveBg: gray.palette[1],
      bodySortBg: gray.palette[1],
      rowHoverBg: gray.palette[0],
      rowSelectedBg: gray.palette[1],
      rowSelectedHoverBg: gray.palette[2],
      rowExpandedBg: gray.palette[1],
    },
    Tabs: {
      inkBarColor: gray.palette[9],
      itemActiveColor: gray.palette[7],
      itemHoverColor: gray.palette[8],
      itemSelectedColor: gray.palette[9],
      itemColor: gray.palette[8],
      colorTextSecondary: gray.palette[8],
      colorTextTertiary: gray.palette[7],
    },
  },
};

export default designToken;
