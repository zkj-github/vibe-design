import type { Ref } from 'react';
import type { MsBaseProps } from '../types';
import type { MonacoDiffEditorProps } from './Diff/types';

export type MsDiffEditorProps = MsBaseProps<MonacoDiffEditorProps>;

export type MsDiffEditorRef = Ref<HTMLInputElement>;
