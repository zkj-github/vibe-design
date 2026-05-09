import React from 'react';
import { AppstoreOutlined, BarsOutlined } from '@ant-design/icons';
import { Segmented } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置行内块布局、内边距、背景色、圆角、过渡动画和容器样式',
  item: '选项元素，设置相对定位、文本对齐、光标样式、过渡动画、选中态背景色和悬停态样式',
  icon: '图标元素，设置图标的尺寸、颜色和与文本的间距样式',
  label: '标签内容元素，设置最小高度、行高、内边距、文本省略和内容布局样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Segmented"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'item', desc: locale.item, version: '6.0.0' },
        { name: 'label', desc: locale.label, version: '6.0.0' },
        { name: 'icon', desc: locale.icon, version: '6.0.0' },
      ]}
    >
      <Segmented<string>
        options={[
          { label: 'List', value: 'List', icon: <BarsOutlined /> },
          { label: 'Kanban', value: 'Kanban', icon: <AppstoreOutlined /> },
        ]}
      />
    </SemanticPreview>
  );
};

export default App;
