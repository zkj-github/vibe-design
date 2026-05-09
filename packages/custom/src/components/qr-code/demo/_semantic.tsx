import React from 'react';
import { QRCode } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置flex布局、内边距、背景色、边框、圆角和相对定位样式',
  cover: '遮罩层元素，设置绝对定位、层级、背景色和加载状态覆盖样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="QRCode"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'cover', desc: locale.cover },
      ]}
    >
      <QRCode value="https://ant.design" status="loading" />
    </SemanticPreview>
  );
};

export default App;
