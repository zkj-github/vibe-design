import React from 'react';
import { Timeline } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';
import type { SemanticPreviewInjectionProps } from '../../../common/SemanticPreview';

const locale = {
  root: '根元素',
  wrapper: '节点内裹元素',
  icon: '节点图标元素',
  header: '节点头部元素',
  title: '节点标题元素',
  section: '节点区域元素',
  content: '节点内容元素',
  rail: '节点连接线元素',
};

const Block = ({ classNames }: SemanticPreviewInjectionProps) => {
  return (
    <Timeline
      items={[
        {
          title: '2015-09-01 09:12:11',
          content: 'Solve initial network problems',
          classNames,
        },
        {
          title: '2015-09-01 11:11:11',
          content: 'Technical testing',
        },
      ]}
    />
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Timeline"
      itemsAPI={`items`}
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'wrapper', desc: locale.wrapper },
        { name: 'icon', desc: locale.icon },
        { name: 'section', desc: locale.section },
        { name: 'header', desc: locale.header },
        { name: 'title', desc: locale.title },
        { name: 'content', desc: locale.content },
        { name: 'rail', desc: locale.rail },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
