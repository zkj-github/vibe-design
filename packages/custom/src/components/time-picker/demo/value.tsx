/**
 * title: 受控组件
 * description: 组件的 `value` 需要和 `onChange` 配合使用。
 */

import React, { useState } from 'react';
import { TimePicker } from '@vibe-design/react';
import type { Dayjs } from 'dayjs';

const App: React.FC = () => {
  const [value, setValue] = useState<Dayjs | null>(null);

  const onChange = (time: Dayjs | null) => {
    setValue(time);
  };

  return <TimePicker value={value} onChange={onChange} />;
};

export default App;
