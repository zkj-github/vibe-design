import type { MsTableFiledNames } from '@vibe-design/react-pro/components/MsTable/types';
import type { InputProps, Select, SelectProps } from '@vibe-design/react';
import type { ComponentProps, ReactNode } from 'react';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';

export type PaginationSelectProps = SelectProps & {
  searchKey?: string;
  fieldNames?: MsTableFiledNames;
  dropdownFooterLeftRender?: ReactNode;
  searchInputProps?: InputProps;
};

export type MsPaginationSelectProps = MsFieldBasePropsWithRequest<PaginationSelectProps>;

export type MsPaginationSelectRef = ComponentProps<typeof Select>['ref'];
