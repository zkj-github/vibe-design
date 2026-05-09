/**
 * title: 步长选项
 * description: 可以使用 hourStep minuteStep secondStep 按步长展示可选的时分秒。
 */

import React from 'react';
import { TimePicker } from '@vibe-design/react';

const App: React.FC = () => <TimePicker minuteStep={15} secondStep={10} hourStep={1} />;

export default App;
