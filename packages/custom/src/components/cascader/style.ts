import { createStyles } from 'antd-style';
import { tGradient } from '../design/color';

/* 基础样式，模拟选择框 */
export const useStyles = createStyles(({ css, prefixCls }) => {
  return {
    root: css`
      &.${prefixCls}-select-disabled {
        border: none;
        /* 斜纹背景核心 */
        background-image: ${tGradient};
      }
      /* token冲突，自定义选中背景颜色 */
      &.${prefixCls}-select-multiple
        .${prefixCls}-select-content
        .${prefixCls}-select-selection-item {
        background-color: #ffffff;
      }
    `,
    item: css`
      &&& {
        border-radius: 4px;
      }
    `,
  };
});
