/**
 * title: 多选
 * description: 多选，不支持 `showTime` 以及` picker="time"`。
 */

import React from 'react';
import type { DatePickerProps } from '@vibe-design/react';
import { DatePicker, Flex } from '@vibe-design/react';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

const onChange: DatePickerProps<Dayjs, true>['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const defaultValue = [dayjs('2000-01-01'), dayjs('2000-01-03'), dayjs('2000-01-05')];

const App: React.FC = () => (
  <Flex vertical gap="small">
    <DatePicker multiple onChange={onChange} maxTagCount="responsive" defaultValue={defaultValue} />
  </Flex>
);

export default App;
