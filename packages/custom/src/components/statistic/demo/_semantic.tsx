import React from 'react';
import { ArrowUpOutlined } from '@ant-design/icons';
import { Statistic } from '@vibe-design/react';
import type { StatisticProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含统计数值组件的重置样式和整体容器样式',
  header: '头部元素，包含下内边距和标题区域的布局样式',
  title: '标题元素，包含文字颜色、字体大小等标题文字的显示样式',
  content: '内容元素，包含文字颜色、字体大小、字体族等数值内容的展示样式',
  prefix: '前缀元素，包含行内块显示、右外边距等前缀内容的布局样式',
  suffix: '后缀元素，包含行内块显示、左外边距等后缀内容的布局样式',
};

const BlockList: React.FC<React.PropsWithChildren<StatisticProps>> = (props) => {
  const divRef = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={divRef} style={{ position: 'absolute' }}>
      <Statistic
        title="Active"
        value={11.28}
        precision={2}
        styles={{ content: { color: '#3f8600' } }}
        prefix={<ArrowUpOutlined />}
        suffix="%"
        {...props}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Statistic"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'header', desc: locale.header, version: '6.0.0' },
        { name: 'title', desc: locale.title, version: '6.0.0' },
        { name: 'prefix', desc: locale.prefix, version: '6.0.0' },
        { name: 'content', desc: locale.content, version: '6.0.0' },
        { name: 'suffix', desc: locale.suffix, version: '6.0.0' },
      ]}
    >
      <BlockList />
    </SemanticPreview>
  );
};

export default App;
