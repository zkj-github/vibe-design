import TreeSelectRef from './treeSelect';
import { TreeSelect as ATreeSelect } from 'antd';

type CompoundedComponent = typeof ATreeSelect & {
  SHOW_ALL: typeof ATreeSelect.SHOW_ALL;
  SHOW_CHILD: typeof ATreeSelect.SHOW_CHILD;
  SHOW_PARENT: typeof ATreeSelect.SHOW_PARENT;
  TreeNode: typeof ATreeSelect.TreeNode;
};

const TreeSelect = TreeSelectRef as CompoundedComponent;

TreeSelect.SHOW_ALL = ATreeSelect.SHOW_ALL;
TreeSelect.SHOW_CHILD = ATreeSelect.SHOW_CHILD;
TreeSelect.SHOW_PARENT = ATreeSelect.SHOW_PARENT;
TreeSelect.TreeNode = ATreeSelect.TreeNode;

export default TreeSelect;
export type { TreeSelectProps } from 'antd';
