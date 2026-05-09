import type { Config } from 'jest';

export default {
  // 关键：指定子项目配置路径，支持通配符
  projects: ['<rootDir>/packages/core/jest.config.ts'],
} satisfies Config;
