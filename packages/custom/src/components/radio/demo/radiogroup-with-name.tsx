/**
 * title: 单选组合 - 配合 name 使用
 * description: 可以为 `Radio.Group` 配置 `name` 参数，为组合内的 `input` 元素赋予相同的 `name` 属性，使浏览器把 `Radio.Group` 下的 `Radio` 真正看作是一组（例如可以通过方向键始终在同一组内更改选项）。
 */

import React from 'react';
import { Radio } from '@vibe-design/react';

const App: React.FC = () => (
  <Radio.Group
    name="radiogroup"
    defaultValue={1}
    options={[
      { value: 1, label: 'A' },
      { value: 2, label: 'B' },
      { value: 3, label: 'C' },
      { value: 4, label: 'D' },
    ]}
  />
);

export default App;
