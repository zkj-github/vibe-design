import React from 'react';
import { Button, Divider, Space } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含 flex 布局、间隙设置、对齐方式、换行等间距容器的基础样式',
  item: '包裹的子组件，包含间距项的布局和样式，为每个子元素提供包装用于内联对齐',
  separator: '分隔符，包含分隔元素的样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Space"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'item', desc: locale.item },
        { name: 'separator', desc: locale.separator },
      ]}
    >
      <Space separator={<Divider vertical />}>
        <Button type="primary">Primary</Button>
        <Button>Default</Button>
        <Button type="dashed">Dashed</Button>
      </Space>
    </SemanticPreview>
  );
};

export default App;
