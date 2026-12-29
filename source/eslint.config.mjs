// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import path from 'node:path';

import nx from '@nx/eslint-plugin';
import stylistic from '@stylistic/eslint-plugin';
import vitest from '@vitest/eslint-plugin';
import importPlugin from 'eslint-plugin-import';
import prettierRecommended from 'eslint-plugin-prettier/recommended';
import testingLibrary from 'eslint-plugin-testing-library';
import tseslint from 'typescript-eslint';

const TS_FILES = ['**/*.ts', '**/*.tsx', '**/*.cts', '**/*.mts'];
const JS_FILES = ['**/*.js', '**/*.jsx'];
const SPEC_FILES = ['**/*.spec.ts', '**/*.spec.tsx', '**/*.spec.js', '**/*.spec.jsx'];

/**
 * Shared config that every project's eslint.config.mjs builds on.
 * @type {import('eslint').Linter.Config[]}
 */
export const baseConfig = [
  {
    // ESLint 8 only linted .js files and the TypeScript extensions, so keep .mjs and .cjs files out of lint
    ignores: ['**/*.mjs', '**/*.cjs'],
  },
  ...nx.configs['flat/base'],
  // Register the plugin module itself so presets that also register it, such as the Nx React preset, use the same object
  { ...importPlugin.flatConfigs.recommended, plugins: { import: importPlugin } },
  prettierRecommended,
  {
    plugins: { '@stylistic': stylistic },
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
      },
    },
    rules: {
      // https://nx.dev/packages/eslint-plugin/documents/enforce-module-boundaries
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: ['../../vitest.config.js', '../../vitest.config.ts', '#*'],
          depConstraints: [
            {
              sourceTag: '*',
              onlyDependOnLibsWithTags: ['*'],
            },
          ],
        },
      ],

      // https://eslint.style/rules
      '@stylistic/comma-dangle': ['warn', 'always-multiline'],
      '@stylistic/dot-location': ['warn', 'property'],
      '@stylistic/eol-last': 'warn',
      '@stylistic/new-parens': 'warn',
      '@stylistic/no-multiple-empty-lines': 'warn',
      '@stylistic/no-trailing-spaces': ['warn', { ignoreComments: true }],
      '@stylistic/no-whitespace-before-property': 'warn',
      '@stylistic/operator-linebreak': ['warn', 'after', { overrides: { '?': 'ignore', ':': 'ignore' } }],
      '@stylistic/quote-props': ['warn', 'as-needed'],
      '@stylistic/quotes': ['warn', 'single', { avoidEscape: true }],
      '@stylistic/rest-spread-spacing': ['warn', 'never'],
      '@stylistic/spaced-comment': ['warn', 'always', { markers: ['/'] }],

      // https://eslint.org/docs/latest/rules/
      'no-var': 'error',
      'prefer-const': 'warn',
      'prefer-object-spread': 'warn',
      'no-eval': 'error',
      'no-lonely-if': 'error',
      'no-multi-str': 'error',
      'no-new-func': 'error',
      'no-object-constructor': 'error',
      'no-param-reassign': ['error', { props: true, ignorePropertyModificationsFor: ['acc', 'state'] }],
      'no-template-curly-in-string': 'error',
      'no-unneeded-ternary': 'error',
      'no-useless-return': 'error',
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      'default-case': ['error'],
      'no-lone-blocks': 'error',
      'no-undef-init': 'error',
      'no-useless-concat': 'error',
      'no-bitwise': ['error'],
      'no-undef': 'off', // TypeScript already handles this (https://github.com/typescript-eslint/typescript-eslint/issues/477)
      'no-restricted-syntax': [
        'error',
        'WithStatement',
        {
          selector: 'MemberExpression[property.name=/^(?:substring|substr)$/]',
          message: 'Prefer string.slice() over .substring() and .substr().',
        },
      ],

      // https://github.com/import-js/eslint-plugin-import/tree/main/docs/rules
      'import/newline-after-import': 'warn',
      'import/first': 'error',
      'import/order': [
        'warn',
        {
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
          groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index']],
          'newlines-between': 'always',
        },
      ],
      'import/named': 'off', // TypeScript compilation already ensures that named imports exist in the referenced module
      'import/no-unresolved': 'off', // TypeScript checks imports
      'import/no-named-as-default': 'off',
      'import/no-named-as-default-member': 'off',

      // https://typescript-eslint.io/rules/
      '@typescript-eslint/prefer-find': 'error',
      'dot-notation': 'off',
      '@typescript-eslint/dot-notation': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/return-await': 'error',
      '@typescript-eslint/prefer-optional-chain': 'error',
      'no-duplicate-imports': ['error'],
      'no-shadow': ['off'],
      '@typescript-eslint/no-shadow': 'error',
      '@typescript-eslint/member-ordering': [
        'error',
        {
          default: [
            'public-static-field',
            'public-static-method',
            'protected-static-field',
            'protected-static-method',
            'private-static-field',
            'private-static-method',
            'field',
            'constructor',
            'method',
          ],
        },
      ],
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: ['enum'],
          format: ['PascalCase'],
        },
        {
          selector: ['enumMember'],
          format: ['UPPER_CASE'],
        },
      ],
      'no-loop-func': 'off',
      '@typescript-eslint/no-loop-func': 'error',
      'no-redeclare': 'off',
      '@typescript-eslint/no-this-alias': 'error',
      'no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-expressions': [
        'error',
        { allowShortCircuit: true, allowTaggedTemplates: true, allowTernary: true },
      ],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
      'no-use-before-define': 'off',
      '@typescript-eslint/no-use-before-define': [
        'error',
        {
          functions: false,
          classes: false,
          variables: false,
          typedefs: false,
        },
      ],
      'no-useless-constructor': 'off',
      '@typescript-eslint/no-useless-constructor': 'error',
    },
  },
  ...nx.configs['flat/typescript'],
  {
    ...importPlugin.flatConfigs.typescript,
    plugins: { import: importPlugin },
    files: TS_FILES,
  },
  {
    files: TS_FILES,
    rules: {
      '@typescript-eslint/no-require-imports': ['error'],
      // Deprecated in typescript-eslint v8 and replaced by no-empty-object-type, which stays on
      '@typescript-eslint/no-empty-interface': 'off',
    },
  },
  ...nx.configs['flat/javascript'],
  {
    // The Nx JavaScript preset turns these off because TypeScript checks them, but TypeScript does not check plain JavaScript files here
    files: JS_FILES,
    rules: {
      'constructor-super': 'error',
      'getter-return': 'error',
      'no-class-assign': 'error',
      'no-const-assign': 'error',
      'no-dupe-args': 'error',
      'no-dupe-class-members': 'error',
      'no-dupe-keys': 'error',
      'no-func-assign': 'error',
      'no-import-assign': 'error',
      'no-new-native-nonconstructor': 'error',
      'no-obj-calls': 'error',
      'no-redeclare': 'error',
      'no-setter-return': 'error',
      'no-this-before-super': 'error',
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-unsafe-negation': 'error',
      'no-with': 'error',
      'prefer-const': 'warn',
    },
  },
  {
    files: SPEC_FILES,
    plugins: { vitest, 'testing-library': testingLibrary },
    rules: {
      // Rules from the vitest plugin's former legacy-recommended preset
      'vitest/expect-expect': 'error',
      'vitest/no-commented-out-tests': 'error',
      'vitest/no-import-node-test': 'error',
      'vitest/require-local-test-context-for-concurrent-snapshots': 'error',

      // https://github.com/vitest-dev/eslint-plugin-vitest
      'vitest/no-conditional-expect': 'error',
      'vitest/no-identical-title': 'error',
      'vitest/no-interpolation-in-snapshots': 'error',
      'vitest/no-mocks-import': 'error',
      'vitest/valid-describe-callback': 'error',
      'vitest/valid-expect': 'error',
      'vitest/valid-title': 'error',

      // https://github.com/testing-library/eslint-plugin-testing-library
      'testing-library/await-async-utils': 'error',
      'testing-library/no-container': 'error',
      'testing-library/no-debugging-utils': 'error',
      'testing-library/no-dom-import': ['error', 'react'],
      'testing-library/no-node-access': 'error',
      'testing-library/no-promise-in-fire-event': 'error',
      'testing-library/no-unnecessary-act': 'error',
      'testing-library/no-wait-for-multiple-assertions': 'error',
      'testing-library/no-wait-for-side-effects': 'error',
      'testing-library/no-wait-for-snapshot': 'error',
      'testing-library/prefer-find-by': 'error',
      'testing-library/prefer-presence-queries': 'error',
      'testing-library/prefer-query-by-disappearance': 'error',
      'testing-library/prefer-screen-queries': 'error',
      'testing-library/render-result-naming-convention': 'error',
    },
  },
];

/**
 * Builds a project's eslint.config.mjs on top of the shared config.
 * @param {object} options
 * @param {string} options.dir Project directory. Pass import.meta.dirname.
 * @param {string[]} options.ignores Paths in the project that are not linted.
 * @param {string[]} options.devDependencies Files that may import devDependencies.
 * @param {object} [options.parserOptions] Parser options for the project.
 * @param {string} [options.tsconfig] tsconfig file pattern for the import resolver.
 * @param {import('eslint').Linter.Config[]} [options.presets] Configs that go before the shared config.
 * @returns {import('eslint').Linter.Config[]}
 */
export const projectConfig = ({
  dir,
  ignores,
  devDependencies,
  parserOptions = { projectService: true },
  tsconfig = 'tsconfig.*?.json',
  presets = [],
}) => [
  { ignores },
  ...presets,
  ...baseConfig,
  {
    languageOptions: { parserOptions },
    settings: {
      'import/resolver': {
        typescript: {
          project: [`${dir}/${tsconfig}`],
          alwaysTryTypes: true,
        },
      },
    },
    rules: {
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies,
          bundledDependencies: false,
          optionalDependencies: false,
          peerDependencies: false,
          packageDir: [dir, path.resolve(dir, '../../')],
        },
      ],
    },
  },
];

export default [
  {
    ignores: ['apps/**/*', 'libs/**/*', '.nx', 'cdk.out', 'dist', 'node_modules', 'tmp', 'pnpm-lock.yaml'],
  },
  ...baseConfig,
];
