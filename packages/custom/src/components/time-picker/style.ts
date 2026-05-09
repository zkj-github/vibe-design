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
