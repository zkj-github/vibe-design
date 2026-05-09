/**
 * title: 范围选择器
 * description: 通过 `TimePicker.RangePicker` 使用时间范围选择器。
 */

import React from 'react';
import { Flex, TimePicker } from '@vibe-design/react';
import dayjs from 'dayjs';
const format = 'HH:mm:ss';

const App: React.FC = () => {
  const startTime = dayjs('12:08:23', 'HH:mm:ss');
  const endTime = dayjs('12:08:23', 'HH:mm:ss');

  return (
    <Flex vertical>
      <TimePicker.RangePicker defaultValue={[startTime, endTime]} format={format} />
      <br />
      <TimePicker.RangePicker defaultValue={[startTime, endTime]} format={format} disabled />
    </Flex>
  );
};

export default App;
