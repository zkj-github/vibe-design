/**
 * title: 基本
 * description: 数字输入框。
 */

import React from 'react';
import type { InputNumberProps } from '@vibe-design/react';
import { InputNumber } from '@vibe-design/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const App: React.FC = () => <InputNumber min={1} max={10} defaultValue={3} onChange={onChange} />;

export default App;
