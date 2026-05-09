import type { TooltipProps } from '@vibe-design/react';
import { Tooltip } from '@vibe-design/react';

const TooltipWrap = ({
  showTooltip,
  children,
  ...toolTipProps
}: TooltipProps & { showTooltip?: boolean }) => {
  if (showTooltip) {
    return <Tooltip {...toolTipProps}>{children}</Tooltip>;
  }

  return children;
};

export default TooltipWrap;
