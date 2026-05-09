import React from 'react';
import { AlertOutlined, BugOutlined, BulbOutlined } from '@ant-design/icons';
import { FloatButton } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，设置悬浮按钮组的容器样式、固定定位、层级、内边距、间距、方向模式等组合布局样式',
  list: '列表元素，设置按钮组列表的Flex布局、圆角、阴影、动画过渡、垂直对齐等列表容器样式',
  item: '列表项元素，设置单个悬浮按钮的样式、尺寸、形状、类型、状态、图标内容等按钮基础样式',
  itemIcon: '列表项图标元素，设置悬浮按钮内图标的尺寸、颜色、对齐等图标显示样式',
  itemContent: '列表项内容元素，设置悬浮按钮内文字内容、徽标、描述等内容区域样式',
  trigger: '触发元素，设置菜单模式下触发按钮的样式、形状、图标、悬停态、展开收起状态等交互样式',
  triggerIcon: '触发图标元素，设置触发按钮内图标的样式、旋转动画、切换状态等图标交互样式',
  triggerContent: '触发内容元素，设置触发按钮内容区域的文字、标识、状态指示等内容样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="FloatButton"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'list', desc: locale.list },
        { name: 'item', desc: locale.item },
        { name: 'itemIcon', desc: locale.itemIcon },
        { name: 'itemContent', desc: locale.itemContent },
        { name: 'trigger', desc: locale.trigger },
        { name: 'triggerIcon', desc: locale.triggerIcon },
        { name: 'triggerContent', desc: locale.triggerContent },
      ]}
      style={{
        paddingTop: 100,
      }}
    >
      <FloatButton._InternalPanelDoNotUseOrYouWillBeFired
        type="primary"
        shape="square"
        items={[
          {
            icon: <AlertOutlined />,
            content: 'warn',
          },
          {
            icon: <BugOutlined />,
            content: 'bug',
          },
          {
            icon: <BulbOutlined />,
            content: 'idea',
          },
        ]}
        trigger="hover"
        open
        content="back"
      />
    </SemanticPreview>
  );
};

export default App;
