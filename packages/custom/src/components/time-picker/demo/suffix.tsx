/**
 * title: 前后缀
 * description: 自定义前缀 `prefix` 和后缀图标 `suffixIcon`。
 */

import React from 'react';
import { SmileOutlined } from '@ant-design/icons';
import { Space, TimePicker } from '@vibe-design/react';
import type { TimePickerProps } from '@vibe-design/react';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const onChange: TimePickerProps['onChange'] = (time, timeString) => {
  console.log(time, timeString);
};

const App: React.FC = () => (
  <Space vertical size={12}>
    <TimePicker
      suffixIcon={<SmileOutlined />}
      onChange={onChange}
      defaultOpenValue={dayjs('00:00:00', 'HH:mm:ss')}
    />
    <TimePicker prefix={<SmileOutlined />} />
    <TimePicker.RangePicker prefix={<SmileOutlined />} />
  </Space>
);

export default App;
