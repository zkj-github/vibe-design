import type { MsFieldBasePropsWithRequest } from '@vibe-design/react-pro/components/MsField/types';
import type { AutoCompleteProps as AntAutoCompleteProps } from '@vibe-design/react';
import type { Ref } from 'react';

type AutoCompleteProps = AntAutoCompleteProps & { loading?: boolean };

export type MsAutoCompleteProps = MsFieldBasePropsWithRequest<AutoCompleteProps>;

export type MsAutoCompleteRef = Ref<HTMLDivElement>;
