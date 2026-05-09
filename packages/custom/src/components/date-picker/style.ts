import { createStyles } from 'antd-style';
import { tGradient } from '../design';

const useStyles = createStyles(({ prefixCls, css }) => {
  return {
    root: css`
      &.${prefixCls}-picker-disabled {
        border: none;
        /* 斜纹背景核心 */
        background-image: ${tGradient};
      }

      // 多选圆角
      &.${prefixCls}-picker.${prefixCls}-picker-multiple
        .${prefixCls}-picker-selection-overflow
        .${prefixCls}-picker-selection-item {
        border-radius: 4px;
      }
    `,
    popup: css`
      &.${prefixCls}-picker-dropdown
        .${prefixCls}-picker-time-panel-column
        > li.${prefixCls}-picker-time-panel-cell
        .${prefixCls}-picker-time-panel-cell-inner {
        padding-inline-start: 18px;
      }
    `,
  };
});

export { useStyles };
