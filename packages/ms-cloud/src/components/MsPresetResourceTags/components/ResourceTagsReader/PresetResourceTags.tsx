import { isNil } from 'lodash-es';
import Tags from '../Tags';

type PresetResourceTagsProps = {
  value?: { key: string; value: string }[];
};

function PresetResourceTags(props: PresetResourceTagsProps) {
  const { value } = props;

  if (isNil(value) || value.length === 0) {
    return <>未配置预置标签</>;
  }

  return (
    <>
      <Tags items={value} />
    </>
  );
}

export default PresetResourceTags;
