/**
 * title: 格式对齐
 * description: 输入格式对齐，通过键盘左右切换焦点。失去焦点时会尝试对齐到最后合法的日期。
 */

import React from 'react';
import type { DatePickerProps } from '@vibe-design/react';
import { DatePicker, Space } from '@vibe-design/react';

const onChange: DatePickerProps['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const App: React.FC = () => (
  <Space vertical>
    <DatePicker
      format={{
        format: 'YYYY-MM-DD',
        type: 'mask',
      }}
      onChange={onChange}
    />
    <DatePicker
      format={{
        format: 'YYYY-MM-DD HH:mm:ss',
        type: 'mask',
      }}
      onChange={onChange}
    />
  </Space>
);

export default App;
