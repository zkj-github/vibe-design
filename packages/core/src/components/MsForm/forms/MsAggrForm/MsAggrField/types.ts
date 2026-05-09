import type { FormInstance } from '@vibe-design/react';
import type { MsFormColumnType } from '../../../index';
import type { MsTableColumnType } from '@vibe-design/react-pro/components/MsTable';

export type MsAggrFieldProps = MsFormColumnType &
  Pick<MsTableColumnType, 'splitFilterTags'> & {
    id?: string;
    form?: FormInstance;
    isShowValueInField?: boolean;
    actionRef?: React.Ref<MsAggrFieldActionType>;
  };

export type MsAggrFieldActionType = { search: () => void };
