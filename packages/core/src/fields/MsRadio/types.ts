import type { MsFiledRequestFieldPropsType } from '@vibe-design/react-pro/hooks/useFieldRequest/types';
import type { RadioGroupProps as AntRadioGroupProps } from '@vibe-design/react';

import type { Ref } from 'react';
import type { MsFieldBasePropsWithRequest } from '../../components/MsField/types';
import type { DefaultOptionType } from '@vibe-design/react/lib/esm/components/select';

export type RadioProps = Omit<AntRadioGroupProps, 'onChange'> & {
  onChange?: (value: any, option: DefaultOptionType) => void;
  loading?: boolean;
} & MsFiledRequestFieldPropsType;

export type MsRadioProps = MsFieldBasePropsWithRequest<RadioProps>;

export type MsRadioRef = Ref<HTMLDivElement>;
