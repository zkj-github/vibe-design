/**
 * title: 自定义状态
 * description: 使用 `status` 为 `TimePicker` 添加状态，可选 `error` 或者 `warning`。
 */

import React from 'react';
import { Space, TimePicker } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical>
    <TimePicker status="error" />
    <TimePicker status="warning" />
    <TimePicker.RangePicker status="error" />
    <TimePicker.RangePicker status="warning" />
  </Space>
);

export default App;
