import React from 'react';
import { DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { Button, Flex } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex gap="small" vertical>
    <Flex wrap gap="small">
      <Button type="primary" icon={<PlusOutlined />} />
      <Button type="default" icon={<PlusOutlined />} />
      <Button type="text" icon={<PlusOutlined />} />
      <Button type="link" icon={<PlusOutlined />} />
    </Flex>
    <Flex wrap gap="small">
      <Button type="primary" danger icon={<DeleteOutlined />} />
      <Button type="default" danger icon={<DeleteOutlined />} />
      <Button type="text" danger icon={<DeleteOutlined />} />
      <Button type="link" danger icon={<DeleteOutlined />} />
    </Flex>
    <Flex wrap gap="small">
      <Button type="primary" shape="circle" icon={<SearchOutlined />} />
      <Button icon={<SearchOutlined />} />
      <Button type="text" shape="circle" icon={<SearchOutlined />} />
      <Button type="link" shape="circle" icon={<SearchOutlined />} />
    </Flex>
    <Flex wrap gap="small">
      <Button type="primary" icon={<SearchOutlined />}>
        Search
      </Button>
      <Button icon={<SearchOutlined />}>Search</Button>
      <Button type="text" icon={<SearchOutlined />}>
        Search
      </Button>
    </Flex>
  </Flex>
);

export default App;
