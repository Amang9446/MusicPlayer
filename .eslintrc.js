module.exports = {
  root: true,
  extends: '@react-native',
  plugins: ['simple-import-sort'],
  rules: {
    'simple-import-sort/imports': [
      'error',
      {
        groups: [['^.*']],
      },
    ],
    'simple-import-sort/exports': 'error',
  },
};
