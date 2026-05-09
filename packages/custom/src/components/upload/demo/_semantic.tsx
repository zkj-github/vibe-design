import React from 'react';
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from '@vibe-design/react';
import { Button, Upload } from '@vibe-design/react';

import SemanticPreview from '../../../common/SemanticPreview';

const locale = {
  root: '根元素容器，包含布局样式、禁用状态文字颜色、用户选择控制、鼠标样式等基础样式',
  list: '文件列表容器，包含布局排列、过渡动画、间距控制等样式',
  item: '文件项元素，包含内边距、背景色、边框样式、悬停效果、状态颜色、过渡动画等样式',
};

const uploadProps: UploadProps = {
  action: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
  onChange({ file, fileList }) {
    if (file.status !== 'uploading') {
      console.log(file, fileList);
    }
  },
  defaultFileList: [
    {
      uid: '1',
      name: 'xxx.png',
      status: 'uploading',
      url: 'http://www.baidu.com/xxx.png',
      percent: 33,
    },
    {
      uid: '2',
      name: 'yyy.png',
      status: 'done',
      url: 'http://www.baidu.com/yyy.png',
    },
    {
      uid: '3',
      name: 'zzz.png',
      status: 'error',
      response: 'Server Error 500', // custom error message to show
      url: 'http://www.baidu.com/zzz.png',
    },
  ],
};

const Block: React.FC<Readonly<UploadProps<any>>> = (props) => (
  <Upload {...uploadProps} {...props}>
    <Button icon={<UploadOutlined />}>Upload</Button>
  </Upload>
);

const App: React.FC = () => {
  return (
    <SemanticPreview
      componentName="Upload"
      semantics={[
        { name: 'root', desc: locale.root, version: '6.0.0' },
        { name: 'list', desc: locale.list, version: '6.0.0' },
        { name: 'item', desc: locale.item, version: '6.0.0' },
      ]}
    >
      <Block />
    </SemanticPreview>
  );
};

export default App;
