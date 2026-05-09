import React from 'react';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { FloatButton } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置悬浮按钮的基础样式、形状尺寸、类型主题、固定定位、层级、阴影、间距等容器样式',
  content: '内容元素，设置按钮内文字内容的字体大小、颜色、对齐、换行等文本显示样式',
  icon: '图标元素，设置按钮内图标的尺寸、颜色、行高、对齐等图标显示样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="FloatButton"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'icon', desc: locale.icon },
        { name: 'content', desc: locale.content },
      ]}
    >
      <FloatButton._InternalPanelDoNotUseOrYouWillBeFired
        type="primary"
        shape="square"
        icon={<QuestionCircleOutlined />}
        content="HELP"
      />
    </SemanticPreview>
  );
};

export default App;
