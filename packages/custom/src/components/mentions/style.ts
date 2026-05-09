import { createStyles } from 'antd-style';

/* 基础样式，模拟选择框 */
export const useStyles = createStyles(({ css, prefixCls, token }) => {
  return {
    root: css`
      // token 没有覆盖 antd bug
      &.${prefixCls}-mentions .${prefixCls}-mentions-suffix .${prefixCls}-mentions-clear-icon {
        color: ${token.colorTextQuaternary};
        &:hover {
          color: rgba(0, 0, 0, 0.45);
        }
      }
    `,
  };
});
