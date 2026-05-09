import React from 'react';
import { Input } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置文本域包装器的样式、边框、圆角、过渡动画和状态控制',
  textarea: '文本域元素，设置字体、行高、内边距、颜色、背景、边框、文本输入和多行文本展示样式',
  count: '文字计数元素，设置字符计数显示的位置、字体、颜色和数值统计样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Input.TextArea"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'textarea', desc: locale.textarea },
        { name: 'count', desc: locale.count },
      ]}
    >
      <Input.TextArea defaultValue="Hello, Ant Design" rows={3} count={{ max: 100, show: true }} />
    </SemanticPreview>
  );
};

export default App;
