/**
 * title: 12 小时制
 * description: 12 小时制的时间选择器，默认的 `format` 为 `h:mm:ss a`。
 */

import React from 'react';
import type { TimePickerProps } from '@vibe-design/react';
import { Space, TimePicker } from '@vibe-design/react';

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => (
  <Space wrap>
    <TimePicker use12Hours onChange={onChange} />
    <TimePicker use12Hours format="h:mm:ss A" onChange={onChange} />
    <TimePicker use12Hours format="h:mm a" onChange={onChange} />
  </Space>
);

export default App;
