import js from '@eslint/js';
import react from 'eslint-plugin-react';
import a11y from 'eslint-plugin-jsx-a11y';
import globals from 'globals';
export default [
  { ignores: ['dist', 'public'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  a11y.flatConfigs.strict,
  {
    languageOptions: { globals: { ...globals.browser } },
    settings: { react: { version: '18.3' } },
    rules: { 'react/prop-types': 'off' },
  },
];
