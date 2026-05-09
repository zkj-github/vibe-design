import { createStyles } from 'antd-style';
import { tGradient } from '../design/color';
/* 基础样式，模拟选择框 */
export const useStyles = createStyles(({ css, prefixCls }) => {
  return {
    root: css`
      &.${prefixCls}-select-disabled {
        border: none;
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
    popup: css`
      /*  禁用原本的勾选状态 */
      &.${prefixCls}-tree-select-dropdown
        .${prefixCls}-select-tree
        .${prefixCls}-select-tree-switcher {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `,
  };
});
