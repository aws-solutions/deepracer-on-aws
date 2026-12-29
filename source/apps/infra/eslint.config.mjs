// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { projectConfig } from '../../eslint.config.mjs';

/** @type {import('eslint').Linter.Config[]} */
export default projectConfig({
  dir: import.meta.dirname,
  ignores: ['cdk.out', 'node_modules'],
  devDependencies: ['**/*.spec.*', '**/vitest.config.cts'],
  parserOptions: {
    tsconfigRootDir: import.meta.dirname,
    projectService: {
      allowDefaultProject: ['vitest.config.ts'],
      maximumDefaultProjectFileMatchCount_THIS_WILL_SLOW_DOWN_LINTING: 20,
    },
  },
  tsconfig: 'tsconfig.json',
});
