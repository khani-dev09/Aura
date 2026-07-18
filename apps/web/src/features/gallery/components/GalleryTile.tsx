import { motion } from 'framer-motion';
import { Heart, Play, ScanLine, Sparkles, Copy, Check } from 'lucide-react';
import type { GalleryMemory } from '@features/gallery/types';
import { useLongPress } from '@lib/use-long-press';
import { cn } from '@lib/cn';

export interface GalleryTileProps {
  memory: GalleryMemory;
  selectionMode: boolean;
  selected: boolean;
  onTap: () => void;
  onLongPress: () => void;
  style?: React.CSSProperties;
  className?: string;
}

function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

/** Chapter 5 Image Components / Gallery Components: Gallery Tile + all media indicators. */
export function GalleryTile({ memory, selectionMode, selected, onTap, onLongPress, style, className }: GalleryTileProps) {
  const longPress = useLongPress(onLongPress, onTap);

  return (
    <motion.div
      {...longPress}
      layoutId={`gallery-${memory.id}`}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onTap()}
      className={cn('relative rounded-md overflow-hidden select-none cursor-pointer', className)}
      style={style}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <img
        src={memory.coverImage}
        alt={memory.title}
        className={cn(
          'absolute inset-0 w-full h-full object-cover transition-[filter,transform] duration-moderate ease-standard',
          selectionMode && !selected && 'brightness-90',
        )}
        loading="lazy"
        decoding="async"
      />

      {/* Selection scrim */}
      {selectionMode && (
        <div className={cn('absolute inset-0 transition-colors duration-fast', selected && 'bg-accent/25')} />
      )}

      {/* Top-left: favorite */}
      {memory.isFavorite && !selectionMode && (
        <span className="absolute top-2 left-2 text-white drop-shadow">
          <Heart size={16} fill="currentColor" />
        </span>
      )}

      {/* Top-right: selection checkbox */}
      {selectionMode && (
        <span
          className={cn(
            'absolute top-2 right-2 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center transition-colors duration-fast',
            selected ? 'bg-accent border-accent' : 'bg-black/20',
          )}
        >
          {selected && <Check size={14} className="text-background" strokeWidth={3} />}
        </span>
      )}

      {/* Bottom-left: media type indicators */}
      <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
        {memory.isVideo && memory.videoDurationSec && (
          <span className="flex items-center gap-1 text-white text-metadata drop-shadow">
            <Play size={12} fill="currentColor" />
            {formatDuration(memory.videoDurationSec)}
          </span>
        )}
        {memory.isPanorama && (
          <span className="flex items-center gap-1 text-white text-metadata drop-shadow">
            <ScanLine size={13} />
            PANO
          </span>
        )}
        {memory.isLivePhoto && (
          <span className="flex items-center gap-1 text-white text-metadata drop-shadow">
            <Sparkles size={12} />
            LIVE
          </span>
        )}
        {memory.isBurst && memory.burstCount && (
          <span className="flex items-center gap-1 text-white text-metadata drop-shadow">
            <Copy size={12} />
            {memory.burstCount}
          </span>
        )}
      </div>
    </motion.div>
  );
}
