/**
 * title: 文本域
 * description: 通过设置 `autoSize` 自适应文本高度。另外 autoSize 可以设定为一个对象，指定最小行数和最大行数。
 */

import React from 'react';
import { Input } from '@vibe-design/react';

const { TextArea } = Input;

const App: React.FC = () => (
  <>
    <TextArea rows={2} placeholder="maxLength is 6" maxLength={6} showCount />
    <br />
    <br />
    <TextArea placeholder="Autosize height based on content lines" autoSize />
    <br />
    <br />
    <TextArea
      placeholder="Autosize height with minimum and maximum number of lines"
      autoSize={{ minRows: 2, maxRows: 6 }}
    />
  </>
);

export default App;
