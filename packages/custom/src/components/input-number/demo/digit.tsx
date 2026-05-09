/**
 * title: 高精度小数
 * description: 通过 `stringMode` 开启高精度小数支持，`onChange` 事件将返回 `string` 类型。
 */
import React from 'react';
import type { InputNumberProps } from '@vibe-design/react';
import { InputNumber } from '@vibe-design/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const App: React.FC = () => (
  <InputNumber<string>
    style={{ width: 200 }}
    defaultValue="1"
    min="0"
    max="10"
    step="0.00000000000001"
    onChange={onChange}
    stringMode
  />
);

export default App;
