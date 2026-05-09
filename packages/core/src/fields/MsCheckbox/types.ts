import type { MsFiledRequestFieldPropsType } from '@vibe-design/react-pro/hooks/useFieldRequest/types';
import type { CheckboxGroupProps as AntCheckboxGroupProps } from '@vibe-design/react';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';
import type { DefaultOptionType } from '@vibe-design/react/lib/esm/components/select';

export type CheckboxProps = Omit<AntCheckboxGroupProps, 'value' | 'defaultValue' | 'onChange'> & {
  value?: any[];
  defaultValue?: any[];
  onChange?: (value: any[], selectOptions: DefaultOptionType[]) => void;
  loading?: boolean;
} & MsFiledRequestFieldPropsType;

export type MsCheckboxProps = MsFieldBasePropsWithRequest<CheckboxProps>;

export type MsCheckboxRef = React.Ref<HTMLDivElement>;
