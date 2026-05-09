import { defineConfig } from 'dumi';
import MonacoWebpackPlugin from 'monaco-editor-webpack-plugin';

export default defineConfig({
  resolve: {
    codeBlockMode: 'passive',
    docDirs: ['docs', './CHANGELOG.md'],
    atomDirs: [
      // core 组件
      { type: 'component', dir: 'packages/core/src/components' },
      { type: 'field', dir: 'packages/core/src/fields' },
      { type: 'custom', dir: 'packages/custom/src/components' },
      // 原子资产
      { type: 'atom', dir: 'atoms/ms-icons/src' },
      { type: 'atom', dir: 'atoms/ms-gantt/src' },
      { type: 'atom', dir: 'atoms/ms-flow/src' },
      { type: 'atom', dir: 'atoms/ms-request/src' },
      { type: 'atom', dir: 'atoms/ms-editor/src' },
      // 业务组件
      { type: 'cloud', dir: 'packages/ms-cloud/src/components' },
      { type: 'devop', dir: 'packages/ms-devops/src/components' },
    ],
  },
  proxy: {
    '/portal': {
      target: 'http://mscloud-dev7.msxf.vibe-design.test/',
      changeOrigin: true,
    },
    '/noauth/': {
      target: 'http://mscloud-dev7.msxf.vibe-design.test/',
      changeOrigin: true,
    },
    '/api/doc': {
      headers: {
        token: 'C7UEZP2K6TNMD5AWPV658N3GP83AERTH',
        sysName: 'gc-resource-plt',
      },
      target: 'http://doc-server-dev.msxf.vibe-design.test',
      changeOrigin: true,
    },
  },
  chainWebpack: (memo: any) => {
    memo.plugin('monaco-editor-webpack-plugin').use(new MonacoWebpackPlugin());
    return memo;
  },
});
