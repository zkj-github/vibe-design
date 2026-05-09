import { Skeleton } from 'antd';
import { forwardRef } from 'react';
import useModeRender from '../../hooks/useModeRender';
import ResourceType from './resourceType';
import { getResourceTypeList } from './service';
import type { MsResourceTypeProps, MsResourceTypeRef } from './types';
import { useFieldRequest } from '@vibe-design/react-pro';

/**
 * 资源类型选择器
 */
const MsResourceType = forwardRef((props: MsResourceTypeProps, ref: MsResourceTypeRef) => {
  const { mode = 'edit' } = props;

  const { initialLoading, loading, label, fieldProps } = useFieldRequest({
    request: getResourceTypeList,
    postRes: (res) => res?.data?.list,
    valueEnumFiledNames: { label: 'resourceTypeName', value: 'resourceTypeCode' },
    ...props,
  });

  const editDom = (
    <ResourceType {...fieldProps} loading={loading} ref={ref} initialLoading={initialLoading} />
  );

  const readDom = label;

  const dom = useModeRender(props, editDom, readDom);

  if (mode === 'read' && loading) {
    return <Skeleton.Input block active size="small" />;
  }

  return dom;
});

export default MsResourceType;
