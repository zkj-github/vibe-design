import type { TooltipProps } from 'antd';
import { Tooltip as AntdTooltip } from 'antd';
import type { TooltipRef } from 'antd/es/tooltip';
import React from 'react';

const InternalTooltip = React.forwardRef<TooltipRef, TooltipProps>((props, ref) => {
  return <AntdTooltip ref={ref} {...props} />;
});

export default InternalTooltip;
