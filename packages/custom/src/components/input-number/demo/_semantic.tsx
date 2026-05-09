import React from 'react';
import { InputNumber } from '@vibe-design/react';
import type { InputNumberProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置行内块布局、宽度、边框圆角和重置样式',
  input: '输入框元素，设置字体、行高、文本输入和交互样式',
  prefix: '前缀的包裹元素，设置flex布局、对齐方式和右边距样式',
  suffix: '后缀的包裹元素，设置flex布局、边距和过渡动画样式',
  action: '单个操作按钮元素，设置按钮的样式、悬浮效果和点击交互',
  actions: '操作元素，设置绝对定位、宽度、flex布局和数值调节按钮样式',
};

const Block: React.FC<InputNumberProps> = (props) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <InputNumber
        prefix="￥"
        suffix="RMB"
        defaultValue={100}
        style={{ width: 200 }}
        styles={{ actions: { opacity: 1, width: 24 }, suffix: { marginRight: 28 } }}
        {...props}
      />
      <InputNumber
        defaultValue={100}
        style={{ width: 200 }}
        styles={{ actions: { opacity: 1, width: 24 }, suffix: { marginRight: 28 } }}
        mode="spinner"
        {...props}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="InputNumber"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'prefix', desc: locale.prefix },
        { name: 'input', desc: locale.input },
        { name: 'suffix', desc: locale.suffix },
        { name: 'actions', desc: locale.actions },
        { name: 'action', desc: locale.action },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
