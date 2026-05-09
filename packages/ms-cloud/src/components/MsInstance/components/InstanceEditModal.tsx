import { Form } from 'antd';
import { merge } from 'lodash-es';
import type { MsFormProps } from '@vibe-design/react-pro';
import { MsModal, MsForm } from '@vibe-design/react-pro';

type InstanceEditModalProps = Pick<MsFormProps, 'modalProps' | 'onFinish'> & {
  onClose?: () => void;
};

// 显式类型注解 + 类型断言
const InstanceEditModal = MsModal.create((props: InstanceEditModalProps) => {
  const { modalProps, onFinish } = props;
  const [form] = Form.useForm();
  const modal = MsModal.useModal();

  const handleFinish = async (values: any) => {
    await onFinish?.(values);
    modal.resolve(form.getFieldsValue());
  };

  return (
    <MsForm
      {...props}
      column={1}
      form={form}
      formType="ModalForm"
      modalProps={merge(modal.props, modalProps)}
      onFinish={handleFinish}
    />
  );
});

export default InstanceEditModal;
