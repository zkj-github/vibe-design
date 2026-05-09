import { Avatar as AntdAvatar } from 'antd';
import type { AvatarProps } from './types';
import { CameraOutlined } from '@ant-design/icons';
import { tMask } from '../design/color';
import React from 'react';

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>((props, ref) => {
  const { mask, ...restProps } = props;

  if (mask) {
    return (
      <div
        style={{
          position: 'relative',
        }}
      >
        <AntdAvatar ref={ref} style={{ zIndex: -1 }} {...restProps} />
        <div
          style={{
            backgroundColor: `${tMask.primary}`,
            zIndex: 1,
            borderRadius: '50%',
            width: '100%',
            height: '100%',
            position: 'absolute',
            inset: '0%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CameraOutlined
            style={{
              fontSize: '14px',
              color: '#fff',
            }}
          />
        </div>
      </div>
    );
  }

  return <AntdAvatar ref={ref} {...restProps} />;
});

export default Avatar;
