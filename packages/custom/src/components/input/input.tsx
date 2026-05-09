import type { InputProps, InputRef } from 'antd';
import { Input as AntdInput } from 'antd';
import { useStyles } from './style';
import { forwardRef } from 'react';

const Input = forwardRef<InputRef, InputProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdInput
      ref={ref}
      variant="filled"
      classNames={{
        ...(styles as InputProps['classNames']),
        ...classNames,
      }}
      {...restProps}
    />
  );
});

export default Input;
