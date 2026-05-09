/**
 * title: 带文字的分割线
 * description: 分割线中带有文字，可以用 `titlePlacement` 指定文字位置，使用 `plain` 可以设置为更轻量的普通正文样式。
 */

import React from 'react';
import { Divider } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <Divider>Text</Divider>

    <Divider titlePlacement="start">Left Text</Divider>

    <Divider titlePlacement="end">Right Text</Divider>

    <Divider titlePlacement="end" styles={{ content: { margin: '0 50px' } }}>
      Right Text margin 50px
    </Divider>

    <Divider titlePlacement="end" plain>
      Right Text With Plain
    </Divider>
  </>
);

export default App;
