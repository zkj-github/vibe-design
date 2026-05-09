import type { ButtonProps } from '@vibe-design/react';
import { Button, Popconfirm, Tooltip } from '@vibe-design/react';
import type { MsActionButtonProps } from './types';
import { useActionContext } from '../../contexts/action';
import { MsConfirm } from '@vibe-design/react-pro';
import MsActionsConfirm from '../MsActionsConfirm';
import { useLocale } from '@vibe-design/react-pro/locale';
import { forwardRef } from 'react';

const MsActionButton = forwardRef<HTMLButtonElement, MsActionButtonProps>((props, ref) => {
  const {
    children,
    popover,
    tooltipProps,
    disabledTooltip,
    tooltip,
    actionsType,
    confirmProps,
    onClick,
    ...restProps
  } = props;

  const { inMenu } = useActionContext();
  const { currentLocale } = useLocale('MsActions');

  /**
   * 重写 onClick 事件，增加 confirm 逻辑
   */
  const handleClick: ButtonProps['onClick'] = (event) => {
    onClick?.(event);
    if (inMenu && confirmProps) {
      MsConfirm.open(MsActionsConfirm, confirmProps);
    }
  };

  function renderButton() {
    if (actionsType === 'link') {
      return (
        <Button
          ref={ref}
          block
          size="small"
          type="link"
          {...restProps}
          onClick={handleClick}
          style={{ padding: 0, textAlign: 'left', ...restProps.style }}
        >
          {children}
        </Button>
      );
    }

    if (actionsType === 'text') {
      return (
        <Button
          ref={ref}
          block
          type="text"
          size="small"
          {...restProps}
          onClick={handleClick}
          style={{ textAlign: 'left', ...restProps.style }}
        >
          {children}
        </Button>
      );
    }

    return (
      <Button ref={ref} {...restProps} onClick={handleClick}>
        {children}
      </Button>
    );
  }

  function renderButtonWithConfirm() {
    if (confirmProps) {
      if (inMenu) {
        return renderButton();
      } else {
        return (
          // @ts-ignore 因为 title 是必填的
          <Popconfirm disabled={props.disabled} title={currentLocale.confirm} {...confirmProps}>
            {renderButton()}
          </Popconfirm>
        );
      }
    }
    return renderButton();
  }

  // 禁用 tooltip
  if (disabledTooltip && restProps?.disabled) {
    return (
      <Tooltip
        title={disabledTooltip}
        trigger="hover"
        placement="bottom"
        mouseLeaveDelay={0}
        {...tooltipProps}
      >
        {renderButtonWithConfirm()}
      </Tooltip>
    );
  }

  // 常规 tooltip
  if (tooltip) {
    return (
      <Tooltip title={tooltip} trigger="hover" placement="bottom" {...tooltipProps}>
        {renderButtonWithConfirm()}
      </Tooltip>
    );
  }

  return renderButtonWithConfirm();
});

export default MsActionButton;
