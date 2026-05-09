import useModeRender from '../../hooks/useModeRender';
import ResourceTagsEditor from './components/ResourceTagsEditor';
import ResourceTagsReader from './components/ResourceTagsReader';

import type { MsResourceTagsProps } from './types';

const MsResourceTags = (props: MsResourceTagsProps) => {
  const editDom = <ResourceTagsEditor {...props} />;
  const readDom = <ResourceTagsReader {...props} />;

  return useModeRender(props, editDom, readDom);
};

export default MsResourceTags;
