/**
 * title: 自定义位置偏移
 * description: 设置状态点的位置偏移，格式为 `[left, top]`，表示状态点距默认位置左侧、上方的偏移量。
 */

import React from 'react';
import { Avatar, Badge } from '@vibe-design/react';

const App: React.FC = () => (
  <Badge count={5} offset={[10, 10]}>
    <Avatar shape="square" size="large" />
  </Badge>
);

export default App;
