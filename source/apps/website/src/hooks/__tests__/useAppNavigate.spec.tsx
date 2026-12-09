// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import { render as renderWithoutProviders } from '@testing-library/react';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useAppNavigate } from '#hooks/useAppNavigate';
import { fireEvent, render, renderHook, screen } from '#utils/testUtils';

const mockNavigate = vi.fn();
let useRealNavigate = false;

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return { ...actual, useNavigate: () => (useRealNavigate ? actual.useNavigate() : mockNavigate) };
});

/** Shows the current path, and navigates to `to` when its button is pressed. */
const NavigatingPage = ({ to }: { to: string }) => {
  const navigate = useAppNavigate();
  const { pathname } = useLocation();
  return (
    <>
      <p>at {pathname}</p>
      <button type="button" onClick={() => navigate(to)}>
        go
      </button>
    </>
  );
};

describe('useAppNavigate', () => {
  afterEach(() => {
    mockNavigate.mockReset();
    useRealNavigate = false;
    vi.restoreAllMocks();
  });

  describe('with a stubbed navigate', () => {
    it('passes a path and options through unchanged', () => {
      const { result } = renderHook(() => useAppNavigate());

      result.current('/models', { replace: true, state: { from: 'test' } });

      expect(mockNavigate).toHaveBeenCalledWith('/models', { replace: true, state: { from: 'test' } });
    });

    it('passes a path alone without adding an options argument', () => {
      const { result } = renderHook(() => useAppNavigate());

      result.current('/models');

      expect(mockNavigate.mock.calls).toEqual([['/models']]);
    });

    it('passes a history delta through unchanged', () => {
      const { result } = renderHook(() => useAppNavigate());

      result.current(-1);

      expect(mockNavigate.mock.calls).toEqual([[-1]]);
    });

    it('logs a navigation that rejects instead of leaving the promise unhandled', async () => {
      const error = new Error('External navigation is not allowed');
      mockNavigate.mockReturnValue(Promise.reject(error));
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined);
      const { result } = renderHook(() => useAppNavigate());

      result.current('https://example.com');

      await vi.waitFor(() => expect(consoleError).toHaveBeenCalledWith('Navigation failed', { error }));
    });

    it('does not fail when navigate returns no promise', () => {
      mockNavigate.mockReturnValue(undefined);
      const { result } = renderHook(() => useAppNavigate());

      expect(() => result.current('/models')).not.toThrow();
    });

    it('keeps the same function across renders', () => {
      const { result, rerender } = renderHook(() => useAppNavigate());
      const first = result.current;

      rerender();

      expect(result.current).toBe(first);
    });
  });

  describe('with the real navigate', () => {
    it('navigates in a declarative router, where navigate returns nothing', async () => {
      useRealNavigate = true;
      // '*' keeps the page rendered on every path, so it can show where it navigated to.
      render(<NavigatingPage to="/models" />, { componentRoute: '*', initialRouteEntries: ['/'] });
      expect(screen.getByText('at /')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'go' }));

      expect(await screen.findByText('at /models')).toBeInTheDocument();
    });

    it('navigates in a data router, where navigate returns a promise', async () => {
      useRealNavigate = true;
      const router = createMemoryRouter(
        [
          { path: '/', element: <NavigatingPage to="/models" /> },
          { path: '/models', element: <NavigatingPage to="/" /> },
        ],
        { initialEntries: ['/'] },
      );
      // A data router cannot sit inside the MemoryRouter that the shared render adds.
      renderWithoutProviders(<RouterProvider router={router} />);
      expect(screen.getByText('at /')).toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: 'go' }));

      expect(await screen.findByText('at /models')).toBeInTheDocument();
      expect(router.state.location.pathname).toBe('/models');
    });
  });
});
