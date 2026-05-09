import React from 'react';
import { message } from '@vibe-design/react';
import SemanticPreview from '../../../common/SemanticPreview';

const { _InternalPanelDoNotUseOrYouWillBeFired: InternalPanel } = message;

const locale = {
  root: '根元素，设置固定定位、层级、内边距、背景色、圆角、阴影和动画样式',
  icon: '图标元素，设置字体大小、右边距和状态颜色样式',
  content: '内容元素，设置行内块布局、文字颜色和内容展示样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Message"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'icon', desc: locale.icon, version: '6.0.0' },
        { name: 'content', desc: locale.content, version: '6.0.0' },
      ]}
    >
      <InternalPanel type="success" content="Hello, Ant Design!" />
    </SemanticPreview>
  );
};

export default App;
