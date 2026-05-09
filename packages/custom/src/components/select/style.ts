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
    popup: css`
      padding: 0px;

      .rc-virtual-list-holder-inner {
        margin: 6px 0px;
      }
      /*  禁用原本的勾选状态 */
      &.${prefixCls}-select-dropdown .${prefixCls}-select-item-option-state {
        display: none;
      }
    `,
  };
});
