import { useState } from 'react';
import { Heart, Search, Settings, Plus, ImageIcon, AlertTriangle } from 'lucide-react';
import { Button } from '@components/Button';
import { Card } from '@components/Card';
import { Input } from '@components/Input';
import { GlassSurface } from '@components/GlassSurface';
import { SearchBar, FilterChip } from '@components/SearchBar';
import { Dialog, ConfirmDialog } from '@components/Dialog';
import { BottomSheet } from '@components/BottomSheet';
import { useToast } from '@components/Toast';
import { Spinner, Skeleton, LoadingCard } from '@components/Loader';
import { EmptyState } from '@components/EmptyState';
import { FloatingActionButton } from '@components/FloatingActionButton';
import { BottomNavDock } from '@components/nav/BottomNavDock';
import { TopNavBar, BackButton, SectionTabs } from '@components/nav/TopNavBar';
import { useTheme } from '@/app/ThemeProvider';
import { accentTokens, type AccentName } from '@design-tokens/colors';
import { spacing } from '@design-tokens/spacing';
import { radius } from '@design-tokens/radius';

/**
 * INTERNAL DEV TOOL — not application content, not linked from any user
 * flow. Verifies every design token and reusable component built so far
 * renders correctly and stays in sync. Delete or gate behind import.meta.env.DEV
 * before a public build if that hasn't already happened at the route level.
 */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-title border-b border-border pb-2">{title}</h2>
      {children}
    </section>
  );
}

function Swatch({ label, styleVar }: { label: string; styleVar: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="w-full h-16 rounded-md border border-border" style={{ background: styleVar }} />
      <span className="text-caption">{label}</span>
    </div>
  );
}

export function DesignSystemShowcase() {
  const { mode, resolvedTheme, setMode, accent, setAccent } = useTheme();
  const [inputValue, setInputValue] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const toast = useToast();

  return (
    <main className="min-h-dvh bg-background text-text-primary p-8 flex flex-col gap-14 max-w-5xl mx-auto">
      <header className="flex flex-col gap-2">
        <span className="text-metadata text-danger">internal — development only</span>
        <h1 className="text-display-title">AURA Design System Showcase</h1>
        <p className="text-body text-text-secondary">
          Every token and reusable component built so far, for visual QA. Not part of the application.
        </p>
      </header>

      {/* Theme + accent controls */}
      <Section title="Theme & Accent">
        <div className="flex flex-wrap gap-3">
          {(['light', 'dark', 'system'] as const).map((m) => (
            <Button key={m} variant={mode === m ? 'primary' : 'secondary'} size="sm" onClick={() => setMode(m)}>
              {m}
            </Button>
          ))}
          <span className="text-caption self-center opacity-60">resolved: {resolvedTheme}</span>
        </div>
        <div className="flex gap-3">
          {(Object.keys(accentTokens) as AccentName[]).map((a) => (
            <button
              key={a}
              onClick={() => setAccent(a)}
              aria-label={a}
              className="w-9 h-9 rounded-full border-2 transition-transform duration-fast ease-standard"
              style={{
                backgroundColor: accentTokens[a][resolvedTheme === 'dark' ? 'dark' : 'light'],
                borderColor: accent === a ? accentTokens[a][resolvedTheme === 'dark' ? 'dark' : 'light'] : 'transparent',
                transform: accent === a ? 'scale(1.15)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </Section>

      {/* Colors */}
      <Section title="Colors">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Swatch label="background" styleVar="rgb(var(--color-background))" />
          <Swatch label="background-elevated" styleVar="rgb(var(--color-background-elevated))" />
          <Swatch label="text-primary" styleVar="rgb(var(--color-text-primary))" />
          <Swatch label="text-secondary" styleVar="rgb(var(--color-text-secondary))" />
          <Swatch label="text-tertiary" styleVar="rgb(var(--color-text-tertiary))" />
          <Swatch label="accent (active)" styleVar="rgb(var(--color-accent))" />
          <Swatch label="danger" styleVar="rgb(var(--color-danger))" />
          <Swatch label="success" styleVar="rgb(var(--color-success))" />
        </div>
      </Section>

      {/* Typography */}
      <Section title="Typography">
        <div className="flex flex-col gap-3">
          <p className="text-display-title">Display Title</p>
          <p className="text-page-title">Page Title</p>
          <p className="text-section-title">Section Title</p>
          <p className="text-card-title">Card Title</p>
          <p className="text-body">Body — the default reading size used throughout AURA.</p>
          <p className="text-journal">
            Journal Text — generous line height for long-form reflection, years later as valuable as the photograph.
          </p>
          <p className="text-caption">Caption text</p>
          <p className="text-metadata">Metadata label</p>
        </div>
      </Section>

      {/* Spacing */}
      <Section title="Spacing (8pt scale)">
        <div className="flex flex-col gap-2">
          {Object.entries(spacing).map(([key, value]) => (
            <div key={key} className="flex items-center gap-3">
              <span className="text-caption w-12">{key}</span>
              <div className="bg-accent h-3 rounded-sm" style={{ width: value }} />
              <span className="text-caption text-text-tertiary">{value}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Radius */}
      <Section title="Radius">
        <div className="flex flex-wrap gap-4">
          {Object.entries(radius).map(([key, value]) => (
            <div key={key} className="flex flex-col items-center gap-2">
              <div
                className="w-16 h-16 bg-background-elevated border border-border"
                style={{ borderRadius: value }}
              />
              <span className="text-caption">{key}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Elevation / Shadows */}
      <Section title="Elevation & Shadows">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 pt-2">
          {[1, 2, 3, 4, 5].map((level) => (
            <div
              key={level}
              className="h-20 rounded-lg bg-background-elevated flex items-center justify-center"
              style={{ boxShadow: `var(--shadow-${level})` }}
            >
              <span className="text-caption">{level}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Glass */}
      <Section title="Glassmorphism">
        <div className="relative rounded-xl p-8 overflow-hidden bg-accent/20">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <GlassSurface level="surface" className="rounded-lg p-4">
              <span className="text-caption">surface</span>
            </GlassSurface>
            <GlassSurface level="elevated" className="rounded-lg p-4">
              <span className="text-caption">elevated</span>
            </GlassSurface>
            <GlassSurface level="modal" className="rounded-lg p-4">
              <span className="text-caption">modal</span>
            </GlassSurface>
            <GlassSurface level="nav" className="rounded-lg p-4">
              <span className="text-caption">nav</span>
            </GlassSurface>
            <GlassSurface level="static" className="rounded-lg p-4">
              <span className="text-caption">static (grid fallback)</span>
            </GlassSurface>
            <GlassSurface level="surface" noise className="rounded-lg p-4">
              <span className="text-caption">surface + noise</span>
            </GlassSurface>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="text">Text button</Button>
          <Button variant="primary" isLoading>
            Loading
          </Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="icon" size="sm" aria-label="Search"><Search size={16} /></Button>
          <Button variant="icon" size="md" aria-label="Favorite"><Heart size={18} /></Button>
          <Button variant="icon" size="lg" aria-label="Settings"><Settings size={20} /></Button>
          <Button variant="fab" size="lg" aria-label="Add memory"><Plus size={24} /></Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
        </div>
      </Section>

      {/* Cards */}
      <Section title="Cards">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <Card elevation={2}>
            <p className="text-card-title">Static card</p>
            <p className="text-caption">elevation 2, glass surface</p>
          </Card>
          <Card elevation={3} interactive>
            <p className="text-card-title">Interactive card</p>
            <p className="text-caption">hover / tap to feel the motion</p>
          </Card>
          <Card elevation={4} glassLevel="elevated">
            <p className="text-card-title">Elevated glass card</p>
            <p className="text-caption">elevation 4</p>
          </Card>
        </div>
      </Section>

      {/* Inputs */}
      <Section title="Inputs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
          <Input
            label="Title"
            placeholder="Brother's Wedding"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <Input label="With hint" placeholder="Village Sunset" hint="Shown beneath the field." />
          <Input label="With error" placeholder="Required" error="This field is required." />
        </div>
      </Section>
      {/* Search */}
      <Section title="Search">
        <SearchBar value={searchValue} onChange={setSearchValue} className="max-w-md" />
        <div className="flex flex-wrap gap-2">
          {['all', 'photos', 'videos', 'journal'].map((f) => (
            <FilterChip
              key={f}
              label={f}
              active={activeFilter === f}
              onClick={() => setActiveFilter(f)}
              onRemove={() => setActiveFilter('all')}
            />
          ))}
        </div>
      </Section>

      {/* Modals */}
      <Section title="Dialogs & Bottom Sheets">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => setDialogOpen(true)}>
            Open dialog
          </Button>
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
            Open confirm dialog
          </Button>
          <Button variant="secondary" onClick={() => setSheetOpen(true)}>
            Open bottom sheet
          </Button>
        </div>
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Information modal"
          description="A generic Dialog — the base every modal variant composes."
          footer={<Button onClick={() => setDialogOpen(false)}>Done</Button>}
        />
        <ConfirmDialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => setConfirmOpen(false)}
          title="Delete this memory?"
          description="This can't be undone."
          confirmLabel="Delete"
          variant="destructive"
        />
        <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)} title="Bottom sheet">
          <p className="text-body text-text-secondary pb-6">Drag down or tap outside to dismiss.</p>
        </BottomSheet>
      </Section>

      {/* Toasts */}
      <Section title="Toast Notifications">
        <div className="flex flex-wrap gap-3">
          <Button size="sm" onClick={() => toast.show('Memory saved.', { variant: 'success' })}>
            Success
          </Button>
          <Button size="sm" onClick={() => toast.show('Syncing in the background.', { variant: 'info' })}>
            Info
          </Button>
          <Button size="sm" onClick={() => toast.show('Storage almost full.', { variant: 'warning' })}>
            Warning
          </Button>
          <Button size="sm" onClick={() => toast.show('Upload failed.', { variant: 'error' })}>
            Error
          </Button>
        </div>
      </Section>

      {/* Loaders */}
      <Section title="Loaders">
        <div className="flex items-center gap-6">
          <Spinner />
          <Skeleton className="h-4 w-32" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <LoadingCard />
        </div>
      </Section>

      {/* Empty States */}
      <Section title="Empty States">
        <GlassSurface level="static" className="rounded-xl">
          <EmptyState
            icon={<AlertTriangle size={32} />}
            title="No memories yet"
            description="Add your first memory to start building your archive."
            actionLabel="Add memory"
            onAction={() => toast.show('This opens the add-memory flow in a later phase.')}
          />
        </GlassSurface>
      </Section>

      {/* Navigation */}
      <Section title="Navigation">
        <TopNavBar title="Example page" leading={<BackButton onClick={() => {}} />} trailing={<ImageIcon size={18} />} />
        <SectionTabs
          tabs={[
            { key: 'overview', label: 'Overview' },
            { key: 'details', label: 'Details' },
            { key: 'activity', label: 'Activity' },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />
        <div className="relative h-24">
          <BottomNavDock
            items={[
              { key: 'home', label: 'Home', icon: <Search size={18} />, active: true, onClick: () => {} },
              { key: 'gallery', label: 'Gallery', icon: <ImageIcon size={18} />, active: false, onClick: () => {} },
              { key: 'profile', label: 'Profile', icon: <Settings size={18} />, active: false, onClick: () => {} },
            ]}
          />
        </div>
      </Section>

      {/* FAB */}
      <Section title="Floating Action Button">
        <p className="text-caption">Fixed to the viewport corner — see it in the bottom-right of this page.</p>
        <FloatingActionButton icon={<Plus size={22} />} label="Add memory" onClick={() => toast.show('FAB tapped.')} />
      </Section>
    </main>
  );
}
