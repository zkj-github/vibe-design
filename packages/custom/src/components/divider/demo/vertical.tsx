/**
 * title: 垂直分割线
 * description: 使用 `orientation="vertical"` 或者 `vertical` 设置为行内的垂直分割线。
 */

import React from 'react';
import { Divider } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    Text
    <Divider orientation="vertical" />
    <a href="#">Link</a>
    <Divider vertical />
    <a href="#">Link</a>
  </>
);

export default App;
