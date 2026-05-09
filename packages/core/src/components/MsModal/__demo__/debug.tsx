/**
 * title: 开发调试
 * description:
 * debug: true
 */

import { MsModal } from '@vibe-design/react-pro';
import { Button } from '@vibe-design/react';

const MyModal = MsModal.create((props: { title: string }) => {
  const { title } = props;
  const modal = MsModal.useModal();

  const handleOk = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('');
        modal.resolve('hello world');
        modal.close();
      }, 2000);
    });
  };

  return <MsModal {...modal.props} onOk={handleOk} title={title} destroyOnHidden={false} />;
});

export default () => {
  const handleOpen = () => {
    MsModal.open(MyModal, { title: '你好你好' }).then(console.log);
  };

  return (
    <>
      <Button onClick={handleOpen}>打开</Button>
    </>
  );
};
