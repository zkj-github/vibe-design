/**
 * title: 基本使用
 * description:
 */
import { MsResourceType } from '@msxf/antd-ms-cloud';
import { useState } from 'react';

export default () => {
  const [value, onChange] = useState<string[]>();

  return <MsResourceType value={value} onChange={onChange} style={{ minWidth: 400 }} />;
};
