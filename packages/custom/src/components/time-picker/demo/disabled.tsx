/**
 * title: 禁用
 * description: 禁用时间选择。
 */

import React from 'react';
import { TimePicker } from '@vibe-design/react';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const App: React.FC = () => <TimePicker defaultValue={dayjs('12:08:23', 'HH:mm:ss')} disabled />;

export default App;
