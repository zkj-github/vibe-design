import type { MsFiledRequestFieldPropsType } from '@vibe-design/react-pro/hooks/useFieldRequest/types';
import type { TreeSelectProps as AntTreeSelectProps, RefSelectProps } from '@vibe-design/react';
import type { Ref } from 'react';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';

export type TreeSelectProps = AntTreeSelectProps &
  MsFiledRequestFieldPropsType & {
    initialLoading?: boolean;
  };

export type MsTreeSelectProps = MsFieldBasePropsWithRequest<TreeSelectProps>;

export type MsTreeSelectRef = Ref<RefSelectProps>;
