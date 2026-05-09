import type { AlertProps } from 'antd';
import { Alert as AntdAlert } from 'antd';
import type { FC, ReactNode } from 'react';

const getAlertComponentProps = (rawProps: any) => {
  const nextProps = rawProps;
  Object.keys(nextProps).forEach((key) => {
    if (nextProps[key] === '') {
      nextProps[key] = true;
    }
  });
  return nextProps;
};

const Alert: FC<AlertProps & { children?: ReactNode }> = (props) => {
  const { children, ...restProps } = props;

  return (
    <AntdAlert
      style={{ marginBottom: 16 }}
      title={children}
      {...getAlertComponentProps(restProps)}
    />
  );
};

export default Alert;
