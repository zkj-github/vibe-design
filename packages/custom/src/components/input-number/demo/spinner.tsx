/**
 * title: 拨轮
 * description: 数字拨轮。
 */

import React from 'react';
import type { InputNumberProps } from '@vibe-design/react';
import { Flex, InputNumber } from '@vibe-design/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const sharedProps = {
  mode: 'spinner' as const,
  min: 1,
  max: 10,
  defaultValue: 3,
  onChange,
  style: { width: 150 },
};

const App: React.FC = () => (
  <Flex vertical gap="middle">
    <InputNumber {...sharedProps} placeholder="Outlined" />
  </Flex>
);

export default App;
