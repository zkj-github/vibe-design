import React from 'react';
import type { TimePickerProps } from 'antd';
import type { PickerRef } from '@rc-component/picker';
import { TimePicker as AntdTimePicker } from 'antd';
import { useStyles } from './style';

const InternalTime = React.forwardRef<PickerRef, TimePickerProps>((props, ref) => {
  const { classNames, ...restProps } = props;

  const { styles } = useStyles();

  return (
    <AntdTimePicker
      ref={ref}
      // @ts-ignore Antd 本身语法兼容性问题
      classNames={{ ...(styles as TimePickerProps['classNames']), ...classNames }}
      variant="filled"
      {...restProps}
    />
  );
});

export default InternalTime;
