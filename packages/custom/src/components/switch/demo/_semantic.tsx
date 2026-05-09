import React from 'react';
import { Switch } from '@vibe-design/react';
import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含最小宽度、高度、行高、垂直对齐、背景色、边框、圆角、光标样式、过渡动画、用户选择等开关容器的基础样式',
  content:
    '内容元素，包含块级显示、溢出隐藏、圆角、高度、内边距、过渡动画等开关内容区域的布局和样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Switch"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'content', desc: locale.content, version: '6.0.0' },
      ]}
    >
      <Switch checkedChildren="on" unCheckedChildren="off" defaultChecked disabled />
    </SemanticPreview>
  );
};

export default App;
