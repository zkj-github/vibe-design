import type { Ref } from 'react';
import type { MsBaseProps } from '../types';
import type { MonacoEditorProps } from './Code/types';

export type CodeProps = MonacoEditorProps;

export type MsCodeProps = MsBaseProps<CodeProps>;

export type MsCodeRef = Ref<HTMLInputElement>;
