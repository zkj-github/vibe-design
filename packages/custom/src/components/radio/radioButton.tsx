import React from 'react';
import { Radio as AntdRadio } from 'antd';
import type { RadioRef } from 'antd/es/radio';
import type { RadioButtonProps } from 'antd/es/radio/radioButton';
import { useButtonStyles } from './style';

const InternalButton = React.forwardRef<RadioRef, RadioButtonProps>((props, ref) => {
  const { className, ...restProps } = props;

  const { styles, cx } = useButtonStyles();

  return <AntdRadio.Button ref={ref} className={cx(styles.root, className)} {...restProps} />;
});

export default InternalButton;
