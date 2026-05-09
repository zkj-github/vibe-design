/**
 * title: 设置分割线的间距大小
 * description: 间距的大小。
 */

import React from 'react';
import { Divider, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space wrap>
    <div style={{ width: 100 }}>
      <p>size=small</p>
      <Divider size="small">small</Divider>
      <p>size=small</p>
    </div>
    <div style={{ width: 100 }}>
      <p>size=middle</p>
      <Divider size="middle">middle</Divider>
      <p>size=middle</p>
    </div>
    <div style={{ width: 100 }}>
      <p>size=large</p>
      <Divider size="large">large</Divider>
      <p>size=large</p>
    </div>
  </Space>
);

export default App;
