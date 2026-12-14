const js = require('@eslint/js');
const tsPlugin = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');
const imports = require('eslint-plugin-import');
const prettier = require('eslint-plugin-prettier/recommended');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  ...tsPlugin.configs['flat/recommended'],
  imports.flatConfigs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: { parser: tsParser, globals: globals.node },
    settings: { 'import/resolver': { node: { extensions: ['.js', '.jsx', '.ts', '.tsx'] } } },
    rules: {
      // Keep source imports compatible with the emitted CommonJS modules.
      'import/extensions': ['error', 'ignorePackages', {
        js: 'never', mjs: 'never', jsx: 'never', ts: 'never', tsx: 'never',
      }],
    },
  },
  prettier,
];
