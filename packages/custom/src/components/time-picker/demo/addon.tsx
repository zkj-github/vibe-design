/**
 * title: 附加内容
 * description: 在 `TimePicker` 选择框底部显示自定义的内容。
 */

import React, { useState } from 'react';
import { Button, TimePicker } from '@vibe-design/react';

const App: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <TimePicker
      open={open}
      onOpenChange={setOpen}
      renderExtraFooter={() => (
        <Button size="small" type="primary" onClick={() => setOpen(false)}>
          OK
        </Button>
      )}
    />
  );
};

export default App;
