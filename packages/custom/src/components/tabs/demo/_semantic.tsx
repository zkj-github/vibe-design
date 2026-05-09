import React from 'react';
import { Tabs } from '@vibe-design/react';
import type { TabsProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含标签页容器的基础样式、布局和方向控制',
  item: 'Item 元素，包含相对定位、内边距、颜色、文本省略、圆角、过渡动画等标签项的样式和交互效果',
  header: '头部元素，包含标签页头部导航的布局、背景、边框等样式',
  indicator: '指示器元素，包含指示条的颜色、位置、尺寸、过渡动画等活跃状态指示样式',
  content: '内容元素，包含标签页内容面板的布局、内边距等内容展示样式',
  'popup.root': '弹出菜单元素，包含下拉菜单的绝对定位、层级、显示控制、最大高度、滚动等样式',
};

const Block: React.FC<Readonly<TabsProps>> = (props) => {
  return (
    <Tabs
      {...props}
      defaultActiveKey="1"
      style={{ height: 220, width: '100%' }}
      styles={{
        popup: {
          root: { background: '#fff' },
        },
      }}
      items={Array.from({ length: 30 }, (_, i) => {
        const id = String(i);
        return {
          label: `Tab-${id}`,
          key: id,
          disabled: i === 28,
          children: `Content of tab ${id}`,
        };
      })}
    />
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Tabs"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'header', desc: locale.root },
        { name: 'item', desc: locale.item },
        { name: 'indicator', desc: locale.indicator },
        { name: 'content', desc: locale.content },
        { name: 'popup.root', desc: locale['popup.root'] },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
