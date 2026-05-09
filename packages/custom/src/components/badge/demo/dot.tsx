/**
 * title: 讨嫌的小红点
 * description: 没有具体的数字。
 */

import React from 'react';
import { NotificationOutlined } from '@ant-design/icons';
import { Badge, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space>
    <Badge dot>
      <NotificationOutlined style={{ fontSize: 16 }} />
    </Badge>
    <Badge dot>
      <a href="#">Link something</a>
    </Badge>
  </Space>
);

export default App;
