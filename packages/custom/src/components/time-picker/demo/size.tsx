/**
 * title: 三种大小
 * description: 三种大小的输入框，大的用在表单中，中的为默认。
 */

import React from 'react';
import { Space, TimePicker } from '@vibe-design/react';
import dayjs from 'dayjs';

const App: React.FC = () => (
  <Space wrap>
    <TimePicker defaultValue={dayjs('12:08:23', 'HH:mm:ss')} size="large" />
    <TimePicker defaultValue={dayjs('12:08:23', 'HH:mm:ss')} />
    <TimePicker defaultValue={dayjs('12:08:23', 'HH:mm:ss')} size="small" />
  </Space>
);

export default App;
