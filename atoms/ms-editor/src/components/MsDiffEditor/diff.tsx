import { forwardRef } from 'react';
import MsDiff from './Diff/diff';

import type { MsDiffEditorProps, MsDiffEditorRef } from './types';

const MsDiffEditor = forwardRef((props: MsDiffEditorProps, ref: MsDiffEditorRef) => {
  const { mode = 'edit' } = props;

  const editDom = <MsDiff ref={ref} {...props} />;

  const readDom = <MsDiff ref={ref} {...props} />;

  return mode === 'edit' ? editDom : readDom;
});

export default MsDiffEditor;
