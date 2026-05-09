/**
 * title: 基本使用
 */

import { MsCopy } from '@vibe-design/react-pro';
import { Button } from '@vibe-design/react';

export default () => {
  return (
    <MsCopy text="abcdefg">
      <Button>点击复制</Button>
    </MsCopy>
  );
};
