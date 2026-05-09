/**
 * title: 基本使用
 * description: 基本使用。
 */

import React from 'react';
import { Input, Flex, Space, Divider } from '@vibe-design/react';

const App: React.FC = () => {
  return (
    <Space vertical style={{ width: '100%' }}>
      <Flex vertical gap="middle">
        <Input placeholder="Input" allowClear />
        <Input placeholder="Input" disabled />
      </Flex>
      <Divider size="small" />
      <Flex vertical gap="middle">
        <Input.Search placeholder="Search" allowClear />
        <Input.Search placeholder="Search" disabled />
      </Flex>
      <Divider size="small" />
      <Flex vertical gap="middle">
        <Input.Password placeholder="Password" allowClear />
        <Input.Password placeholder="Password" disabled />
      </Flex>
      <Divider size="small" />
      <Flex vertical gap="middle">
        <Input.TextArea placeholder="TextArea" allowClear />
        <Input.TextArea placeholder="TextArea" disabled showCount maxLength={20} />
      </Flex>
    </Space>
  );
};

export default App;
