import type { ButtonProps as AButtonProps } from 'antd';

export type ExpandType = {
  /** 搜索 */
  type?: AButtonProps['type'] | 'linkButton';
};

export type ButtonProps = Omit<AButtonProps, 'type'> & ExpandType;
