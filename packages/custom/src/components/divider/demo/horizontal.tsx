/**
 * title: 水平分割线
 * description: 默认为水平分割线，可在中间加入文字。
 */

import React from 'react';
import { Divider } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <p>Lorem ipsum dolor sit amet</p>
    <Divider />
    <p>Lorem ipsum dolor sit amet（dashed）</p>
    <Divider dashed />
    <p>Lorem ipsum dolor sit amet</p>
  </>
);

export default App;
