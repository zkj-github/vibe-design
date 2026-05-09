import type { InputNumberProps } from 'antd';
import { InputNumber as AntdInputNumber } from 'antd';
import React from 'react';
import type { ValueType, InputNumberRef as RcInputNumberRef } from '@rc-component/input-number';
import { useStyles } from './style';

type InternalInputNumberProps = InputNumberProps & {
  prefixCls: string;
};

const InternalInputNumber = React.forwardRef<RcInputNumberRef, InternalInputNumberProps>(
  (props, ref) => {
    const { classNames, ...resetProps } = props;
    const { styles } = useStyles();
    return (
      <AntdInputNumber
        ref={ref}
        variant="filled"
        classNames={{
          ...(styles as InternalInputNumberProps['classNames']),
          ...classNames,
        }}
        {...resetProps}
      />
    );
  },
) as unknown as <T extends ValueType = ValueType>(
  props: React.PropsWithChildren<InputNumberProps<T>> & React.RefAttributes<RcInputNumberRef>,
) => React.ReactElement;

export default InternalInputNumber;
