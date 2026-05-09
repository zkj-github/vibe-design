import React from 'react';
import { Checkbox as AntdCheckbox } from 'antd';
import { useStyles } from './style';
import type { CheckboxGroupProps } from 'antd/es/checkbox';

type InternalCheckboxValueType = string | number | boolean;

const InternalCheckbox = React.forwardRef(
  <T extends InternalCheckboxValueType = InternalCheckboxValueType>(
    props: CheckboxGroupProps<T>,
    ref: React.ForwardedRef<HTMLDivElement>,
  ) => {
    const { className, ...restProps } = props;

    const { styles, cx } = useStyles();

    return <AntdCheckbox.Group ref={ref} className={cx(styles.root, className)} {...restProps} />;
  },
);

export default InternalCheckbox as <T = any>(
  props: CheckboxGroupProps<T> & React.RefAttributes<HTMLDivElement>,
) => React.ReactElement;
