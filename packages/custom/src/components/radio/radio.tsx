import React from 'react';
import { Radio as AntdRadio } from 'antd';
import { useStyles } from './style';
import type { RadioProps } from 'antd';
import type { RadioRef } from 'antd/es/radio';

const InternalRadio = React.forwardRef<RadioRef, RadioProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();
  return <AntdRadio ref={ref} classNames={{ ...styles, ...classNames }} {...restProps} />;
});

export default InternalRadio;
