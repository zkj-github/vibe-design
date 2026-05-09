import type { InputRef } from 'antd';
import { Input as AntdInput } from 'antd';
import type { InputProps } from './types';
import { useStyles } from './style';
import { forwardRef } from 'react';
import type { SearchProps } from 'antd/es/input';

const InputSearch = forwardRef<InputRef, SearchProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdInput.Search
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
