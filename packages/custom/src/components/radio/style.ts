import { createStyles } from 'antd-style';
import { blue, gray, tGray } from '../design';

const useStyles = createStyles(({ prefixCls, css }) => {
  return {
    root: css`
      // hover 边框颜色
      &.${prefixCls}-radio-wrapper:hover .${prefixCls}-radio-inner {
        border-color: ${gray.palette[5]};
      }
      // 禁用 无勾选
      &.${prefixCls}-radio-wrapper .${prefixCls}-radio-disabled .${prefixCls}-radio-inner {
        background-color: ${gray.palette[0]};
        border-color: ${gray.palette[2]};
      }
      // 禁用 有勾选
      & .${prefixCls}-radio-checked.${prefixCls}-radio-disabled .${prefixCls}-radio-inner {
        background-color: ${blue.palette[3]} !important;
        border: none;
      }
    `,
  };
});

const useGroupStyles = createStyles(({ prefixCls, css }) => {
  return {
    root: css`
      // hover 边框颜色
      & .${prefixCls}-radio-wrapper:hover .${prefixCls}-radio-inner {
        border-color: ${gray.palette[5]};
      }
      // 禁用 无勾选
      & .${prefixCls}-radio-wrapper .${prefixCls}-radio-disabled .${prefixCls}-radio-inner {
        background-color: ${gray.palette[0]};
        border-color: ${gray.palette[2]};
      }
      // 禁用 有勾选
      & .${prefixCls}-radio-checked.${prefixCls}-radio-disabled .${prefixCls}-radio-inner {
        background-color: ${blue.palette[3]} !important;
        border: none;
      }

      // button 样式
      & .ant-radio-button-wrapper {
        background: ${tGray.palette[2]};
        border: 1px solid transparent;
      }
      // hover 样式
      &
        .${prefixCls}-radio-button-wrapper:not(.${prefixCls}-radio-button-wrapper-disabled):not(
          .${prefixCls}-radio-button-wrapper-checked
        ):hover {
        color: rgba(0, 0, 0, 0.88);
        background: ${tGray.palette[0]};
      }
      // 选中样式
      &
        .${prefixCls}-radio-button-wrapper-checked:not(.${prefixCls}-radio-button-wrapper-disabled) {
        background: ${blue.palette[0]};
        border-inline-start: 1px solid ${blue.palette[5]};
        border: 1px solid ${blue.palette[5]};
      }
      // 禁用 & 选中
      & .${prefixCls}-radio-button-wrapper-disabled.${prefixCls}-radio-button-wrapper-checked {
        border-inline-start: 1px solid ${blue.palette[3]};
        border: 1px solid ${blue.palette[3]};
      }
      // 禁用 & 未选中 hover
      &
        .${prefixCls}-radio-button-wrapper-disabled:not(.${prefixCls}-radio-button-wrapper-checked):hover {
        border: 1px solid transparent;
      }
    `,
  };
});

const useButtonStyles = createStyles(({ prefixCls, css }) => {
  return {
    root: css`
      background: ${tGray.palette[2]};
      border: 1px solid transparent;
      // 首行边框样式移除
      &&.${prefixCls}-radio-button-wrapper:first-child {
        border-inline-start: 1px solid transparent;
      }
      // hover 样式
      &&.${prefixCls}-radio-button-wrapper:not(.${prefixCls}-radio-button-wrapper-disabled):not(
          .${prefixCls}-radio-button-wrapper-checked
        ):hover {
        color: rgba(0, 0, 0, 0.88);
        background: ${tGray.palette[0]};
      }
      // 选中样式
      &&.${prefixCls}-radio-button-wrapper-checked:not(.${prefixCls}-radio-button-wrapper-disabled) {
        background: ${blue.palette[0]};
        border-inline-start: 1px solid ${blue.palette[5]};
        border: 1px solid ${blue.palette[5]};
      }
      // 禁用 & 选中
      &&.${prefixCls}-radio-button-wrapper-disabled.${prefixCls}-radio-button-wrapper-checked {
        border-inline-start: 1px solid ${blue.palette[3]};
        border: 1px solid ${blue.palette[3]};
      }
      // 禁用 & 未选中 hover
      &&.${prefixCls}-radio-button-wrapper-disabled:not(.${prefixCls}-radio-button-wrapper-checked):hover {
        border: 1px solid transparent;
      }
    `,
  };
});

export { useStyles, useGroupStyles, useButtonStyles };
