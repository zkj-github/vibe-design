import React from 'react';
import { Checkbox } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含行内 flex 布局、基线对齐、光标样式、重置样式等复选框容器的基础样式',
  icon: '选中框元素，包含尺寸、方向、背景色、边框、圆角、过渡动画，以及选中状态的勾选标记样式',
  label: '文本元素，包含文本的内边距和与复选框的间距样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Checkbox"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'icon', desc: locale.icon, version: '6.0.0' },
        { name: 'label', desc: locale.label, version: '6.0.0' },
      ]}
    >
      <Checkbox>Checkbox</Checkbox>
    </SemanticPreview>
  );
};

export default App;
