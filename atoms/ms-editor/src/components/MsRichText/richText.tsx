import { forwardRef } from 'react';
import RichText from './RichText/index';
import type { MsRichTextProps, MsRichTextRef } from './types';

const MsRichText = forwardRef((props: MsRichTextProps, ref: MsRichTextRef) => {
  const { mode = 'edit' } = props;

  const editDom = <RichText ref={ref} {...props} />;

  const readDom = <RichText ref={ref} toolbar={false} readOnly={true} {...props} />;

  return mode === 'edit' ? editDom : readDom;
});

export default MsRichText;
