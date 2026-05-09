/**
 * title: 自定义状态
 * description: 使用 `status` 为 `TreeSelect` 添加状态，可选 `error` 或者 `warning`。
 */

import React from 'react';
import { Space, TreeSelect } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical style={{ width: '100%' }}>
    <TreeSelect status="error" style={{ width: '100%' }} placeholder="Error" />
    <TreeSelect
      status="warning"
      style={{ width: '100%' }}
      multiple
      placeholder="Warning multiple"
    />
  </Space>
);

export default App;
