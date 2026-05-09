import type { AvatarProps as AntdAvatarProps } from 'antd';

export type ExpandType = {
  /** 遮罩 */
  mask?: boolean;
};

export type AvatarProps = AntdAvatarProps & ExpandType;
