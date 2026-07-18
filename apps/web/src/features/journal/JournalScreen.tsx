import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Smile, Wind, Clock3, HeartHandshake, Sparkles as SparklesIcon, Compass } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import type { GalleryMemory } from '@features/gallery/types';
import { BottomSheet } from '@components/BottomSheet';
import { Button } from '@components/Button';
import { EmptyState } from '@components/EmptyState';
import { FloatingActionButton } from '@components/FloatingActionButton';
import { useToast } from '@components/Toast';

const MOODS: { key: NonNullable<GalleryMemory['mood']>; label: string; icon: React.ReactNode; color: string }[] = [
  { key: 'joyful', label: 'Joyful', icon: <Smile size={16} />, color: 'text-accent' },
  { key: 'peaceful', label: 'Peaceful', icon: <Wind size={16} />, color: 'text-success' },
  { key: 'nostalgic', label: 'Nostalgic', icon: <Clock3 size={16} />, color: 'text-text-secondary' },
  { key: 'grateful', label: 'Grateful', icon: <HeartHandshake size={16} />, color: 'text-danger' },
  { key: 'excited', label: 'Excited', icon: <SparklesIcon size={16} />, color: 'text-accent' },
  { key: 'reflective', label: 'Reflective', icon: <Compass size={16} />, color: 'text-text-secondary' },
];

function moodMeta(mood?: GalleryMemory['mood']) {
  return MOODS.find((m) => m.key === mood);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export function JournalScreen() {
  const navigate = useNavigate();
  const toast = useToast();
  const [composerOpen, setComposerOpen] = useState(false);

  const entries = useMemo(
    () =>
      [...galleryMemories]
        .filter((m) => m.journalText)
        .sort((a, b) => b.date.localeCompare(a.date)),
    [],
  );

  return (
    <div className="flex flex-col gap-6 pt-4 pb-24">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-page-title">Journal</h1>
          <p className="text-caption mt-1">{entries.length} entries written alongside your memories</p>
        </div>
      </header>

      {entries.length === 0 ? (
        <EmptyState
          icon={<BookOpen size={32} />}
          title="Your journal starts here"
          description="Add a few words to any memory and it will appear on this timeline."
          actionLabel="Write an entry"
          onAction={() => setComposerOpen(true)}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {entries.map((entry, i) => {
            const mood = moodMeta(entry.mood);
            return (
              <motion.button
                key={entry.id}
                onClick={() => navigate(`/memory/${entry.id}`)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: i * 0.03 }}
                className="glass-surface rounded-xl p-5 text-left flex flex-col gap-3"
                style={{ boxShadow: 'var(--shadow-2)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-card-title">{entry.title}</span>
                  {mood && (
                    <span className={`flex items-center gap-1 text-metadata ${mood.color}`}>
                      {mood.icon}
                      {mood.label}
                    </span>
                  )}
                </div>
                <p className="text-journal text-text-secondary line-clamp-3">{entry.journalText}</p>
                <span className="text-metadata">{formatDate(entry.date)}</span>
              </motion.button>
            );
          })}
        </div>
      )}

      <FloatingActionButton icon={<BookOpen size={22} />} label="Write journal entry" onClick={() => setComposerOpen(true)} />

      <JournalComposer
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        onSave={() => {
          setComposerOpen(false);
          toast.show('Entries save once attached to a memory in the real data layer.', { variant: 'info' });
        }}
      />
    </div>
  );
}

function JournalComposer({ open, onClose, onSave }: { open: boolean; onClose: () => void; onSave: () => void }) {
  const [text, setText] = useState('');
  const [mood, setMood] = useState<NonNullable<GalleryMemory['mood']> | null>(null);
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const saveTimer = useRef<number | null>(null);
  const MAX = 2000;

  function handleChange(value: string) {
    setText(value.slice(0, MAX));
    setSaveState('saving');
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => setSaveState('saved'), 900);
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="New journal entry">
      <div className="flex flex-col gap-4 pb-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-none -mx-6 px-6">
          {MOODS.map((m) => (
            <button
              key={m.key}
              onClick={() => setMood(m.key)}
              className={`shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-caption border transition-colors duration-fast ${
                mood === m.key ? 'bg-accent text-background border-accent' : 'bg-background-elevated border-border'
              }`}
            >
              {m.icon}
              {m.label}
            </button>
          ))}
        </div>

        <textarea
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="What do you want to remember about today?"
          rows={6}
          className="glass-surface rounded-lg p-4 text-journal outline-none resize-none placeholder:text-text-tertiary"
        />

        <div className="flex items-center justify-between text-metadata">
          <span>
            {saveState === 'saving' && 'Saving…'}
            {saveState === 'saved' && 'Saved locally'}
            {saveState === 'idle' && 'Rich text formatting coming soon'}
          </span>
          <span>
            {text.length} / {MAX}
          </span>
        </div>

        <Button variant="primary" disabled={text.trim().length === 0} onClick={onSave}>
          Save entry
        </Button>
      </div>
    </BottomSheet>
  );
}
