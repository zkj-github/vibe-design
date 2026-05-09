/**
 * title: Block 单选组合
 * description: 属性 `block` 将使 `Radio.Group` 撑满父容器。
 */

import React from 'react';
import { Flex, Radio } from '@vibe-design/react';
import type { CheckboxGroupProps } from '@vibe-design/react';

const options: CheckboxGroupProps<string>['options'] = [
  { label: 'Apple', value: 'Apple' },
  { label: 'Pear', value: 'Pear' },
  { label: 'Orange', value: 'Orange' },
];

const App: React.FC = () => (
  <Flex vertical gap="middle">
    <Radio.Group block options={options} defaultValue="Apple" />
    <Radio.Group block options={options} defaultValue="Apple" optionType="button" />
    {/* <Radio.Group
      block
      options={options}
      defaultValue="Apple"
      optionType="button"
      buttonStyle="solid"
    /> */}
  </Flex>
);

export default App;
