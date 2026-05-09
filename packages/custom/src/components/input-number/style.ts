import { createStyles } from 'antd-style';
import { tGradient } from '../design/color';

/* 基础样式，模拟选择框 */
export const useStyles = createStyles(({ css, prefixCls }) => {
  return {
    root: css`
      &.${prefixCls}-input-number-disabled {
        border: none;
        /* 斜纹背景核心 */
        background-image: ${tGradient};
      }
    `,
  };
});
