import ButtonRef from './button';
import { Button as AButton } from 'antd';

type CompoundedComponent = typeof ButtonRef & {
  /** @deprecated Please use `Space.Compact` */
  Group: typeof AButton.Group;
};

const Button = ButtonRef as CompoundedComponent;
Button.Group = AButton.Group;

export type { ButtonProps } from 'antd';
export default Button;
