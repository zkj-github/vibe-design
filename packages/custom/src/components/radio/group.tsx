import React from 'react';
import type { RadioGroupProps } from 'antd';
import { Radio as AntdRadio } from 'antd';
import { useGroupStyles } from './style';

const InternalGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>((props, ref) => {
  const { className, ...restProps } = props;

  const { styles, cx } = useGroupStyles();

  return <AntdRadio.Group ref={ref} className={cx(styles.root, className)} {...restProps} />;
});

export default InternalGroup;
