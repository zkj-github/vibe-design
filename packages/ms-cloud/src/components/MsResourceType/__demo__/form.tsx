/**
 * title: MsForm
 * description:
 */
import { MsForm } from '@vibe-design/react-pro';
import { MsResourceType } from '@msxf/antd-ms-cloud';

export default () => {
  return (
    <MsForm
      columns={[
        {
          title: '资源类型',
          dataIndex: 'type',
          fieldRender: <MsResourceType />,
        },
      ]}
    />
  );
};
