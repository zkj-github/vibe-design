/**
 * title: 表单布局
 * description: 在默认 vertical 下，label 会获得加粗
 */
import type { MsFormColumns } from '@vibe-design/react-pro';

import { MsForm } from '@vibe-design/react-pro';
import { Form } from '@vibe-design/react';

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

  const [form] = Form.useForm();

  const layout = Form.useWatch('layout', form);

  const columns: MsFormColumns = [
    {
      title: '模式',
      dataIndex: 'layout',
      valueType: 'radio',
      valueEnum: { horizontal: 'horizontal', vertical: 'vertical' },
      fieldProps: { optionType: 'button' },
      initialValue: 'horizontal',
      mode: 'edit',
    },
    {
      title: '输入类组件',
      valueType: 'group',
      columns: [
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
      ],
    },
  ];

  return <MsForm valuesNormal form={form} onFinish={onFinish} columns={columns} layout={layout} />;
};
