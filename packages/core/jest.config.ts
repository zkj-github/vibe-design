import type { Config } from 'umi/test';
import { configUmiAlias, createConfig } from 'umi/test';

export default async () => {
  try {
    const config = await configUmiAlias({
      ...createConfig({
        target: 'browser',
        jsTransformer: 'esbuild',
        // config opts for esbuild , it will pass to esbuild directly
        jsTransformerOpts: { jsx: 'automatic' },
      }),
      // 设置可读的子项目名称，便于在测试输出中区分
      displayName: '@vibe-design/react-pro',
      // 指定该子包的测试根目录
      roots: ['<rootDir>/src'],
      // 可选的覆盖率设置
      testEnvironment: 'jsdom',
      // https://jestjs.io/zh-Hans/docs/next/configuration/#testenvironmentoptions-object
      testEnvironmentOptions: {
        html: '<html><body></body><script></script></html>',
      },
      setupFilesAfterEnv: ['<rootDir>/src/tests/jest-setup.ts'],
      collectCoverageFrom: [
        'src/components/**/*.{ts,js,tsx,jsx}',
        'src/hooks/**/*.{ts,js,tsx,jsx}',
        'src/utils/**/*.{ts,js,tsx,jsx}',
        '!src/components/__deprecated__/**',
        '!src/components/MsField/components/PartUpload/**',
        '!src/components/NiceModal/**',
        '!src/components/MsDocTips/**',
        '!src/utils/flavor/**',
        '!src/utils/request/**',
        '!src/**/type.{ts,tsx}',
        '!src/**/types.{ts,tsx}',
        '!src/**/service/**',
        '!src/**/services/**',
        '!src/**/__demo__/**',
        '!src/.umi/**',
        '!src/.umi-test/**',
        '!src/.umi-production/**',
      ],
      moduleNameMapper: {
        '^.+\\.(css|less|sass|scss|stylus)$': require.resolve('identity-obj-proxy'),
        '\\.(png|jpg|jpeg|gif)$': 'jest-transform-stub',
        '^.*.svg$': '<rootDir>/src/tests/mock/svg.ts',
        '^@vibe-design/react-pro$': '<rootDir>/src/index.ts',
        '^@vibe-design/react-pro/(.*)$': '<rootDir>/src/$1',
      },
      testPathIgnorePatterns: [
        '/node_modules/',
        '<rootDir>/config/',
        '<rootDir>/mock/',
        '<rootDir>/src/assets/',
        '<rootDir>/.umirc.test.ts',
      ],
      // if you require some es-module npm package, please uncomment below line and insert your package name
      // transformIgnorePatterns: ['node_modules/(?!.*(lodash-es|your-es-pkg-name)/)']
      testTimeout: 1000 * 60 * 10,
      // devops 平台限制，只能调低进程数
      maxWorkers: 2,
    });

    return config as Config.InitialOptions;
  } catch (e) {
    console.log(e);
    throw e;
  }
};
