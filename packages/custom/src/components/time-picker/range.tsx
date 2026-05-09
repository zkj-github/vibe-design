import React from 'react';
import type { TimeRangePickerProps } from 'antd';
import type { PickerRef } from '@rc-component/picker';
import { TimePicker as AntdTimePicker } from 'antd';
import { useStyles } from './style';
const InternalRangePicker = React.forwardRef<PickerRef, TimeRangePickerProps>((props, ref) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdTimePicker.RangePicker
      ref={ref}
      // @ts-ignore Antd 本身语法兼容性问题
      classNames={{ ...(styles as TimeRangePickerProps['classNames']), ...classNames }}
      variant="filled"
      {...restProps}
    />
  );
});

export default InternalRangePicker;
