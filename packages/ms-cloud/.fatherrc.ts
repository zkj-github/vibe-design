import { defineConfig } from 'father';
import path from 'path';

export default defineConfig({
  esm: {
    output: 'lib/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  alias: {
    '@msxf/antd-ms-cloud': path.join(__dirname, 'src'),
  },
  // more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
});
