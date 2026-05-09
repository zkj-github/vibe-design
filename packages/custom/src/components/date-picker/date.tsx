import React from 'react';
import type { PickerRef } from '@rc-component/picker';
import type { DatePickerProps } from 'antd';
import { DatePicker as AntdDatePicker } from 'antd';
import { useStyles } from './style';

const InternalDatePicker = React.forwardRef<PickerRef, DatePickerProps>((props, ref) => {
  const { classNames, ...restProps } = props;

  const { styles } = useStyles();

  return (
    <AntdDatePicker
      ref={ref}
      // @ts-ignore Antd 本身语法兼容性问题
      classNames={{ ...styles, ...classNames }}
      variant="filled"
      {...restProps}
    />
  );
});

export default InternalDatePicker;
