import type { DatePickerProps } from '@vibe-design/react';
import { isArray, isFunction, isNil, isString } from 'lodash-es';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';

export const FORMATE_TYPE = {
  date: 'YYYY-MM-DD',
  dateTime: 'YYYY-MM-DD HH:mm:ss',
  time: 'HH:mm:ss',
};

/**
 * 时间格式化
 * @param date 时间
 * @param format 格式化
 * @returns
 */
export function formateTime(date?: Dayjs | Dayjs[] | null, format?: DatePickerProps['format']) {
  if (isNil(date)) return;
  if (isArray(date)) {
    console.log('TODO:', '时间格式化待转换');
    return '时间格式化待转换';
  }

  const activeFormat = isArray(format) ? format[0] : format;

  // format 字符串
  if (isString(activeFormat)) {
    return dayjs(date).format(activeFormat);
  }

  // format 函数
  if (isFunction(activeFormat)) {
    return activeFormat(date);
  }

  return;
}

type RangeValueType<DateType> = [
  start: DateType | null | undefined,
  end: DateType | null | undefined,
];

/**
 * 时间范围格式化
 * @param dateRange 时间范围
 * @param format 格式化
 * @returns
 */
export function formateTimeRange(
  splitSte: string,
  dateRange?: RangeValueType<Dayjs> | null,
  format?: DatePickerProps['format'],
) {
  if (isNil(dateRange)) return '';

  const startTime = dateRange[0];
  const endTime = dateRange[1];

  let activeFormat: DatePickerProps['format'] = format;

  if (format) {
    activeFormat = isArray(format) ? format[0] : format;
  }

  // format 字符串
  if (isString(activeFormat)) {
    return dayjs(startTime).format(activeFormat) + splitSte + dayjs(endTime).format(activeFormat);
  }

  // format 函数
  if (isFunction(activeFormat)) {
    if (startTime && endTime) {
      return activeFormat(startTime) + splitSte + activeFormat(endTime);
    }
    return splitSte;
  }

  return splitSte;
}
