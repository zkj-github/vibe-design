/**
 * title: 大小
 * description: 可以设置有数字徽标的大小。
 */

import React from 'react';
import { Avatar, Badge, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space size="middle">
    <Badge size="default" count={5}>
      <Avatar shape="square" size="large" />
    </Badge>
    <Badge size="small" count={5}>
      <Avatar shape="square" size="large" />
    </Badge>
  </Space>
);

export default App;
