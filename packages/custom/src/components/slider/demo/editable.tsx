/**
 * title: 动态增减节点
 * description: 点击添加节点，拖出或者按键删除节点。
 */

import React from 'react';
import { Slider } from '@vibe-design/react';

const App: React.FC = () => {
  const [value, setValue] = React.useState([20, 80]);

  return (
    <Slider
      range={{ editable: true, minCount: 1, maxCount: 5 }}
      value={value}
      onChange={setValue}
    />
  );
};

export default App;
