import type { DividerProps } from 'antd';
import { Divider as ADivider } from 'antd';
import { useStyles } from './style';

const Divider = (props: DividerProps) => {
  const { classNames, ...restProps } = props;
  const { styles } = useStyles();
  return (
    <ADivider
      classNames={{
        ...(styles as DividerProps['classNames']),
        ...classNames,
      }}
      {...restProps}
    />
  );
};

export default Divider;
