import type { ButtonProps, PopconfirmProps, TooltipProps } from '@vibe-design/react';
import type React from 'react';

export type MsActionButtonProps = {
  children?: React.ReactNode;
  /** 常规的 tooltip 提示 */
  tooltip?: TooltipProps['title'];
  /** 禁用的 tooltip 提示 */
  disabledTooltip?: TooltipProps['title'];
  /** tooltips 透传配置 */
  tooltipProps?: TooltipProps;
  /** 操作按钮类型 */
  actionsType?: 'button' | 'link' | 'text';
  /** 透传 antd confirm  */
  confirmProps?: PopconfirmProps;
} & Omit<ButtonProps, 'content'>;
