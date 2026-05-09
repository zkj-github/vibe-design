/**
 * title: 自定义状态
 * description: 使用 `status` 为 `Select` 添加状态，可选 `error` 或者 `warning`。
 */

import React from 'react';
import { Select, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical style={{ width: '100%' }}>
    <Select status="error" style={{ width: '100%' }} />
    <Select status="warning" style={{ width: '100%' }} />
  </Space>
);

export default App;
