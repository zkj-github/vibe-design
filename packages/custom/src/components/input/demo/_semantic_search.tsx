import React from 'react';
import { EditOutlined, UserOutlined } from '@ant-design/icons';
import { Input } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素',
  input: '输入框元素',
  prefix: '前缀的包裹元素',
  suffix: '后缀的包裹元素',
  count: '文字计数元素',
  'button.root': '按钮根元素',
  'button.icon': '按钮图标元素',
  'button.content': '按钮内容元素',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Input.Search"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'prefix', desc: locale.prefix },
        { name: 'input', desc: locale.input },
        { name: 'suffix', desc: locale.suffix },
        { name: 'count', desc: locale.count },
        { name: 'button.root', desc: locale['button.root'] },
        { name: 'button.icon', desc: locale['button.icon'] },
        { name: 'button.content', desc: locale['button.content'] },
      ]}
    >
      <Input.Search
        loading
        enterButton="Searching..."
        showCount
        prefix={<UserOutlined />}
        suffix={<EditOutlined />}
        defaultValue="Hello, Ant Design"
      />
    </SemanticPreview>
  );
};

export default App;
