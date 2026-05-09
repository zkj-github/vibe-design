import TooltipRef from './tooltip';

type CompoundedComponent = typeof TooltipRef;

const Tooltip = TooltipRef as CompoundedComponent;

export type { TooltipProps } from 'antd';

export default Tooltip;
