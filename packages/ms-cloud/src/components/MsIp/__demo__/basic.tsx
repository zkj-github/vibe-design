/**
 * title: 基本使用
 * description:
 */
import { MsIp } from '@msxf/antd-ms-cloud';
import { useState } from 'react';

export default () => {
  const [state, setState] = useState<string>('192.168.0.1');
  return <MsIp value={state} onChange={setState} style={{ width: 300 }} />;
};
