import React from 'react';
import { Divider } from '@vibe-design/react';
import type { DividerProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含边框顶部样式、分隔线样式等分割线容器的基础样式',
  content: '内容元素，包含行内块显示、内边距等分割线文本内容的样式',
  rail: '背景条元素，包含边框顶部样式等分割线连接条的样式',
};

const Block: React.FC<DividerProps> = (props) => {
  return (
    <div>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi
        ista probare, quae sunt a te dicta? Refert tamen, quo modo.
      </p>
      <Divider {...props} />
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi
        ista probare, quae sunt a te dicta? Refert tamen, quo modo.
      </p>
      <Divider {...props}>Solid</Divider>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi
        ista probare, quae sunt a te dicta? Refert tamen, quo modo.
      </p>
      <Divider titlePlacement="left" variant="dotted" {...props}>
        Dotted
      </Divider>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi
        ista probare, quae sunt a te dicta? Refert tamen, quo modo.
      </p>
      <Divider titlePlacement="right" variant="dashed" {...props}>
        Dashed
      </Divider>
      These
      <Divider orientation="vertical" {...props} />
      are
      <Divider orientation="vertical" {...props} />
      vertical
      <Divider orientation="vertical" {...props} />
      Dividers
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Divider"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'rail', desc: locale.rail },
        { name: 'content', desc: locale.content },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
