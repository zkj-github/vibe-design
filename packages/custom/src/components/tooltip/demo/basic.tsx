/**
 * title: 基本
 * description: 最简单的用法
 */

import React from 'react';
import { Tooltip } from '@vibe-design/react';

const App: React.FC = () => (
  <Tooltip title="prompt text">
    <span>Tooltip will show on mouse enter.</span>
  </Tooltip>
);

export default App;
