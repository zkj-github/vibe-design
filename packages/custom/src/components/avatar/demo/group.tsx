/**
 * title: 组合
 * description: 头像组合展现。
 */

import React from 'react';
import { Avatar, Divider, Space, Tooltip } from '@vibe-design/react';

const img = 'https://zos.alipayobjects.com/rmsportal/ODTLcjxAfvqbxHnVXCYX.png';

const App: React.FC = () => (
  <>
    <Avatar.Group size="small">
      <Avatar src={img} />
      <Avatar src={img} />
      <Tooltip title="Ant User" placement="top">
        <Avatar src={img} />
      </Tooltip>
      <Avatar src={img} />
    </Avatar.Group>
    <Divider />
    <Avatar.Group
      max={{
        style: { color: '#f56a00', backgroundColor: '#fde3cf' },
      }}
    >
      <Avatar src={img} />
      <Avatar src={img} />
      <Tooltip title="Ant User" placement="top">
        <Avatar src={img} />
      </Tooltip>
      <Avatar src={img} />
    </Avatar.Group>
    <Divider />
    <Avatar.Group size="large">
      <Avatar src={img} />
      <Avatar src={img} />
      <Tooltip title="Ant User" placement="top">
        <Avatar src={img} />
      </Tooltip>
      <Avatar src={img} />
    </Avatar.Group>
    <Divider />
    <Space>
      <Avatar.Group
        max={{
          count: 2,
        }}
      >
        <Avatar src={img} />
        <Avatar src={img} />
        <Avatar src={img} />
        <Avatar src={img} />
      </Avatar.Group>
      <Avatar.Group
        shape="square"
        max={{
          count: 2,
        }}
      >
        <Avatar src={img} />
        <Avatar src={img} />
        <Avatar src={img} />
        <Avatar src={img} />
      </Avatar.Group>
    </Space>
  </>
);

export default App;
