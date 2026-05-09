/**
 * title: 控制 ToolTip 的显示
 * description: 当 `tooltip.open` 为 `true` 时，将始终显示 `ToolTip`；反之则始终不显示，即使在拖动、移入时也是如此。。
 */

import React from 'react';
import { Slider } from '@vibe-design/react';

const App: React.FC = () => <Slider defaultValue={30} tooltip={{ open: true }} />;

export default App;
