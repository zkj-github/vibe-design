import { createStyles } from 'antd-style';
import { blue, gray } from '../design';

const useStyles = createStyles(({ prefixCls, css }) => {
  return {
    root: css`
      // 文字禁用颜色
      .${prefixCls}-checkbox-disabled + span {
        color: ${gray.palette[5]};
      }
      // √ 禁用颜色
      .${prefixCls}-checkbox-disabled .${prefixCls}-checkbox-inner:after {
        border-color: #fff;
      }

      // hover 样式
      .${prefixCls}-checkbox-wrapper:not(.${prefixCls}-checkbox-wrapper-disabled):hover
        .${prefixCls}-checkbox-inner {
        border-color: ${gray.palette[5]};
      }
      // group Hover 样式
      & :not(.${prefixCls}-checkbox-wrapper-disabled):hover .${prefixCls}-checkbox-inner {
        border-color: ${gray.palette[5]};
      }
      & .${prefixCls}-checkbox-indeterminate .${prefixCls}-checkbox-inner {
        background-color: var(--${prefixCls}-color-primary);
      }

      & .${prefixCls}-checkbox-indeterminate .${prefixCls}-checkbox-inner:after {
        top: 50%;
        inset-inline-start: 50%;
        width: 8px;
        height: 2px;
        background: #fff;
        transform: translate(-50%, -50%) scale(1);
        border: 0;
        opacity: 1;
        content: '';
      }

      & .${prefixCls}-checkbox-disabled .${prefixCls}-checkbox-inner {
        border-color: ${gray.palette[2]};
        background: #${gray.palette[0]};
      }

      // Group 勾选状态 | 禁用
      &
        .${prefixCls}-checkbox-wrapper-checked.${prefixCls}-checkbox-group-item
        .${prefixCls}-checkbox-disabled
        .${prefixCls}-checkbox-inner {
        border: none;
        background: ${blue.palette[3]};
      }

      // 普通勾选状态 | 禁用
      & .ant-checkbox-checked.${prefixCls}-checkbox-disabled .${prefixCls}-checkbox-inner {
        border: none;
        background: ${blue.palette[3]};
      }

      // 半勾选状态 | 禁用
      & .ant-checkbox-indeterminate.${prefixCls}-checkbox-disabled .${prefixCls}-checkbox-inner {
        border: none;
        background: ${blue.palette[3]};
      }
    `,
  };
});

export { useStyles };
