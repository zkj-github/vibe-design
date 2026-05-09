/**
 * title: 基本
 * description: 最简单的用法，在浮层中可以选择或者输入日期
 */

import React from 'react';
import type { DatePickerProps } from '@vibe-design/react';
import { DatePicker, Space } from '@vibe-design/react';

const onChange: DatePickerProps['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const App: React.FC = () => (
  <Space vertical>
    <DatePicker onChange={onChange} />
    <DatePicker onChange={onChange} picker="week" />
    <DatePicker onChange={onChange} picker="month" />
    <DatePicker onChange={onChange} picker="quarter" />
    <DatePicker onChange={onChange} picker="year" />
  </Space>
);

export default App;
