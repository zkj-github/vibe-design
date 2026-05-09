/**
 * title: 形态变体
 * description: 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。。
 */

import React from 'react';
import { Flex, Input } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex vertical gap={12}>
    <Input placeholder="Filled" variant="filled" />
    <Input placeholder="Borderless" variant="borderless" />
    <Input placeholder="Underlined" variant="underlined" />
    <Input placeholder="Outlined" variant="outlined" />
    <Input.Search placeholder="Filled" variant="filled" />
  </Flex>
);

export default App;
