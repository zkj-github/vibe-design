/**
 * title: 自定义语义结构的样式和类
 * description: 通过 `classNames` 和 `styles` 传入对象/函数可以自定义 `TimePicker` 的语义化结构样式。
 */

import React from 'react';
import { Flex, TimePicker } from '@vibe-design/react';
import type { TimePickerProps } from '@vibe-design/react';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token }) => ({
  root: {
    border: `1px solid ${token.colorPrimary}`,
    width: 150,
  },
}));

const stylesObject: TimePickerProps['styles'] = {
  root: {
    borderColor: '#d9d9d9',
  },
};
// @ts-ignore
const stylesFn: TimePickerProps['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: {
        borderColor: '#722ed1',
      },
      suffix: {
        color: '#722ed1',
      },
      popup: {
        container: {
          border: '1px solid #722ed1',
          borderRadius: 8,
        },
      },
    };
  }
  return {};
};

const App: React.FC = () => {
  const { styles: classNames } = useStyles();
  return (
    <Flex vertical gap="middle">
      <TimePicker classNames={classNames} styles={stylesObject} placeholder="Object" />
      <TimePicker classNames={classNames} styles={stylesFn} placeholder="Function" size="large" />
    </Flex>
  );
};

export default App;
