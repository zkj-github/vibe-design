/**
 * title: CIDR IP
 * description: CIDR 表示一个 ip，不同的 cidr 不会影响 ip 的输入范围，cidr 选择器默认禁用。
 */
import { useState } from 'react';
import { MsIp } from '@msxf/antd-ms-cloud';

export default () => {
  const [state, setState] = useState<string>('.../30');

  return (
    <MsIp
      value={state}
      onChange={setState}
      cidrType="ip"
      cidrPrefixRange={[16, 32]}
      style={{ width: 300 }}
    />
  );
};
