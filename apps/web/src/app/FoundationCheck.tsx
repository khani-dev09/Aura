import { motion } from 'framer-motion';
import { useTheme } from '@/app/ThemeProvider';
import { motionPresets } from '@design-tokens/motion';
import { cn } from '@lib/cn';

/**
 * Phase 2 placeholder only — proves colors, typography, spacing, radius,
 * shadows, glass, motion, and theme switching all work together.
 * Replaced by the real Home experience in Phase 3.
 */
export function FoundationCheck() {
  const { mode, resolvedTheme, setMode, accent, setAccent } = useTheme();

  return (
    <main className="min-h-dvh bg-background text-text-primary p-6 flex flex-col gap-8">
      <motion.h1 {...motionPresets.riseIn} className="text-display-title">
        AURA design system
      </motion.h1>
      <p className="text-body text-text-secondary max-w-md">
        Design tokens, theming, glass, and motion — verified below. No application pages yet.
      </p>

      <section className="flex flex-wrap gap-3">
        {(['light', 'dark', 'system'] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              'px-4 py-2 rounded-md text-caption border border-border transition-colors duration-fast ease-standard',
              mode === m ? 'bg-accent text-background' : 'bg-background-elevated',
            )}
          >
            {m}
          </button>
        ))}
        <span className="text-caption self-center opacity-60">resolved: {resolvedTheme}</span>
      </section>

      <section className="flex flex-wrap gap-3">
        {(['gold', 'violet', 'blue', 'cyan', 'emerald'] as const).map((a) => (
          <button
            key={a}
            onClick={() => setAccent(a)}
            className={cn(
              'w-8 h-8 rounded-full border-2 transition-transform duration-fast ease-standard',
              accent === a ? 'scale-110 border-accent' : 'border-border',
            )}
            style={{ backgroundColor: `rgb(var(--color-accent))` }}
            aria-label={a}
          />
        ))}
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className="glass-surface rounded-lg p-4 relative overflow-hidden"
            style={{ boxShadow: `var(--shadow-${level})` }}
          >
            <p className="text-card-title">Elevation {level}</p>
            <p className="text-caption">Glass surface</p>
          </div>
        ))}
        <div className="glass-elevated rounded-xl p-4">
          <p className="text-card-title">Elevated glass</p>
        </div>
        <div className="glass-nav rounded-full p-4 shadow-glow">
          <p className="text-card-title">Nav + glow</p>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <p className="text-page-title">Page title</p>
        <p className="text-section-title">Section title</p>
        <p className="text-card-title">Card title</p>
        <p className="text-body">Body text — the default reading size throughout AURA.</p>
        <p className="text-journal">Journal text — slightly more generous line height for long-form reflection.</p>
        <p className="text-caption">Caption text</p>
        <p className="text-metadata">Metadata label</p>
      </section>
    </main>
  );
}
