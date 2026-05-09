import { createStyles } from 'antd-style';

export const usePopconfirmStyles = createStyles((info) => {
  const { prefixCls: ant, css } = info;

  return {
    container: css`
      font-size: 14px;

      .${ant}-popconfirm-inner-content .${ant}-popconfirm-message-icon .${ant}icon {
        font-size: 14px;
        color: #006eff;
      }
    `,
  };
});

export const useWrapperStyles = createStyles((info) => {
  const { prefixCls: ant, css } = info;

  return {
    root: css`
      box-sizing: border-box;
      border: 1px solid #e6e8eb;
      box-shadow: 0px 3px 8px 0px rgba(0, 0, 0, 0.08);
      border-radius: 2px;

      &.${ant}-dropdown .${ant}-dropdown-menu .${ant}-dropdown-menu-item {
        padding: 4px 10px;
      }

      &.ant-dropdown .ant-dropdown-menu .ant-dropdown-menu-item-icon {
        font-size: 14px;
      }
    `,

    itemIcon: css`
      &.${ant}icon.${ant}icon-smile.${ant}-dropdown-menu-item-icon {
        font-size: 14px;
        margin-inline-end: 4px;
      }
    `,
  };
});
