/**
 * title: 获得选项的文本
 * description: 使用 `labelInValue` 属性，选中项的 `label` 会被包装到 `value` 中传递给 `onChange` 等函数，此时 `onChange` 拿到的 `value` 是一个同时包含`label,value`的对象。
 */

import React from 'react';
import { Select, Space } from '@vibe-design/react';

const handleChange = (value: { value: string; label: React.ReactNode }) => {
  console.log(value); // { value: "lucy", key: "lucy", label: "Lucy (101)" }
};

const handleMultipleChange = (value: { value: string; label: React.ReactNode }[]) => {
  console.log(value); // [{ value: "lucy", key: "lucy", label: "Lucy (101)" }]
};

const options = [
  { value: 'jack', label: 'Jack (100)' },
  { value: 'lucy', label: 'Lucy (101)' },
  { value: 'Yiminghe', label: 'yiminghe' },
  { value: 'disabled', label: 'Disabled', disabled: true },
];

const App: React.FC = () => (
  <Space vertical style={{ width: '100%' }}>
    <Select
      labelInValue
      defaultValue={{ value: 'lucy', label: 'Lucy (101)' }}
      style={{ width: '100%' }}
      onChange={handleChange}
      options={options}
    />

    <Select
      mode="multiple"
      labelInValue
      defaultValue={[{ value: 'lucy', label: 'Lucy (101)' }]}
      style={{ width: '100%' }}
      onChange={handleMultipleChange}
      options={options}
    />
  </Space>
);

export default App;
