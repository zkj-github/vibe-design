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
    '@vibe-design/react-pro/components': path.join(__dirname, 'src/components'),
    '@vibe-design/react-pro/hooks': path.join(__dirname, 'src/hooks'),
    '@vibe-design/react-pro/locale': path.join(__dirname, 'src/locale'),
    '@vibe-design/react-pro/utils': path.join(__dirname, 'src/utils'),
  },
});
