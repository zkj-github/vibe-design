/**
 * title: 加载中
 * description: 标识开关操作仍在执行中。
 */

import React from 'react';
import { Switch } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <Switch loading defaultChecked />
    <br />
    <Switch size="small" loading />
  </>
);

export default App;
