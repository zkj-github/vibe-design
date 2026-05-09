import React from 'react';
import { Button, Drawer, Typography } from '@vibe-design/react';
import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素，包含固定定位、层级控制、指针事件、颜色等抽屉容器的基础样式和布局控制',
  mask: '遮罩层元素，包含绝对定位、层级、背景色、指针事件等遮罩层的样式和交互控制',
  section: 'Drawer 容器元素，包含flex布局、宽高、溢出控制、背景色、指针事件等抽屉主体的样式',
  header: '头部元素，包含flex布局、对齐方式、内边距、字体大小、行高、下边框等头部区域的样式',
  body: '内容元素，包含flex占比、最小尺寸、内边距、溢出滚动等内容区域的展示和布局样式',
  footer: '底部元素，包含flex收缩、内边距、上边框等底部操作区域的样式',
  title: '标题元素，包含flex占比、外边距、字体权重、字体大小、行高等标题文字的样式',
  extra: '额外元素，包含flex固定布局等额外操作内容的样式控制',
  dragger:
    '拖拽元素，用于调整抽屉大小的拖拽手柄，包含绝对定位、背景透明、指针事件控制、hover状态样式、拖拽状态样式等',
  close: '关闭按钮元素，包含按钮的基础样式',
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Drawer"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'mask', desc: locale.mask, version: '5.13.0' },
        { name: 'section', desc: locale.section, version: '6.0.0' },
        { name: 'header', desc: locale.header, version: '5.13.0' },
        { name: 'title', desc: locale.title, version: '6.0.0' },
        { name: 'extra', desc: locale.extra, version: '6.0.0' },
        { name: 'body', desc: locale.body, version: '5.13.0' },
        { name: 'footer', desc: locale.footer, version: '5.13.0' },
        { name: 'dragger', desc: locale.dragger, version: '6.0.0' },
        { name: 'close', desc: locale.close, version: '6.1.0' },
      ]}
    >
      <Drawer
        title="Title"
        placement="right"
        footer={<Typography.Link>Footer</Typography.Link>}
        open
        getContainer={false}
        extra={<Button>Cancel</Button>}
        size={300}
        resizable={{}}
      >
        <p>Some contents...</p>
      </Drawer>
    </SemanticPreview>
  );
};

export default App;
