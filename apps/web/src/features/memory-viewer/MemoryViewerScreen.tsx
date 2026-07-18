import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ChevronLeft, Heart, Share2, Pencil, Trash2, MapPin, Camera, Calendar, Play } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { ConfirmDialog } from '@components/Dialog';
import { useToast } from '@components/Toast';
import { cn } from '@lib/cn';

const sorted = [...galleryMemories].sort((a, b) => b.date.localeCompare(a.date));

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
}

/** Chapter 5 Memory Viewer: edge-to-edge media, glass metadata panel, gesture navigation. */
export function MemoryViewerScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const toast = useToast();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const index = useMemo(() => sorted.findIndex((m) => m.id === id), [id]);
  const memory = index >= 0 ? sorted[index] : undefined;
  const prev = index > 0 ? sorted[index - 1] : undefined;
  const next = index >= 0 && index < sorted.length - 1 ? sorted[index + 1] : undefined;

  useEffect(() => setIsFavorite(!!memory?.isFavorite), [memory?.id, memory?.isFavorite]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -100 && next) navigate(`/memory/${next.id}`, { replace: true });
    else if (info.offset.x > 100 && prev) navigate(`/memory/${prev.id}`, { replace: true });
  }

  if (!memory) {
    return (
      <div className="min-h-dvh bg-background flex flex-col items-center justify-center gap-4 p-6">
        <p className="text-section-title text-text-primary">Memory not found</p>
        <button onClick={() => navigate(-1)} className="text-accent text-body">
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={memory.id}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={handleDragEnd}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Edge-to-edge media */}
          <div className="relative w-full" style={{ height: '62vh' }}>
            <motion.img
              layoutId={`gallery-${memory.id}`}
              src={memory.coverImage}
              alt={memory.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 70%, rgb(var(--color-background)) 100%)' }}
            />

            {memory.isVideo && (
              <button
                aria-label="Play video"
                className="absolute inset-0 flex items-center justify-center"
                onClick={() => toast.show('Video playback lands with the real media pipeline.')}
              >
                <span className="w-16 h-16 rounded-full glass-elevated flex items-center justify-center">
                  <Play size={26} className="text-text-primary ml-0.5" fill="currentColor" />
                </span>
              </button>
            )}

            {/* Top controls */}
            <div className="absolute top-0 inset-x-0 pt-safe flex items-center justify-between p-4">
              <button
                onClick={() => navigate(-1)}
                aria-label="Back"
                className="w-10 h-10 rounded-full glass-elevated flex items-center justify-center text-white"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setIsFavorite((v) => !v)}
                aria-label="Toggle favorite"
                className="w-10 h-10 rounded-full glass-elevated flex items-center justify-center"
              >
                <Heart size={18} className={cn(isFavorite ? 'text-danger' : 'text-white')} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Metadata panel */}
          <div className="relative -mt-6 px-4 pb-32 flex flex-col gap-5">
            <div className="glass-modal rounded-t-2xl rounded-b-xl p-6 flex flex-col gap-5" style={{ boxShadow: 'var(--shadow-5)' }}>
              <div>
                <h1 className="text-page-title">{memory.title}</h1>
                <div className="flex items-center gap-1.5 text-caption mt-2">
                  <Calendar size={14} />
                  {formatDate(memory.date)}
                </div>
                {memory.location && (
                  <div className="flex items-center gap-1.5 text-caption mt-1">
                    <MapPin size={14} />
                    {memory.location}
                  </div>
                )}
                {memory.camera && (
                  <div className="flex items-center gap-1.5 text-caption mt-1">
                    <Camera size={14} />
                    {memory.camera}
                  </div>
                )}
              </div>

              {memory.tags && memory.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {memory.tags.map((tag) => (
                    <span key={tag} className="text-metadata px-3 py-1 rounded-full bg-background-elevated">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {memory.journalText && (
                <div className="border-t border-border pt-4">
                  <p className="text-metadata mb-2">Journal</p>
                  <p className="text-journal text-text-primary">{memory.journalText}</p>
                </div>
              )}

              {/* Action row */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                <ActionButton
                  icon={<Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />}
                  label="Favorite"
                  active={isFavorite}
                  onClick={() => setIsFavorite((v) => !v)}
                />
                <ActionButton icon={<Share2 size={18} />} label="Share" onClick={() => toast.show('Share sheet lands with native platform integration.')} />
                <ActionButton icon={<Pencil size={18} />} label="Edit" onClick={() => toast.show('Edit flow lands with the real data layer.')} />
                <ActionButton icon={<Trash2 size={18} />} label="Delete" onClick={() => setConfirmDelete(true)} />
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        onConfirm={() => {
          setConfirmDelete(false);
          toast.show('Deletion will be wired once the real data layer lands.', { variant: 'warning' });
          navigate(-1);
        }}
        title="Delete this memory?"
        description="This can't be undone once the real archive is connected."
        confirmLabel="Delete"
        variant="destructive"
      />
    </div>
  );
}

function ActionButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-1.5 py-2 rounded-lg transition-colors duration-fast ease-standard',
        active ? 'text-danger' : 'text-text-secondary hover:text-text-primary',
      )}
    >
      {icon}
      <span className="text-metadata">{label}</span>
    </button>
  );
}
