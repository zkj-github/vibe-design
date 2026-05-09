import { EditOutlined } from '@ant-design/icons';
import type { EditConfig } from '@vibe-design/react-pro/components/MsForm/types';
import { cloneDeepWithReactNode } from '@vibe-design/react-pro/utils';
import { Button, Tooltip } from '@vibe-design/react';
import { isObject } from 'lodash-es';
import { useContext } from 'react';
import { MsDescriptionsEditContext } from '../../../contexts/edit';
import type { MsDescriptionsColumnType } from '../../../types';

type EditableTitleProps<D> = {
  titleColumn?: MsDescriptionsColumnType<D>;
};

function EditableTitle<D>(props: EditableTitleProps<D>) {
  const { titleColumn } = props;
  const { openEditor } = useContext(MsDescriptionsEditContext);

  const editable = titleColumn?.editable as EditConfig<D>;

  if (!editable) return null;

  if (isObject(editable) && editable.type === 'none') return null;

  const { editIcon = <EditOutlined />, editText, editTooltip } = editable;

  function handleClick() {
    if (titleColumn) {
      openEditor(cloneDeepWithReactNode(titleColumn));
    }
  }

  return (
    <Tooltip title={editTooltip}>
      <Button size="small" type="link" icon={editIcon} onClick={handleClick}>
        {editText}
      </Button>
    </Tooltip>
  );
}

export default EditableTitle;
