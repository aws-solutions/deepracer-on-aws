// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

/// <reference types='vitest' />
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import react from '@vitejs/plugin-react-swc';
import { defineConfig, mergeConfig, type UserConfig } from 'vite';

import sharedConfig from '../../vitest.config';

// Vite 6's default targets with Safari 15 instead of 14: esbuild 0.27 and later cannot lower
// destructuring for Safari 14, whose implementation has a bug, and the build fails on it. Dependency
// pre-bundling for `vite` and Storybook dev ignores `build.target` and has its own copy of Vite's
// defaults, so it is given the same targets here, or it fails the same way.
const BROWSER_TARGETS = ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari15'];

// https://vitejs.dev/config/
export default mergeConfig(
  sharedConfig as UserConfig,
  defineConfig({
    root: __dirname,
    cacheDir: '../../node_modules/.vite/apps/website',

    server: {
      port: 4200,
      host: 'localhost',
      open: '/home',
    },

    preview: {
      port: 4300,
      host: 'localhost',
    },

    plugins: [react(), nxViteTsPaths()],

    optimizeDeps: {
      esbuildOptions: {
        target: BROWSER_TARGETS,
      },
    },

    build: {
      target: BROWSER_TARGETS,
      outDir: 'dist',
      emptyOutDir: true,
      reportCompressedSize: true,
      commonjsOptions: {
        transformMixedEsModules: true,
      },
      rollupOptions: {
        external: ['/env.js'],
      },
    },

    resolve: {
      alias: {
        './runtimeConfig': './runtimeConfig.browser',
      },
    },
    test: {
      setupFiles: ['./setupTests.js'],
      environment: 'jsdom',
    },
  }),
);
