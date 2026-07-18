import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@/app/ThemeProvider';
import { ToastProvider } from '@components/Toast';
import { HomeScreen } from '@features/home/HomeScreen';

describe('HomeScreen', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders with no console errors and shows the hero memory', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <ThemeProvider>
          <ToastProvider>
            <HomeScreen />
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );

    // Loading skeleton renders first
    expect(screen.getByLabelText(/loading your memories/i)).toBeInTheDocument();

    // Then real content appears
    await waitFor(() => expect(screen.getAllByText(/Brother's Wedding/i).length).toBeGreaterThan(0), {
      timeout: 2000,
    });

    expect(screen.getByText(/Good (Morning|Afternoon|Evening|Night)|Still up\?/)).toBeInTheDocument();
    expect(screen.getByText('Continue Your Journey')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Recently Added' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Life Chapters' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Collections' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Quick Actions' })).toBeInTheDocument();

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('renders the empty state cleanly when ?demo=empty', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    window.history.pushState({}, '', '/?demo=empty');

    render(
      <MemoryRouter>
        <ThemeProvider>
          <ToastProvider>
            <HomeScreen />
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );

    await waitFor(() => expect(screen.getByText(/archive starts here/i)).toBeInTheDocument(), { timeout: 2000 });
    expect(errorSpy).not.toHaveBeenCalled();
    window.history.pushState({}, '', '/');
  });

  it('renders in light theme with no console errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.setItem('aura:theme-mode', 'light');

    render(
      <MemoryRouter>
        <ThemeProvider>
          <ToastProvider>
            <HomeScreen />
          </ToastProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );

    await waitFor(() => expect(document.documentElement.getAttribute('data-theme')).toBe('light'));
    expect(errorSpy).not.toHaveBeenCalled();
    window.localStorage.removeItem('aura:theme-mode');
  });
});
