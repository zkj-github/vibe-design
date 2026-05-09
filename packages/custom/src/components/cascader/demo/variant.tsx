/**
 * title: 形态变体
 * description: 可选 `outlined` `filled` `borderless` `underlined` 四种形态。
 */

import React from 'react';
import { Cascader, Flex } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex vertical gap="middle">
    <Cascader placeholder="Please select" variant="borderless" />
    <Cascader placeholder="Please select" variant="filled" />
    <Cascader placeholder="Please select" variant="outlined" />
    <Cascader placeholder="Please select" variant="underlined" />
  </Flex>
);

export default App;
