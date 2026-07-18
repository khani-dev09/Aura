import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@/app/ThemeProvider';
import { ToastProvider } from '@components/Toast';
import { App } from '@/app/App';
import { galleryMemories } from '@features/gallery/mock-data';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <ThemeProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

const routes: [string, RegExp][] = [
  ['/collections', /Collections/],
  [`/collections/favorites`, /Favorites/],
  ['/search', /Suggestions/],
  ['/profile', /Arbaz/],
  ['/settings', /Settings/],
  ['/statistics', /Statistics/],
  ['/journal', /Journal/],
  [`/memory/${galleryMemories[0].id}`, new RegExp(galleryMemories[0].title)],
];

describe('Phase 6+7 routes', () => {
  afterEach(() => vi.restoreAllMocks());

  for (const [path, text] of routes) {
    it(`renders ${path} with no console errors`, async () => {
      const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      renderAt(path);
      await waitFor(() => expect(screen.getAllByText(text).length).toBeGreaterThan(0));
      expect(errorSpy).not.toHaveBeenCalled();
    });
  }

  it('renders /settings cleanly in light theme', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.setItem('aura:theme-mode', 'light');
    renderAt('/settings');
    await waitFor(() => expect(document.documentElement.getAttribute('data-theme')).toBe('light'));
    expect(errorSpy).not.toHaveBeenCalled();
    window.localStorage.removeItem('aura:theme-mode');
  });

  it('shows a friendly not-found state for an unknown memory id', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    renderAt('/memory/does-not-exist');
    await waitFor(() => expect(screen.getByText(/not found/i)).toBeInTheDocument());
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
