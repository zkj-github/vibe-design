/**
 * title: 键盘行为
 * description: 使用 `keyboard` 属性可以支持键盘控制。
 */

import React, { useState } from 'react';
import { Checkbox, InputNumber, Space } from '@vibe-design/react';

const App: React.FC = () => {
  const [keyboard, setKeyboard] = useState(true);

  return (
    <Space>
      <InputNumber min={1} max={10} keyboard={keyboard} defaultValue={3} />
      <Checkbox
        onChange={() => {
          setKeyboard(!keyboard);
        }}
        checked={keyboard}
      >
        Toggle keyboard
      </Checkbox>
    </Space>
  );
};

export default App;
