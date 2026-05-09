/**
 * title: 自定义状态
 * description: 使用 `status` 为 `DatePicker` 添加状态，可选 `error` 或者 `warning`。
 */

import React from 'react';
import { DatePicker, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical style={{ width: '100%' }}>
    <DatePicker status="error" style={{ width: '100%' }} />
    <DatePicker status="warning" style={{ width: '100%' }} />
    <DatePicker.RangePicker status="error" style={{ width: '100%' }} />
    <DatePicker.RangePicker status="warning" style={{ width: '100%' }} />
  </Space>
);

export default App;
