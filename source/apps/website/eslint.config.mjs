// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import nx from '@nx/eslint-plugin';
import reactRefresh from 'eslint-plugin-react-refresh';
import storybook from 'eslint-plugin-storybook';

import { projectConfig } from '../../eslint.config.mjs';

/** @type {import('eslint').Linter.Config[]} */
export default [
  ...projectConfig({
    dir: import.meta.dirname,
    ignores: ['dist', 'node_modules', 'storybook-static'],
    presets: [...nx.configs['flat/react'], ...storybook.configs['flat/recommended']],
    devDependencies: [
      '**/*.spec.*',
      '**/vite.config.ts',
      '**/*.stories.tsx',
      '**/.storybook/**/*',
      '**/testUtils.tsx',
      '**/setupTests.js',
      '**/*.d.ts',
    ],
    parserOptions: {
      tsconfigRootDir: import.meta.dirname,
      projectService: {
        allowDefaultProject: ['setupTests.js', 'public/mockServiceWorker.js', 'public/timer/*.d.mts'],
      },
    },
  }),
  {
    plugins: { 'react-refresh': reactRefresh },
    rules: {
      'storybook/no-uninstalled-addons': ['error', { packageJsonLocation: `${import.meta.dirname}/package.json` }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
];
