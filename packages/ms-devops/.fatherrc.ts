// more father 4 config: https://github.com/umijs/father-next/blob/master/docs/config.md
import { defineConfig } from 'father';
import path from 'path';

export default defineConfig({
  esm: {
    output: 'lib/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  cjs: {
    output: 'lib/cjs',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**'],
  },
  alias: {
    '@msxf/antd-ms-devops': path.join(__dirname, 'src'),
  },
});
