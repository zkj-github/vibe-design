/**
 * title: 选择确认
 * description: 通过 needConfirm 属性来手动设置是否需要用户手动确认。
 */

import React from 'react';
import type { TimePickerProps } from '@vibe-design/react';
import { TimePicker } from '@vibe-design/react';

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => <TimePicker onChange={onChange} needConfirm />;

export default App;
