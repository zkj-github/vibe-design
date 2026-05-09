import { Input as AntdInput } from 'antd';
import type { InputProps } from './types';
import { useStyles } from './style';
import { forwardRef } from 'react';
import type { TextAreaProps } from 'antd/es/input';
import type { TextAreaRef } from 'antd/es/input/TextArea';

const InputSearch = forwardRef<TextAreaRef, TextAreaProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdInput.TextArea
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
