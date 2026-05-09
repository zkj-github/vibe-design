import type { MsFiledRequestFieldPropsType } from '@vibe-design/react-pro/hooks/useFieldRequest/types';
import type { CascaderProps as AntCascaderProps } from '@vibe-design/react';
import type { PropsWithChildren, ReactElement, Ref } from 'react';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';
import type {
  BaseOptionType,
  CascaderRef,
  DefaultOptionType,
} from '@vibe-design/react/lib/esm/components/cascader';

export type CascaderProps<
  OptionType extends DefaultOptionType = DefaultOptionType,
  ValueField extends keyof OptionType = keyof OptionType,
  Multiple extends boolean = boolean,
> = Omit<
  AntCascaderProps<OptionType, ValueField, Multiple>,
  'value' | 'defaultValue' | 'onChange'
> & {
  value?: any;
  defaultValue?: any;
  onChange?: (value: any, options: OptionType[] | OptionType[][]) => void;
  enableFullValueInitializer?: boolean;
  initialLoading?: boolean;
  loadChildrenData?: (data: any) => Promise<any>;
} & MsFiledRequestFieldPropsType;

export type MsCascaderProps<
  OptionType extends DefaultOptionType = DefaultOptionType,
  ValueField extends keyof OptionType = keyof OptionType,
  Multiple extends boolean = boolean,
> = MsFieldBasePropsWithRequest<CascaderProps<OptionType, ValueField, Multiple>>;

export type MsCascaderRef = Ref<CascaderRef>;

export type MsCascaderComponentType = <
  OptionType extends DefaultOptionType | BaseOptionType = DefaultOptionType,
>(
  props: PropsWithChildren<MsCascaderProps<OptionType>> & React.RefAttributes<CascaderRef>,
) => ReactElement;
