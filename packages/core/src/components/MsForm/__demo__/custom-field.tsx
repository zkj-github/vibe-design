/**
 * title: 自定义字段
 * description: 通过 `fieldRender` 自定义编辑状态组件，通过 `fieldReadRender` 自定义查看状态组件。
 */
import type { MsFormColumns } from '@vibe-design/react-pro';
import { MsForm } from '@vibe-design/react-pro';
import { Input } from '@vibe-design/react';

/** 编辑组件 */
const EditField = (props: { id?: string; value?: string; onChange?: (event: any) => void }) => {
  const { id, value, onChange } = props;

  return (
    <div id={id}>
      <Input value={value} onChange={onChange} />
    </div>
  );
};

/** 只读组件 */
const ReadField = (props: { id?: string; value?: string; onChange?: (event: any) => void }) => {
  const { id, value } = props;

  return <div id={id}>{value}</div>;
};

export default () => {
  const onFinish = async (values: any) => {
    console.log('submit', values);
  };

  const columns: MsFormColumns = [
    {
      title: '编辑状态',
      dataIndex: 'edit',
      fieldRender: <EditField />,
      initialValue: '自定义编辑',
    },
    {
      title: '只读状态',
      dataIndex: 'read',
      mode: 'read',
      fieldReadRender: <ReadField />,
      initialValue: '自定义只读',
    },
  ];

  return <MsForm onFinish={onFinish} columns={columns} />;
};
