import type { SelectProps as ASelectProps } from 'antd';

export type ExpandType = {
  /** 搜索 */
  searchPlaceholder?: string;
};

export type SelectProps<T extends any = any> = ASelectProps<T> & ExpandType;
