import Table from './components/MsTableWrapper';
import useEditableRow from './hooks/useEditableRow';
import type { MsTableColumnStateType } from './types';
import { useTablePopoverContext } from './contexts/popover';

type CompoundedComponent = typeof Table & {
  useEditableRow: typeof useEditableRow;
  useTablePopoverContext: typeof useTablePopoverContext;
};

const MsTable = Table as CompoundedComponent;

MsTable.useEditableRow = useEditableRow;
MsTable.useTablePopoverContext = useTablePopoverContext;

export type {
  MsTableActionType,
  MsTableColumns,
  MsTableColumnType,
  MsTableEditableActionType,
  MsTableEditableType,
  MsTableProps,
  MsTableSearchType,
  MsTableToolbarType,
} from './types';
export type { MsTableColumnStateType };

export default MsTable;
