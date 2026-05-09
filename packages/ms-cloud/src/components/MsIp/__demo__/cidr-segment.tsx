/**
 * title: CIDR 网段
 * description: CIDR 表示一个网段，不同的 cidr 会影响网段的输入范围
 */
import { MsIp } from '@msxf/antd-ms-cloud';
import { useState } from 'react';

export default () => {
  const [state, setState] = useState<string>();

  return (
    <MsIp
      value={state}
      onChange={setState}
      cidrType="segment"
      cidrPrefixRange={[0, 32]}
      style={{ width: 300 }}
    />
  );
};
