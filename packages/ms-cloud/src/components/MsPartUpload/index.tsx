import { forwardRef } from 'react';
import useModeRender from '../../hooks/useModeRender';
import PartUploader from './components/PartUpload';
import type { MsPartUploadProps, MsPartUploadRef } from './types';

const MsPartUpload = forwardRef((props: MsPartUploadProps, ref: MsPartUploadRef) => {
  const editDom = <PartUploader ref={ref} {...props} />;

  const readDom = props?.value?.name;

  return useModeRender(props, editDom, readDom);
});

export default MsPartUpload;
