/**
 * title: 自定义状态
 * description: 使用 `status` 为 `Cascader` 添加状态，可选 `error` 或者 `warning`。
 */

import React from 'react';
import { Cascader, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical>
    <Cascader status="error" placeholder="Error" />
    <Cascader status="warning" multiple placeholder="Warning multiple" />
  </Space>
);

export default App;
