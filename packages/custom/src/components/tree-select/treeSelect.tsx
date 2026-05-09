import type { RefSelectProps, TreeNodeProps, TreeSelectProps } from 'antd';
import { TreeSelect as ATreeSelect } from 'antd';
import { ReactComponent as DirectionDown } from '../../svg/direction-down.svg';
import { ReactComponent as DirectionRight } from '../../svg/direction-right-1.svg';
import { useStyles } from './style';
import React from 'react';
import type { DataNode } from 'antd/es/tree';

const InternalTreeSelect = <ValueType extends any, OptionType extends DataNode = DataNode>(
  props: TreeSelectProps<ValueType, OptionType>,
  ref: React.Ref<RefSelectProps>,
) => {
  const { classNames, ...resetProps } = props;
  const { styles } = useStyles();

  const switcherIcon: TreeSelectProps['switcherIcon'] = (iconProps: TreeNodeProps) => {
    const { expanded } = iconProps;
    if (expanded) return <DirectionDown />;
    return <DirectionRight />;
  };

  return (
    <ATreeSelect
      ref={ref}
      classNames={{
        ...(styles as TreeSelectProps['classNames']),
        ...classNames,
      }}
      variant="filled"
      {...resetProps}
      switcherIcon={switcherIcon}
    />
  );
};

const TreeSelectRef = React.forwardRef(InternalTreeSelect) as <
  ValueType = any,
  OptionType extends DataNode = DataNode,
>(
  props: React.PropsWithChildren<TreeSelectProps<ValueType, OptionType>> &
    React.RefAttributes<RefSelectProps>,
) => React.ReactElement;

export default TreeSelectRef;
