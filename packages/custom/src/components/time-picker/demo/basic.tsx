/**
 * title: 基本
 * description: 点击 `TimePicker`，然后可以在浮层中选择或者输入某一时间
 */

import React from 'react';
import type { TimePickerProps } from '@vibe-design/react';
import { TimePicker } from '@vibe-design/react';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => (
  <TimePicker onChange={onChange} defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')} />
);

export default App;
