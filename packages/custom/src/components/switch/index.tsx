import SwitchRef from './switch';

import type { Switch as ASwitch } from 'antd';

type CompoundedComponent = typeof ASwitch;

const Switch = SwitchRef as CompoundedComponent;

export type { TooltipProps } from 'antd';
export type { SwitchProps } from 'antd';

export default Switch;
