/**
 * title: 标题类型
 * description: 由于设计规范默认是 gradient。
 */
import { MsForm } from '@vibe-design/react-pro';

export default () => {
  return (
    <MsForm
      noCard
      submitter={{ render: () => null }}
      columns={[
        {
          title: '标题 - common',
          valueType: 'group',
          fieldProps: { titleType: 'common' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - gradient',
          valueType: 'group',
          fieldProps: { titleType: 'gradient' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - flag',
          valueType: 'group',
          fieldProps: { titleType: 'flag' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
        {
          title: '标题 - block',
          valueType: 'group',
          fieldProps: { titleType: 'block' },
          columns: [
            {
              title: '姓名',
              dataIndex: 'name',
            },
          ],
        },
      ]}
    />
  );
};
