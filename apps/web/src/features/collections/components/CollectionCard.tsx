import { motion } from 'framer-motion';
import { Heart, Plane, Users, Leaf, Layers } from 'lucide-react';
import { cn } from '@lib/cn';

const iconMap = { heart: Heart, plane: Plane, users: Users, leaf: Leaf, layers: Layers };

export interface CollectionCardProps {
  name: string;
  count: number;
  coverImage?: string;
  icon?: keyof typeof iconMap;
  onClick: () => void;
  onLongPress?: () => void;
}

export function CollectionCard({ name, count, coverImage, icon, onClick, onLongPress }: CollectionCardProps) {
  const Icon = icon ? iconMap[icon] : undefined;

  return (
    <motion.button
      onClick={onClick}
      onContextMenu={(e) => {
        e.preventDefault();
        onLongPress?.();
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
      className="relative rounded-xl overflow-hidden text-left"
      style={{ aspectRatio: '4 / 3', boxShadow: 'var(--shadow-2)' }}
    >
      {coverImage ? (
        <img src={coverImage} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
      ) : (
        <div className="absolute inset-0 bg-background-elevated" />
      )}
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.65) 100%)' }}
      />
      <div className={cn('absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between')}>
        <div>
          <p className="text-card-title text-white">{name}</p>
          <p className="text-metadata text-white/75">{count} memories</p>
        </div>
        {Icon && (
          <span className="w-8 h-8 rounded-full glass-elevated flex items-center justify-center text-white">
            <Icon size={15} />
          </span>
        )}
      </div>
    </motion.button>
  );
}
