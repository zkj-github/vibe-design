import React from 'react';
import { Anchor } from '@vibe-design/react';
import type { AnchorProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含布局定位、内边距、边距、背景色等基础样式',
  item: '链接项元素，包含内边距、文字颜色、悬停状态、过渡动画等样式',
  itemTitle: '标题文字元素，包含字体样式、颜色变化、文本装饰、过渡效果等样式',
  indicator: '指示器元素，包含宽度、高度、背景色、位置变化、过渡动画等样式',
};

const Block: React.FC<Readonly<AnchorProps>> = (props) => {
  return (
    <Anchor
      {...props}
      affix={false}
      items={[
        {
          key: 'api',
          href: '#api',
          title: 'API',
          children: [
            {
              key: '4',
              href: '#anchor-props',
              title: 'Anchor Props',
            },
            {
              key: '5',
              href: '#link-props',
              title: 'Link Props',
            },
          ],
        },
        {
          key: '1',
          href: '#anchor-demo-basic',
          title: 'Basic demo',
        },
        {
          key: '2',
          href: '#anchor-demo-static',
          title: 'Static demo',
        },
      ]}
    />
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Anchor"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'item', desc: locale.item, version: '6.0.0' },
        { name: 'itemTitle', desc: locale.itemTitle, version: '6.0.0' },
        { name: 'indicator', desc: locale.indicator, version: '6.0.0' },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
