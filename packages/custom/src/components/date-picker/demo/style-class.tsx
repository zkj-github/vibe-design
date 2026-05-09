/**
 * title: 自定义语义结构的样式和类
 * description: 通过 `classNames` 和 `styles` 传入对象/函数可以自定义 `DatePicker` 的语义化结构样式。
 */

import React from 'react';
import { DatePicker, Flex } from '@vibe-design/react';
import type { DatePickerProps } from '@vibe-design/react';
import { createStyles } from 'antd-style';
import type { Dayjs } from 'dayjs';

const useStyles = createStyles(({ token }) => ({
  root: {
    border: `1px solid ${token.colorPrimary}`,
    width: 200,
  },
}));

const stylesObject: DatePickerProps<Dayjs>['styles'] = {
  input: { fontStyle: 'italic' },
  suffix: { opacity: 0.85 },
};

// @ts-ignore
const stylesFn: DatePickerProps<Dayjs>['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: { borderColor: '#722ed1' },
      popup: {
        container: { border: '1px solid #722ed1', borderRadius: 8 },
      } as DatePickerProps<Dayjs>['styles'],
    };
  }
  return {} as DatePickerProps<Dayjs>['styles'];
};

const App: React.FC = () => {
  const { styles: classNames } = useStyles();
  return (
    <Flex vertical gap="middle">
      <DatePicker classNames={classNames} styles={stylesObject} placeholder="Object" />
      <DatePicker classNames={classNames} styles={stylesFn} placeholder="Function" size="large" />
    </Flex>
  );
};

export default App;
