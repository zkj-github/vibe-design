import React from 'react';
import type { TimeRangePickerProps } from 'antd';
import type { PickerRef, RangePickerProps } from '@rc-component/picker';
import { DatePicker as AntdDatePicker } from 'antd';
import { useStyles } from './style';

const InternalRangePicker = React.forwardRef<PickerRef, RangePickerProps<any>>((props, ref) => {
  const { classNames, locale, placement, ...restProps } = props;
  const { styles } = useStyles();

  return (
    <AntdDatePicker.RangePicker
      ref={ref}
      // @ts-ignore Antd 本身语法兼容性问题
      classNames={{ ...(styles as TimeRangePickerProps['classNames']), ...classNames }}
      locale={locale as any}
      placement={placement as any}
      variant="filled"
      {...restProps}
    />
  );
}) as unknown as typeof AntdDatePicker.RangePicker;

export default InternalRangePicker;
