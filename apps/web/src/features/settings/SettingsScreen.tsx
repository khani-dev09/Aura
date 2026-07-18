import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Sun, Moon, Laptop } from 'lucide-react';
import { useTheme } from '@/app/ThemeProvider';
import { accentTokens, type AccentName } from '@design-tokens/colors';
import { Card } from '@components/Card';
import { Button } from '@components/Button';
import { useToast } from '@components/Toast';
import { setReducedMotionOverride, usePrefersReducedMotion } from '@lib/use-accessibility-preferences';

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      role="switch"
      aria-checked={checked}
      className={`w-11 h-6 rounded-full relative transition-colors duration-fast ease-standard ${checked ? 'bg-accent' : 'bg-background-elevated'}`}
    >
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform duration-fast ease-standard"
        style={{ transform: checked ? 'translateX(22px)' : 'translateX(2px)' }}
      />
    </button>
  );
}

function Row({ label, sublabel, right }: { label: string; sublabel?: string; right: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
      <div>
        <p className="text-body">{label}</p>
        {sublabel && <p className="text-caption">{sublabel}</p>}
      </div>
      {right}
    </div>
  );
}

export function SettingsScreen() {
  const navigate = useNavigate();
  const toast = useToast();
  const { mode, setMode, accent, setAccent, resolvedTheme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();

  const [preciseLocation, setPreciseLocation] = useState(true);
  const [requireUnlock, setRequireUnlock] = useState(true);
  const [onThisDayNotif, setOnThisDayNotif] = useState(true);
  const [weeklyRecap, setWeeklyRecap] = useState(false);

  return (
    <div className="flex flex-col gap-8 pt-4 pb-24">
      <header className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} aria-label="Back" className="w-9 h-9 rounded-full bg-background-elevated flex items-center justify-center">
          <ChevronLeft size={18} />
        </button>
        <h1 className="text-page-title">Settings</h1>
      </header>

      <Section title="Appearance">
        <Card elevation={1} className="flex flex-col gap-4">
          <div>
            <p className="text-caption mb-2">Theme</p>
            <div className="flex gap-2">
              {(['light', 'dark', 'system'] as const).map((m) => {
                const Icon = m === 'light' ? Sun : m === 'dark' ? Moon : Laptop;
                return (
                  <button
                    key={m}
                    onClick={() => setMode(m)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-lg border transition-colors duration-fast ${
                      mode === m ? 'bg-accent text-background border-accent' : 'bg-background-elevated border-border'
                    }`}
                  >
                    <Icon size={16} />
                    <span className="text-caption capitalize">{m}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-metadata mt-1.5">Resolved: {resolvedTheme}</p>
          </div>
          <div className="border-t border-border pt-4">
            <p className="text-caption mb-2">Accent color</p>
            <div className="flex gap-3">
              {(Object.keys(accentTokens) as AccentName[]).map((a) => (
                <button
                  key={a}
                  onClick={() => setAccent(a)}
                  aria-label={a}
                  className="w-9 h-9 rounded-full border-2 transition-transform duration-fast"
                  style={{
                    backgroundColor: accentTokens[a][resolvedTheme === 'dark' ? 'dark' : 'light'],
                    borderColor: accent === a ? accentTokens[a][resolvedTheme === 'dark' ? 'dark' : 'light'] : 'transparent',
                    transform: accent === a ? 'scale(1.15)' : 'scale(1)',
                  }}
                />
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-3">
            <Row
              label="Reduce motion"
              sublabel="Minimizes animation throughout AURA"
              right={<Toggle checked={reducedMotion} onChange={(v) => setReducedMotionOverride(v)} />}
            />
          </div>
        </Card>
      </Section>

      <Section title="Privacy">
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          <Row label="Show precise location" sublabel="Otherwise only the city is shown" right={<Toggle checked={preciseLocation} onChange={setPreciseLocation} />} />
          <Row label="Require unlock on open" sublabel="Passkey or passphrase" right={<Toggle checked={requireUnlock} onChange={setRequireUnlock} />} />
        </Card>
      </Section>

      <Section title="Backup">
        <Card elevation={1} className="flex flex-col gap-3">
          <Row label="Last backup" sublabel="Today at 6:42 AM" right={<span className="text-success text-caption">Up to date</span>} />
          <Button variant="secondary" size="sm" onClick={() => toast.show('Backing up will sync once cloud storage is connected.', { variant: 'info' })}>
            Back up now
          </Button>
        </Card>
      </Section>

      <Section title="Import & Export">
        <Card elevation={1} className="flex flex-col gap-2">
          <LinkRow label="Import memories" onClick={() => toast.show('Import will read a full-export archive once the data layer lands.')} />
          <LinkRow label="Export full archive" onClick={() => toast.show('Export produces a portable JSON + media archive once wired.')} />
        </Card>
      </Section>

      <Section title="Notifications">
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          <Row label="On This Day reminders" right={<Toggle checked={onThisDayNotif} onChange={setOnThisDayNotif} />} />
          <Row label="Weekly recap" right={<Toggle checked={weeklyRecap} onChange={setWeeklyRecap} />} />
        </Card>
      </Section>

      <Section title="About">
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          <Row label="Version" right={<span className="text-caption">1.0.0 (Phase 6+7)</span>} />
          <LinkRow label="Design Bible" onClick={() => toast.show('Opens the AURA Design Bible.')} />
        </Card>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-section-title">{title}</h2>
      {children}
    </section>
  );
}

function LinkRow({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0 text-left">
      <span className="text-body">{label}</span>
      <ChevronRight size={16} className="text-text-tertiary" />
    </button>
  );
}
