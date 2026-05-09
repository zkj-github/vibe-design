/**
 * title: 平滑过渡
 * description: 通过 [ConfigProvider](#config-provider-tooltip-unique) 全局配置 实现同一时间只显示一个 `Tooltip` 的平滑过渡效果。
 */

import React from 'react';
import { Button, ConfigProvider, Flex, Tooltip } from '@vibe-design/react';

const SharedButton = ({ placement = 'top' }: { placement?: 'top' | 'bottom' }) => (
  <Tooltip title="Hello, Ant Design!" placement={placement}>
    <Button type="primary">Button</Button>
  </Tooltip>
);

const App: React.FC = () => {
  return (
    <ConfigProvider
      tooltip={{
        unique: true,
      }}
    >
      <Flex vertical gap="small">
        <Flex gap="small" justify="center">
          <SharedButton />
          <SharedButton />
        </Flex>
        <Flex gap="small" justify="center">
          <SharedButton placement="bottom" />
          <SharedButton placement="bottom" />
        </Flex>
      </Flex>
    </ConfigProvider>
  );
};

export default App;
