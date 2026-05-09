/**
 * title: 允许留空
 * description: 在范围选择时，可以输入一半，另一半留空。这对于需要保留“至今”日期项颇为有用。
 */

import React from 'react';
import { DatePicker } from '@vibe-design/react';

const App: React.FC = () => (
  <DatePicker.RangePicker
    placeholder={['Start Date', 'Till Now']}
    allowEmpty={[false, true]}
    onChange={(date, dateString) => {
      console.log(date, dateString);
    }}
  />
);

export default App;
