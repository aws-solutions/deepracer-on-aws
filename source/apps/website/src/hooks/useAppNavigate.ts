// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { useCallback } from 'react';
import { type NavigateOptions, type To, useNavigate } from 'react-router-dom';

type NavigateArgs = [to: To, options?: NavigateOptions] | [delta: number];

/**
 * `useNavigate` for callers that do not wait for the navigation to finish. In a data router,
 * react-router 7's `navigate` returns a promise; this ends it, so no call site leaves it floating.
 * The arguments are passed through unchanged.
 */
export const useAppNavigate = () => {
  const navigate = useNavigate();
  return useCallback(
    (...args: NavigateArgs) => {
      const result = (navigate as (...navigateArgs: NavigateArgs) => void | Promise<void>)(...args);
      if (result) {
        result.catch((error: unknown) => console.error('Navigation failed', { error }));
      }
    },
    [navigate],
  );
};
