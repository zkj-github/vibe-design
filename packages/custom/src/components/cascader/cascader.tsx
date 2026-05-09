import type { CascaderProps } from 'antd';
import { Cascader as ACascader } from 'antd';
import { useStyles } from './style';
import React from 'react';
import type { CascaderAutoProps, CascaderRef, DefaultOptionType } from 'antd/es/cascader';

const InternalCascader = React.forwardRef<CascaderRef, CascaderProps<any>>((props, ref) => {
  const { classNames, ...resetProps } = props;
  const { styles } = useStyles();

  return (
    <ACascader
      ref={ref}
      variant="filled"
      classNames={{
        ...(styles as CascaderProps['classNames']),
        ...classNames,
      }}
      {...resetProps}
    />
  );
}) as unknown as <
  OptionType extends DefaultOptionType = DefaultOptionType,
  ValueField extends keyof OptionType = keyof OptionType,
>(
  props: React.PropsWithChildren<CascaderAutoProps<OptionType, ValueField>> &
    React.RefAttributes<CascaderRef>,
) => React.ReactElement;

export default InternalCascader;
