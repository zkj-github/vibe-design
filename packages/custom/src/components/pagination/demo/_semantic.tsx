import React from 'react';
import { Pagination } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置flex布局、对齐方式、换行和列表样式',
  item: '页码元素，设置尺寸、内边距、边框、背景色、悬停态和激活态样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Pagination"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'item', desc: locale.item, version: '6.0.0' },
      ]}
    >
      <Pagination defaultCurrent={1} total={50} />
    </SemanticPreview>
  );
};

export default App;
