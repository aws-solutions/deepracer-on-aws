// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { projectConfig } from '../../eslint.config.mjs';

/** @type {import('eslint').Linter.Config[]} */
export default projectConfig({
  dir: import.meta.dirname,
  ignores: ['node_modules'],
  devDependencies: ['**/*.spec.*', '**/vitest.config.ts'],
  parserOptions: {
    tsconfigRootDir: import.meta.dirname,
    projectService: { allowDefaultProject: ['src/ecr/handlers/__tests__/*.spec.ts'] },
  },
});
