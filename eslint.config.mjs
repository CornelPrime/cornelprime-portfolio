// @ts-check
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * The plugins are wired directly rather than through eslint-config-next: the
 * compat shim for the legacy Next config hits a circular reference under flat
 * config, and these are the rules we actually depend on — accessibility, which
 * the design system commits to, and the hooks rules.
 */
export default tseslint.config(
  { ignores: ['.next/**', '.next-dev/**', 'out/**', 'node_modules/**', 'next-env.d.ts', 'eslint.config.mjs'] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { 'jsx-a11y': jsxA11y, 'react-hooks': reactHooks },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'smart'],
      // ADR-006: hostnames come from the environment, never from source.
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "Literal[value=/^https?:\\/\\/(?!localhost|127\\.0\\.0\\.1|schema\\.org|www\\.w3\\.org)/]",
          message: 'No hard-coded URLs (ADR-006). Use env from @/lib/env.',
        },
      ],
    },
  },
  {
    // Build-time Node scripts (not bundled), so Node globals are legitimate.
    files: ['scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
    rules: { 'no-console': 'off' },
  },
  {
    // The site's own address, and the profile links, which are content.
    files: ['src/lib/env.ts', 'src/content/*.ts'],
    rules: { 'no-restricted-syntax': 'off' },
  },
);
