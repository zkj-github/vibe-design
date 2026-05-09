/**
 * title: MsDescriptions
 * description:
 * background: "#f0f3f4"
 */
import type { MsDescriptionsColumns } from '@vibe-design/react-pro';
import { MsDescriptions } from '@vibe-design/react-pro';
import { MsPresetResourceTags, MsResourceTags } from '@msxf/antd-ms-cloud';

const request = () => {
  return new Promise((resolve) => {
    const res = {
      data: { gri: 'msxf:ECS:16:171576359951909:ecs/ecs-v059inqruutv56440s' },
    };
    setTimeout(() => resolve(res), 2000);
  });
};

export default () => {
  const columns: MsDescriptionsColumns = [
    {
      title: '资源标签',
      dataIndex: 'gri',
      editable: true,
      fieldReadRender: <MsPresetResourceTags mode="read" />,
    },
    {
      title: '资源组',
      dataIndex: ['resource', 'resourceGroupModel', 'groupName'],
    },
  ];

  return (
    <MsDescriptions
      title="MsDescriptions请求"
      column={2}
      // 如果后端返回 gri 键名是其他的，在 MsResourceTags.mergeResourceRequest 第二个参数修改
      request={MsResourceTags.mergeResourceRequest(
        request,
        // 后端返回 gri 的键名
        'gri',
      )}
      columns={columns}
    />
  );
};
