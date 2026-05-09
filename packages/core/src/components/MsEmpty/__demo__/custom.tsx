/**
 * title: 自定义
 * description:
 */

import { MsEmpty, MsIconFont } from '@vibe-design/react-pro';
import { Empty } from '@vibe-design/react';

export default () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        flexWrap: 'wrap',
      }}
    >
      <MsEmpty image={Empty.PRESENTED_IMAGE_SIMPLE} />
      <MsEmpty
        image={
          <MsIconFont
            type="icon-order-list"
            compatibleType="icon-ram-permission"
            style={{ fontSize: 50 }}
          />
        }
      />
      <MsEmpty
        imageStyle={{ width: 50, height: 50 }}
        image="http://doc.msxf.local/service/img/getImg/doc/doc/img/1838032857517490177/1.png"
      />
    </div>
  );
};
