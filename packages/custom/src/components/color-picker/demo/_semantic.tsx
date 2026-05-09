import React from 'react';
import type { ColorPickerProps } from '@vibe-design/react';
import { ColorPicker } from '@vibe-design/react';
import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '触发器容器，包含边框样式、过渡动画、尺寸控制等样式，显示颜色块和文本内容',
  'popup.root': '弹出面板根容器，包含背景色、阴影效果、色彩选择面板、滑块控制和预设颜色等样式',
};

const Block: React.FC<Readonly<ColorPickerProps>> = (props) => {
  const divRef = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={divRef} style={{ height: 300 }}>
      <ColorPicker
        defaultValue="#1677ff"
        open
        {...props}
        getPopupContainer={() => divRef!.current!}
        styles={{
          popup: {
            root: { zIndex: 1 },
          },
        }}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="ColorPicker"
      semantics={[
        { name: 'root', desc: locale.root },
        { name: 'popup.root', desc: locale['popup.root'] },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
