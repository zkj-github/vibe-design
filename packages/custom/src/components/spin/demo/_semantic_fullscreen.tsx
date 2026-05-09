import React from 'react';
import { Spin } from '@vibe-design/react';
import type { SpinProps } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  mask: '遮罩层元素',
  indicator: '指示器元素',
};

const SpinBlock: React.FC<Readonly<SpinProps>> = (props) => {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <div style={{ position: 'relative', width: '100%', height: 150 }}>
        <Spin
          percent={0}
          fullscreen
          styles={{ mask: { position: 'absolute', height: '100%', width: '100%' } }}
          {...props}
        />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Spin"
      semantics={[
        { name: 'mask', desc: locale.mask, version: '6.0.0' },
        { name: 'indicator', desc: locale.indicator, version: '6.0.0' },
      ]}
    >
      <SpinBlock />
    </SemanticPreview>
  );
};

export default App;
