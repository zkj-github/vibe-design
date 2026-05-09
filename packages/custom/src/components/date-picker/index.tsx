import { DatePicker as AntdDatePicker } from 'antd';
import InternalDatePicker from './date';
import InternalRangePicker from './range';

const DatePicker = InternalDatePicker as unknown as typeof AntdDatePicker;

DatePicker.generatePicker = AntdDatePicker.generatePicker;
DatePicker.RangePicker = InternalRangePicker;
DatePicker.WeekPicker = AntdDatePicker.WeekPicker;
DatePicker.MonthPicker = AntdDatePicker.MonthPicker;
DatePicker.YearPicker = AntdDatePicker.YearPicker;
DatePicker.TimePicker = AntdDatePicker.TimePicker;
DatePicker.QuarterPicker = AntdDatePicker.QuarterPicker;

export type { DatePickerProps } from 'antd';
export default DatePicker;
