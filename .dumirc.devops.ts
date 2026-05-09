import { defineConfig } from 'dumi';

export default defineConfig({
  resolve: {
    codeBlockMode: 'passive',
    docDirs: ['docs', './CHANGELOG.md'],
    atomDirs: [
      // core 组件
      { type: 'component', dir: 'packages/core/src/components' },
      { type: 'field', dir: 'packages/core/src/fields' },
      // 业务组件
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
});
