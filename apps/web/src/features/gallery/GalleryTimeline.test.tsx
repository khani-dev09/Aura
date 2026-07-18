import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@/app/ThemeProvider';
import { ToastProvider } from '@components/Toast';
import { TimelineScreen } from '@features/timeline/TimelineScreen';
import { GalleryScreen } from '@features/gallery/GalleryScreen';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <MemoryRouter>
      <ThemeProvider>
        <ToastProvider>{ui}</ToastProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

describe('TimelineScreen', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders year groups with no console errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<TimelineScreen />);

    await waitFor(() => expect(screen.getByText('2026')).toBeInTheDocument());
    expect(screen.getAllByText('July').length).toBeGreaterThan(0);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('renders cleanly in light theme', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.setItem('aura:theme-mode', 'light');
    renderWithProviders(<TimelineScreen />);

    await waitFor(() => expect(document.documentElement.getAttribute('data-theme')).toBe('light'));
    expect(errorSpy).not.toHaveBeenCalled();
    window.localStorage.removeItem('aura:theme-mode');
  });
});

describe('GalleryScreen', () => {
  afterEach(() => vi.restoreAllMocks());

  it('renders the editorial grid with no console errors', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<GalleryScreen />);

    await waitFor(() => expect(screen.getAllByRole('button').length).toBeGreaterThan(0));
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('enters selection mode on long press and shows the toolbar', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithProviders(<GalleryScreen />);

    const tiles = await waitFor(() => {
      const found = screen.getAllByRole('button');
      expect(found.length).toBeGreaterThan(0);
      return found;
    });

    const { default: userEvent } = await import('@testing-library/user-event');
    const { act } = await import('react');
    const user = userEvent.setup({ delay: null });
    await user.pointer({ keys: '[MouseLeft>]', target: tiles[0] });
    await act(async () => {
      await new Promise((r) => setTimeout(r, 500));
    });
    await user.pointer({ keys: '[/MouseLeft]', target: tiles[0] });

    await waitFor(() => expect(screen.getByText(/selected/i)).toBeInTheDocument());
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
