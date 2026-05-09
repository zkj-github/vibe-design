/**
 * title: 搜索框
 * description: 带有搜索按钮的输入框。
 */

import React from 'react';
import { AudioOutlined } from '@ant-design/icons';
import { Input, Space } from '@vibe-design/react';
import type { GetProps } from '@vibe-design/react';

type SearchProps = GetProps<typeof Input.Search>;

const { Search } = Input;

const suffix = <AudioOutlined style={{ fontSize: 16, color: '#1677ff' }} />;

const onSearch: SearchProps['onSearch'] = (value, _e, info) => console.log(info?.source, value);

const App: React.FC = () => (
  <Space vertical>
    <Search placeholder="input search text" allowClear onSearch={onSearch} style={{ width: 200 }} />
    <Search placeholder="input search loading default" style={{ width: 200 }} loading />
    <Search placeholder="input search text" onSearch={onSearch} enterButton />
    <Search placeholder="input search loading with enterButton" loading enterButton />
    <Search
      placeholder="input search text"
      enterButton="Search"
      size="large"
      suffix={suffix}
      onSearch={onSearch}
    />
    <Search
      placeholder="input search text"
      enterButton="Search"
      size="large"
      suffix={suffix}
      loading
    />
  </Space>
);

export default App;
