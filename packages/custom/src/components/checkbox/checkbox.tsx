import React from 'react';
import { Checkbox as AntdCheckbox } from 'antd';
import type { CheckboxProps, CheckboxRef } from 'antd';
import { useStyles } from './style';

const InternalCheckbox = React.forwardRef<CheckboxRef, CheckboxProps>((props, ref) => {
  const { classNames, ...restProps } = props;

  const { styles } = useStyles();

  return <AntdCheckbox ref={ref} classNames={{ ...styles, ...classNames }} {...restProps} />;
});

export default InternalCheckbox;
