const prettier = require('@umijs/fabric/dist/prettier');

module.exports = {
  ...prettier,
  // organizeImportsSkipDestructiveCodeActions: false,
  overrides: [
    {
      files: '*.md',
      options: {
        proseWrap: 'never',
      },
    },
  ],
};
