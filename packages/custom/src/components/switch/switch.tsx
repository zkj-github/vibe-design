import { createStyles } from 'antd-style';
import type { SwitchProps } from 'antd';
import { Switch as AntdSwitch } from 'antd';
import { gray } from '../design';

const useStyle = createStyles(({ css, prefixCls }) => ({
  root: css`
    &.${prefixCls}-switch.${prefixCls}-switch-disabled {
      cursor: not-allowed;
      background: ${gray.palette[1]};
      opacity: 1;
    }

    &.${prefixCls}-switch.${prefixCls}-switch-small .${prefixCls}-switch-handle {
      top: 3px;
    }
  `,
}));

const Switch = (props: SwitchProps) => {
  const { classNames } = props;
  const { styles } = useStyle();
  return (
    <AntdSwitch
      {...props}
      classNames={{
        ...(styles as SwitchProps['classNames']),
        ...classNames,
      }}
    />
  );
};

export default Switch as typeof AntdSwitch;
