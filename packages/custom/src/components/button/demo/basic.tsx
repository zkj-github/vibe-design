import React from 'react';
import { Button, Flex } from '@vibe-design/react';

const App: React.FC = () => {
  return (
    <Flex gap="small" wrap>
      <Button type="primary">Primary Button</Button>
      <Button type="default">Default Button</Button>
      <Button type="text">Text Button</Button>
      <Button type="linkButton">Link Button</Button>
      <Button type="link">Link Text</Button>
    </Flex>
  );
};

export default App;
