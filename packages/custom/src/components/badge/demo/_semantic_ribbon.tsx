import React from 'react';
import { Badge, Card } from '@vibe-design/react';
import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置相对定位和包装容器样式',
  indicator: '指示器元素，设置绝对定位、内边距、背景色、圆角和缎带样式',
  content: '文本元素，设置文本颜色和缎带内容显示样式',
};

const BlockList: React.FC = (props) => {
  return (
    <div style={{ width: '100%' }}>
      <Badge.Ribbon {...props} text="Hippies" color="pink">
        <Card title="Pushes open the window" size="small">
          and raises the spyglass.
        </Card>
      </Badge.Ribbon>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Badge"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'indicator', desc: locale.indicator, version: '6.0.0' },
        { name: 'content', desc: locale.content, version: '6.0.0' },
      ]}
    >
      <BlockList />
    </SemanticPreview>
  );
};

export default App;
