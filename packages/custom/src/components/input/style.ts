import { createStyles } from 'antd-style';
import { tGradient, tGray } from '../design/color';

/* 基础样式，模拟选择框 */
export const useStyles = createStyles(({ css, prefixCls }) => {
  return {
    root: css`
      &.${prefixCls}-input-disabled {
        border: none;
        /* 斜纹背景核心 */
        background-image: ${tGradient};
      }

      &.${prefixCls}-input-search {
        .${prefixCls}-input-search-btn-filled {
          background-color: ${tGray.palette[2]};
        }
        .${prefixCls}-input-disabled {
          border: none;
          /* 斜纹背景核心 */
          background-image: ${tGradient};
        }
      }
    `,
  };
});
