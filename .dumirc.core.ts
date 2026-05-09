import { defineConfig } from 'dumi';

export default defineConfig({
  resolve: {
    codeBlockMode: 'passive',
    docDirs: ['docs', './CHANGELOG.md'],
    atomDirs: [
      // core 组件
      { type: 'component', dir: 'packages/core/src/components' },
      { type: 'field', dir: 'packages/core/src/fields' },
    ],
  },
});
