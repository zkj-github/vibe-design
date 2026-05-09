import { defineConfig } from 'father';

export default defineConfig({
  esm: {
    output: 'dist/esm',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**', 'docs'],
  },
  umd: {
    name: 'rcSchemaRender',
  },
});
