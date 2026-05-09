import useModeRender from '../../hooks/useModeRender';
import ResourceTagsEditor from './components/ResourceTagsEditor';
import ResourceTagsReader from './components/ResourceTagsReader';

import type { MsPresetResourceTagsProps } from './types';

const MsPresetResourceTags = (props: MsPresetResourceTagsProps) => {
  const editDom = <ResourceTagsEditor {...props} />;
  const readDom = <ResourceTagsReader {...props} />;

  return useModeRender(props, editDom, readDom);
};

export default MsPresetResourceTags;
