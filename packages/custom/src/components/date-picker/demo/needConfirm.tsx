/**
 * title: 选择确认
 * description: 通过 needConfirm 属性来手动设置是否需要用户手动确认。
 */

import React from 'react';
import type { DatePickerProps } from '@vibe-design/react';
import { DatePicker } from '@vibe-design/react';
import type { Dayjs } from 'dayjs';

const onChange: DatePickerProps<Dayjs, false>['onChange'] = (date, dateString) => {
  console.log(date, dateString);
};

const App: React.FC = () => <DatePicker onChange={onChange} needConfirm />;

export default App;
