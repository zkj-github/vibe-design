/**
 * title: 可点击
 * description: 用 a 标签进行包裹即可。
 */

import React from 'react';
import { Avatar, Badge } from '@vibe-design/react';

const App: React.FC = () => (
  <a href="#">
    <Badge count={5}>
      <Avatar shape="square" size="large" />
    </Badge>
  </a>
);

export default App;
