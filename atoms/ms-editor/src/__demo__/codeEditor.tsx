/**
 * title: 基本使用
 * description:
 */
import { MsCodeEditor } from '@msxf/ms-editor';

export default () => {
  return (
    <MsCodeEditor
      value={['function helloWorld() {', '   console.log("Hello world!");', '}'].join('\n')}
      width="100%"
      height="300px"
      language="javascript"
      theme="vs-dark"
      onChange={(e: string) => {
        console.log('codeEditor内容变化后的回调', e);
      }}
    />
  );
};
