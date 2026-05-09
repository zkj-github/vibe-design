import type { MsTableSearchType } from '@vibe-design/react-pro/components/MsTable/types';
import type { MsFormProps } from '../../types';

export type MsAggrFormProps<P, R, D> = MsFormProps<P, R, D> & {
  searchConfig?: MsTableSearchType<P, R, D>;
  isShowValueInField?: boolean;
};
