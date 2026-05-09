import { defineConfig } from 'dumi';

export default defineConfig({
  resolve: {
    codeBlockMode: 'passive',
    docDirs: ['docs', './CHANGELOG.md'],
    atomDirs: [{ type: 'custom', dir: 'packages/custom/src/components' }],
  },
});
