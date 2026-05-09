/**
 * title: 三种大小
 * description: 我们为 `<Input />` 输入框定义了三种尺寸（大、默认、小），高度分别为 `40px``、32px` 和 `24px`。
 */

import React from 'react';
import { UserOutlined } from '@ant-design/icons';
import { Flex, Input } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex vertical gap="middle">
    <Input size="large" placeholder="large size" prefix={<UserOutlined />} />
    <Input placeholder="default size" prefix={<UserOutlined />} />
    <Input size="small" placeholder="small size" prefix={<UserOutlined />} />
  </Flex>
);

export default App;
