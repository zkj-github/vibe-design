/**
 * title: 多选
 * description: 普通多选和勾选框多选。
 */

import React, { useState } from 'react';
import { Space, TreeSelect } from '@vibe-design/react';

const { SHOW_PARENT } = TreeSelect;

const treeData = [
  {
    title: 'Node1',
    value: '0-0',
    children: [
      {
        title: 'Child Node1',
        value: '0-0-0',
      },
    ],
  },
  {
    title: 'Node2',
    value: '0-1',
    children: [
      {
        title: 'Child Node3',
        value: '0-1-0',
      },
      {
        title: 'Child Node4',
        value: '0-1-1',
      },
      {
        title: <b style={{ color: '#08c' }}>自定义color</b>,
        value: '0-1-2',
      },
    ],
  },
];

const App: React.FC = () => {
  const [value, setValue] = useState(['0-0-0']);

  const onChange = (newValue: string[]) => {
    console.log('onChange ', newValue);
    setValue(newValue);
  };

  return (
    <Space vertical style={{ width: '100%' }}>
      <TreeSelect
        treeCheckable
        // 回填父级 （父级 | 子级 | ALL）
        showCheckedStrategy={SHOW_PARENT}
        treeDefaultExpandAll
        allowClear
        showSearch
        value={value}
        treeData={treeData}
        onChange={onChange}
        placeholder="Please select"
        style={{ width: '100%' }}
      />
      <TreeSelect
        multiple
        treeDefaultExpandAll
        allowClear
        showSearch
        value={value}
        onChange={onChange}
        treeData={treeData}
        placeholder="Please select"
        style={{ width: '100%' }}
      />
    </Space>
  );
};

export default App;
