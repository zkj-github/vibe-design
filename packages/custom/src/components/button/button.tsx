import type { ButtonProps } from './type';
import { Button as AntdButton } from 'antd';
import React from 'react';
import { useStyles } from './style';

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const { classNames, type, ...restProps } = props;
    const { styles } = useStyles(props);

    const bType = type === 'linkButton' ? 'link' : type;

    return (
      <AntdButton
        ref={ref}
        type={bType}
        variant="filled"
        classNames={{ ...styles, ...classNames }}
        {...restProps}
      />
    );
  },
);

export default Button;
