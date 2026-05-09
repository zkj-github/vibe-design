/**
 * title: 基本
 * description: 头像有三种尺寸，两种形状可选。
 */

import React from 'react';
import { UserOutlined } from '@ant-design/icons';
import { Avatar, Space } from '@vibe-design/react';

const App: React.FC = () => (
  <Space vertical size={16}>
    <Space wrap size={16}>
      <Avatar size={64} icon={<UserOutlined />} />
      <Avatar size="large" icon={<UserOutlined />} />
      <Avatar icon={<UserOutlined />} />
      <Avatar size="small" icon={<UserOutlined />} />
      <Avatar size={16} icon={<UserOutlined />} />
    </Space>
    <Space wrap size={16}>
      <Avatar shape="square" size={64} icon="B" />
      <Avatar shape="square" size="large" icon="B" />
      <Avatar shape="square" icon="B" />
      <Avatar shape="square" size="small" icon="B" />
      <Avatar shape="square" size={16} icon="B" />
    </Space>
    <Space wrap size={16}>
      <Avatar mask size={64} icon={<UserOutlined />} />
      <Avatar mask size="large" icon={<UserOutlined />} />
      <Avatar mask icon={<UserOutlined />} />
      <Avatar mask size="small" icon={<UserOutlined />} />
      <Avatar mask size={22} gap={0} icon={<UserOutlined />} />
    </Space>
  </Space>
);

export default App;
