/**
 * title: 状态点
 * description: 用于表示状态的小圆点。
 */

import React from 'react';
import { Badge, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <Space wrap>
      <Badge status="error" />
      <Badge status="warning" />
      <Badge status="success" />
      <Badge status="processing" />
      <Badge status="default" />
    </Space>
    <br />
    <Space wrap>
      <Badge status="error" text="Error" />
      <Badge status="warning" text="Warning" />
      <Badge status="success" text="Success" />
      <Badge status="processing" text="Processing" />
      <Badge status="default" text="Default" />
    </Space>
  </>
);

export default App;
