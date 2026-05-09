import type { Ref } from 'react';
import { forwardRef } from 'react';

import useModeRender from '../../hooks/useModeRender';
import Ip from './ip';

import type { MsIpProps, MsIpRef } from './types';

const MsIp = forwardRef((props: MsIpProps, ref: Ref<MsIpRef>) => {
  const editDom = <Ip ref={ref} {...props} />;

  const readDom = props?.value;

  return useModeRender(props, editDom, readDom);
});

export default MsIp;

export type { MsIpProps, MsIpRef };
