import { defineConfig } from 'father';
import path from 'path';

// more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
export default defineConfig({
  esm: {
    output: 'lib/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  // 源码编译/转换处理
  alias: {
    '@vibe-design/react': path.join(__dirname, 'src'),
    '@vibe-design/react/components': path.join(__dirname, 'src/components'),
    '@vibe-design/react/hooks': path.join(__dirname, 'src/hooks'),
  },
});
