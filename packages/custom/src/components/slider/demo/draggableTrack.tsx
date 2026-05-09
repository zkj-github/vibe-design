/**
 * title: 范围可拖拽
 * description: 可以设置 range.draggableTrack，使得范围刻度整体可拖拽。
 */

import React from 'react';
import { Slider } from '@vibe-design/react';

const App: React.FC = () => <Slider range={{ draggableTrack: true }} defaultValue={[20, 50]} />;

export default App;
