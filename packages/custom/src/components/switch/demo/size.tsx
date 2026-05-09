/**
 * title: 两种大小
 * description: 通过 `size="small"` 使用小号开关。
 */

import React from 'react';
import { Switch } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <Switch defaultChecked />
    <br />
    <Switch size="small" defaultChecked />
  </>
);

export default App;
