/**
 * title: 鼠标滚轮
 * description: 使用 `changeOnWheel` 属性启用鼠标滚轮控制。
 */

import React from 'react';
import type { InputNumberProps } from '@vibe-design/react';
import { InputNumber } from '@vibe-design/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const onStep: InputNumberProps['onStep'] = (value, info) => {
  console.log('onStep', value, info);
};

const App: React.FC = () => (
  <InputNumber
    min={1}
    max={10}
    defaultValue={3}
    onChange={onChange}
    onStep={onStep}
    changeOnWheel
  />
);

export default App;
