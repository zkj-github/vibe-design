import type { MsDescriptionsColumnType } from '@vibe-design/react-pro/components';
import { Button, Tooltip } from '@vibe-design/react';

type ActionsFieldProps<D> = { column: MsDescriptionsColumnType<D> };

/**
 * 自定义操作按钮组件
 * @returns
 */
function ActionsField<D>(props: ActionsFieldProps<D>) {
  const { column } = props;

  if (!column?.actions) return null;

  return (
    <>
      {column.actions.map((action, index) => {
        const { label, title, ...btnProps } = action;
        return (
          <Tooltip title={title} key={index}>
            <Button size="small" type="link" {...btnProps}>
              {label}
            </Button>
          </Tooltip>
        );
      })}
    </>
  );
}

export default ActionsField;
