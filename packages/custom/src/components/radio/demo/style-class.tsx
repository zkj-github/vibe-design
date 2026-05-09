/**
 * title: 自定义语义结构的样式和类
 * description: 通过 `classNames` 和 `styles` 传入对象/函数可以自定义单选框的语义化结构样式。
 */

import React from 'react';
import { Flex, Radio } from '@vibe-design/react';
import type { RadioProps } from '@vibe-design/react';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token }) => ({
  root: {
    borderRadius: token.borderRadius,
    borderWidth: 1,
    width: 300,
  },
}));

const styles: RadioProps['styles'] = {
  root: {
    padding: 8,
    borderRadius: 4,
    borderColor: '#ccc',
  },
};

const stylesFn: RadioProps['styles'] = (info) => {
  if (info.props.checked) {
    return {
      root: { padding: 8, borderRadius: 4, borderColor: '#1890ff' },
      label: { fontWeight: 'bold', color: '#333' },
    } satisfies RadioProps['styles'];
  }
  return {};
};

const App: React.FC = () => {
  const { styles: classNames } = useStyles();
  return (
    <Flex vertical gap="middle">
      <Radio classNames={classNames} styles={styles}>
        Object
      </Radio>
      <Radio classNames={classNames} styles={stylesFn} checked>
        Function
      </Radio>
    </Flex>
  );
};

export default App;
