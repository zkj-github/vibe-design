/**
 * title: 基本使用
 * description:
 */
import { MsDiffEditor } from '@msxf/ms-editor';

export default () => {
  return (
    <MsDiffEditor
      value={{
        original: ['function helloWorld() {', '   console.log("Hello world!");', '}'].join('\n'),
        modified: ['function helloWorld() {', '   console.log("Hello summer!");', '}'].join('\n'),
      }}
      onChange={(e) => {
        console.log('diffEditor内容变化后的回调', e);
      }}
      width="100%"
      height="300px"
      language="javascript"
      theme="vs-dark"
    />
  );
};
