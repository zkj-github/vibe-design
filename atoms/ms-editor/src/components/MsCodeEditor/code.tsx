import { forwardRef } from 'react';
import MsCode from './Code/code';
import type { MsCodeProps, MsCodeRef } from './types';

const MsFieldCode = forwardRef((props: MsCodeProps, ref: MsCodeRef) => {
  const { mode = 'edit' } = props;

  const editDom = <MsCode ref={ref} {...props} />;

  const readDom = props?.value;

  return mode === 'edit' ? editDom : readDom;
});

export default MsFieldCode;
