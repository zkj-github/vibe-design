/**
 * title: 形态变体
 * description: 可选 `outlined` `filled` `borderless` `underlined` 四种形态。
 */

import React from 'react';
import { Flex, InputNumber } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex vertical gap={12}>
    <InputNumber placeholder="Filled" variant="filled" style={{ width: 200 }} />
    <InputNumber placeholder="Outlined" variant="outlined" style={{ width: 200 }} />
    <InputNumber placeholder="Borderless" variant="borderless" style={{ width: 200 }} />
    <InputNumber placeholder="Underlined" variant="underlined" style={{ width: 200 }} />
  </Flex>
);

export default App;
