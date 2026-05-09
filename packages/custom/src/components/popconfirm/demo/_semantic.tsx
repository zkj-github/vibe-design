import React from 'react';
import { Popconfirm } from '@vibe-design/react';
import type { PopconfirmProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置绝对定位、层级、变换原点、箭头指向和弹层容器样式',
  container: '容器元素，设置背景色、内边距、圆角、阴影、边框和内容展示样式',
  arrow: '箭头元素，设置宽高、位置、颜色和边框样式',
  title: '标题元素，设置标题文本样式和间距',
  content: '描述元素，设置描述文本样式和布局',
};

const BlockList: React.FC<React.PropsWithChildren<PopconfirmProps>> = (props) => {
  const { children, ...rest } = props;
  const divRef = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={divRef} style={{ position: 'absolute', marginTop: 60 }}>
      <Popconfirm
        open
        placement="top"
        autoAdjustOverflow={false}
        getPopupContainer={() => divRef.current!}
        {...rest}
      >
        {children}
      </Popconfirm>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Popconfirm"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'container', desc: locale.container },
        { name: 'title', desc: locale.title },
        { name: 'content', desc: locale.content },
        { name: 'arrow', desc: locale.arrow },
      ]}
    >
      <BlockList title="Confirm" description="Are you sure you want to perform this action?" />
    </SemanticPreview>
  );
};

export default App;
