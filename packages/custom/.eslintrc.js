module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/eslint')],
  parserOptions: {
    // 核心配置：将 tsconfigRootDir 设置为当前子包的根目录
    tsconfigRootDir: __dirname,
    project: './tsconfig.json', // 指向当前包内的 tsconfig.json
  },
  rules: {
    '@typescript-eslint/no-unused-vars': 'warn',
    '@typescript-eslint/no-shadow': 0,
  },
};
