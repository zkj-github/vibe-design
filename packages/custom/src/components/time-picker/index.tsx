import type { TimePicker as AntdTimePiker } from 'antd';
import InternalTime from './time';
import RangePicker from './range';

const TimePicker = InternalTime as typeof InternalTime & {
  RangePicker: typeof AntdTimePiker.RangePicker;
};

TimePicker.RangePicker = RangePicker;

export type { TimePickerProps, TimeRangePickerProps } from 'antd';
export default TimePicker;
