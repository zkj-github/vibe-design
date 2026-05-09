/**
 * title: 变体
 * description: 分隔线默认为 `solid` 变体。您可以将其更改为 `dashed` 或 `dotted`。
 */

import React from 'react';
import { Divider } from '@vibe-design/react';

const App: React.FC = () => (
  <>
    <Divider style={{ borderColor: '#7cb305' }}>borderColor</Divider>

    <Divider variant="dotted" style={{ borderColor: '#7cb305' }}>
      Dotted
    </Divider>

    <Divider variant="dashed" style={{ borderColor: '#7cb305' }} dashed>
      Dashed
    </Divider>
  </>
);

export default App;
