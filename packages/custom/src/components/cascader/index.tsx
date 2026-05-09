import { Cascader as AntdCascader } from 'antd';
import InternalCascader from './cascader';

export type {
  CascaderAutoProps,
  CascaderProps,
  CascaderPanelAutoProps,
  CascaderPanelProps,
} from 'antd';

export type { BaseOptionType, CascaderRef, DefaultOptionType } from 'antd/es/cascader';

const Cascader = InternalCascader as typeof AntdCascader & {
  Panel: typeof AntdCascader.Panel;
  SHOW_PARENT: typeof AntdCascader.SHOW_PARENT;
  SHOW_CHILD: typeof AntdCascader.SHOW_CHILD;
};

Cascader.Panel = AntdCascader.Panel;
Cascader.SHOW_PARENT = AntdCascader.SHOW_PARENT;
Cascader.SHOW_CHILD = AntdCascader.SHOW_CHILD;

export default Cascader;
