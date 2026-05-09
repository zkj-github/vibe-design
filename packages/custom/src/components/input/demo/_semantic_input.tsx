import React from 'react';
import { EditOutlined, UserOutlined } from '@ant-design/icons';
import { Input } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含相对定位、行内块布局、宽度、最小宽度、内边距、颜色、字体、行高、圆角、过渡动画等输入框容器的基础样式',
  input: '输入框元素，包含输入框的核心交互样式和文本输入相关的样式',
  prefix: '前缀的包裹元素，包含前缀内容的布局和样式',
  suffix: '后缀的包裹元素，包含后缀内容的布局和样式',
  count: '文字计数元素，包含字符计数显示的字体和颜色样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Input"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'prefix', desc: locale.prefix },
        { name: 'input', desc: locale.input },
        { name: 'suffix', desc: locale.suffix },
        { name: 'count', desc: locale.count },
      ]}
    >
      <Input
        showCount
        prefix={<UserOutlined />}
        suffix={<EditOutlined />}
        defaultValue="Hello, Ant Design"
      />
    </SemanticPreview>
  );
};

export default App;
