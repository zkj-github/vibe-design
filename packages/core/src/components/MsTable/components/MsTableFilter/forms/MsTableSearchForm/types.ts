import type { MsTableProps } from '@vibe-design/react-pro';
import type { MsSearchFormProps } from '@vibe-design/react-pro/components/MsForm/forms/MsSearchForm/types';
import type { MsTableFormExtraProps } from '../../types';

export type MsTableSearchFormProps<P, R, D> = Omit<MsSearchFormProps<P, R, D>, 'columns'> & {
  columns?: MsTableProps<P, R, D>['columns'];
  extraProps?: MsTableFormExtraProps<P, R, D>;
};
