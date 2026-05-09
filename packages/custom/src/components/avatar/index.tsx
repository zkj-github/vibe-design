import AvatarRef from './avatar';
import { Avatar as AntdAvatar } from 'antd';
export type { AvatarProps } from './types';

const Avatar = AvatarRef as typeof AvatarRef & {
  Group: typeof AntdAvatar.Group;
};

Avatar.Group = AntdAvatar.Group;
export default Avatar;
