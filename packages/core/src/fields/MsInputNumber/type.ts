import type { MsFieldBaseProps } from '@vibe-design/react-pro/components/MsField/types';
import type { InputNumberProps } from '@vibe-design/react';
import type { InputFocusOptions } from '@vibe-design/react/lib/esm/components/input';

export type MsInputNumberProps = MsFieldBaseProps<
  InputNumberProps & { onSearch?: (value: number) => void }
>;
export interface InputNumberRef extends HTMLInputElement {
  focus: (options?: InputFocusOptions) => void;
  blur: () => void;
  nativeElement: HTMLElement;
}

export type MsInputNumberRef = InputNumberRef;
