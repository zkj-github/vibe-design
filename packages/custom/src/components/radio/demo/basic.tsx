/**
 * title: 基本
 * description: 最简单的用法。
 */

import React from 'react';
import { Flex, Radio } from '@vibe-design/react';

const App: React.FC = () => {
  return (
    <Flex gap="small">
      <Radio>Radio</Radio>
      <Radio defaultChecked>Radio</Radio>
    </Flex>
  );
};

export default App;
