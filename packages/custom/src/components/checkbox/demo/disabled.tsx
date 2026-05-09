/**
 * title: 不可用
 * description: checkbox 不可用。
 */

import React from 'react';
import { Checkbox, Flex } from '@vibe-design/react';

const App: React.FC = () => (
  <Flex gap={8}>
    <Checkbox defaultChecked={false} disabled />
    <Checkbox defaultChecked={false} disabled>
      disabled
    </Checkbox>
    <Checkbox defaultChecked disabled />
    <Checkbox defaultChecked disabled>
      Checked
    </Checkbox>
    <Checkbox indeterminate disabled />
    <Checkbox indeterminate disabled>
      indeterminate
    </Checkbox>
  </Flex>
);

export default App;
