import type { MsFormColumnType } from '@vibe-design/react-pro';
import type { ComponentsMap, InnerComponentMap } from '@vibe-design/react-pro/components/MsField/config';
import type { RcFieldItem, RcRulesConfig } from './components/RulesConfig';
import type { MsFieldBaseProps, MsFieldProps } from '@vibe-design/react-pro/components/MsField/types';
import type { Ref } from 'react';

type InnerKeys = keyof InnerComponentMap;
// 前期类型只要基础MsField类型,剔除复杂类型，后期测试在继续支持
export type RcValueType = keyof Omit<
  ComponentsMap,
  | InnerKeys
  | 'textArea'
  | 'search'
  | 'upload'
  | 'group'
  | 'collapse'
  | 'empty'
  | 'progress'
  | 'avatar'
  | 'image'
  | 'formList '
  | 'formTable'
  | 'partUpload'
  | 'userGroup'
>;

export type MsRulesConfigRef = Ref<HTMLDivElement>;

export type MsRulesConfigProps<D = any> = MsFieldProps<any> &
  MsFormColumnType<D> &
  MsFieldBaseProps<RcRulesConfig> & {
    columns: RcFieldItem<D>[];
  };

export type rulesConfigFormColumns<D = any> = MsFieldProps<any> &
  MsFormColumnType<D> &
  MsFieldBaseProps<RcRulesConfig> & { columns?: RcFieldItem<D>[] };

export type MsJson =
  | string
  | number
  | boolean
  | null
  | { [key: string]: MsJson | undefined }
  | MsJson[];
