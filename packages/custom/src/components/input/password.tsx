import type { InputRef } from 'antd';
import { Input as AntdInput } from 'antd';
import type { InputProps } from './types';
import { useStyles } from './style';
import { forwardRef } from 'react';
import type { PasswordProps } from 'antd/es/input';

const InputSearch = forwardRef<InputRef, PasswordProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdInput.Password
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

export default InputSearch;
