import type { ButtonProps } from './type';
import { createStyles } from 'antd-style';
import { red, blue, gray, tGray } from '../design';

const useStyles = createStyles(({ prefixCls, css }, props: ButtonProps) => {
  const { type, disabled, danger, ghost, color } = props;

  // 基础样式名称
  const baseClass = `&.${prefixCls}-btn:not(:disabled):not(.${prefixCls}-btn-disabled)`;

  // 基础按钮样式
  const baseStyles = css`
    &&&&&&.${prefixCls}-btn {
      border-width: 0px;
      box-shadow: none;
    }
  `;

  // 所有按钮样式的配置中心
  const buttonStyles = {
    // 禁用状态样式
    disabled: {
      primary: {
        danger: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            background-color: ${red.palette[3]};
            color: #ffffff;
          }
        `,
        normal: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            background-color: ${blue.palette[3]};
            color: #ffffff;
          }
        `,
      },
      text: {
        danger: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${red.palette[3]};
          }
        `,
        normal: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${gray.palette[5]};
          }
        `,
      },
      link: {
        danger: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${red.palette[3]};
          }
        `,
        normal: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${blue.palette[3]};
          }
        `,
      },
      linkButton: {
        danger: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${red.palette[3]};
          }
        `,
        normal: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            color: ${gray.palette[5]};
          }
        `,
      },
      ghost: css`
        ${baseStyles}
      `,
      default: {
        danger: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            background-color: ${red.palette[0]};
            color: ${red.palette[3]};
          }
        `,
        normal: css`
          ${baseStyles}
          &.${prefixCls}-btn {
            background-color: ${tGray.palette[2]};
            color: ${gray.palette[5]};
          }
        `,
      },
    },

    // 危险状态样式
    danger: {
      default: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          background-color: ${red.palette[0]};
          color: ${red.palette[5]};
        }
        ${baseClass}:hover {
          color: ${red.palette[5]};
          background-color: ${red.palette[1]};
        }
        ${baseClass}:active {
          color: ${red.palette[5]};
          background-color: ${red.palette[2]};
        }
      `,
      text: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${red.palette[5]};
        }
        ${baseClass}:hover {
          color: ${red.palette[5]};
          background-color: ${red.palette[1]};
        }
        ${baseClass}:active {
          color: ${red.palette[5]};
          background-color: ${red.palette[2]};
        }
      `,
      link: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${red.palette[5]};
        }
        ${baseClass}:hover {
          color: ${red.palette[4]};
        }
        ${baseClass}:active {
          color: ${red.palette[6]};
        }
      `,
    },

    // 普通状态样式
    normal: {
      default: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${gray.palette[9]};
          background-color: ${tGray.palette[2]};
        }
        ${baseClass}:hover {
          color: ${gray.palette[9]};
          background-color: ${tGray.palette[0]};
        }
        ${baseClass}:active {
          color: ${gray.palette[9]};
          background-color: ${tGray.palette[4]};
        }
      `,
      text: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${gray.palette[9]};
        }
        ${baseClass}:hover {
          color: ${gray.palette[9]};
          background-color: ${tGray.palette[0]};
        }
        ${baseClass}:active {
          color: ${gray.palette[9]};
          background-color: ${tGray.palette[4]};
        }
      `,
      linkButton: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${blue.palette[5]};
        }
        ${baseClass}:hover {
          background-color: ${blue.palette[1]};
          color: ${blue.palette[5]};
        }
        ${baseClass}:active {
          background-color: ${blue.palette[2]};
          color: ${blue.palette[5]};
        }
      `,
      link: css`
        ${baseStyles}
        &.${prefixCls}-btn {
          color: ${blue.palette[5]};
        }
      `,
    },
  };

  // 1. 处理禁用状态
  if (disabled) {
    if (type === 'primary') {
      return {
        root: danger ? buttonStyles.disabled.primary.danger : buttonStyles.disabled.primary.normal,
      };
    }
    if (type === 'text') {
      return {
        root: danger ? buttonStyles.disabled.text.danger : buttonStyles.disabled.text.normal,
      };
    }
    if (type === 'link') {
      return {
        root: danger ? buttonStyles.disabled.link.danger : buttonStyles.disabled.link.normal,
      };
    }
    if (type === 'linkButton') {
      return {
        root: danger
          ? buttonStyles.disabled.linkButton.danger
          : buttonStyles.disabled.linkButton.normal,
      };
    }
    if (ghost) {
      return { root: buttonStyles.disabled.ghost };
    }
    return {
      root: danger ? buttonStyles.disabled.default.danger : buttonStyles.disabled.default.normal,
    };
  }

  // 2. 处理危险状态
  if (danger) {
    const style = buttonStyles.danger[type as keyof typeof buttonStyles.danger];
    return { root: style || baseStyles };
  }

  // 3. 处理普通状态
  // 注意：这里需要处理 color 属性
  // 根据原始代码逻辑，只有当没有 type 且没有 color 时，才使用默认样式
  if (type === 'default' || (!type && !color)) {
    return { root: buttonStyles.normal.default };
  }
  const normalStyle = buttonStyles.normal[type as keyof typeof buttonStyles.normal];
  return { root: normalStyle };
});

export { useStyles };
