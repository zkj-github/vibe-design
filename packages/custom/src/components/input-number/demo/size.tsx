/**
 * title: 三种大小
 * description: 三种大小的数字输入框
 */

import React from 'react';
import type { InputNumberProps } from '@vibe-design/react';
import { InputNumber, Space } from '@vibe-design/react';

const onChange: InputNumberProps['onChange'] = (value) => {
  console.log('changed', value);
};

const App: React.FC = () => (
  <Space wrap>
    <InputNumber size="large" min={1} max={100000} defaultValue={3} onChange={onChange} />
    <InputNumber min={1} max={100000} defaultValue={3} onChange={onChange} />
    <InputNumber size="small" min={1} max={100000} defaultValue={3} onChange={onChange} />
  </Space>
);

export default App;
