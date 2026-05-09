/**
 * title: 基本使用
 * description: 基本使用
 */
import type { MsFormColumns } from '@vibe-design/react-pro';

import { MsForm } from '@vibe-design/react-pro';

const enumRequest = (params: any) => {
  console.log('enum request', params);

  const data = [
    { label: '专有网络', value: 1 },
    { label: '私有网络', value: 2 },
    { label: '自定义网络', value: 3 },
  ];
  return new Promise((resolve) => {
    const res = {
      data: data,
    };
    setTimeout(() => resolve(res), 2000);
  });
};

export default () => {
  const onFinish = async (values: any) => {
    console.log('submit', values);
  };

  const columns: MsFormColumns = [
    {
      title: 'Input',
      dataIndex: 'name',
    },
    {
      title: 'Number',
      dataIndex: 'storage',
      valueType: 'number',
      fieldProps: {
        suffixRender: 'GB',
      },
    },
    {
      title: '透传枚举',
      dataIndex: 'select',
      valueType: 'select',
      initialValue: 2,
      valueEnum: [
        { label: '一', value: 1 },
        { label: '二', value: 2 },
      ],
    },
    {
      title: '远程请求',
      dataIndex: 'network',
      valueType: 'select',
      request: enumRequest,
      fieldProps: {
        defaultSelectFirst: true,
        refreshButton: true,
      },
    },
  ];

  return <MsForm valuesNormal onFinish={onFinish} columns={columns} />;
};
