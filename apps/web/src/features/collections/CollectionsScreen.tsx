import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Layers } from 'lucide-react';
import { smartCollections, initialCustomCollections, memoriesFor, type CustomCollection } from '@features/collections/mock-data';
import { galleryMemories } from '@features/gallery/mock-data';
import { CollectionCard } from '@features/collections/components/CollectionCard';
import { Dialog, ConfirmDialog } from '@components/Dialog';
import { Input } from '@components/Input';
import { Button } from '@components/Button';
import { FloatingActionButton } from '@components/FloatingActionButton';
import { EmptyState } from '@components/EmptyState';
import { useToast } from '@components/Toast';

export function CollectionsScreen() {
  const navigate = useNavigate();
  const toast = useToast();
  const [customCollections, setCustomCollections] = useState<CustomCollection[]>(initialCustomCollections);
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [editing, setEditing] = useState<CustomCollection | null>(null);
  const [deleting, setDeleting] = useState<CustomCollection | null>(null);

  function createCollection() {
    if (!newName.trim()) return;
    const id = `col-${Date.now()}`;
    setCustomCollections((prev) => [...prev, { id, name: newName.trim(), tag: 'memory' }]);
    setNewName('');
    setCreateOpen(false);
    toast.show('Collection created. It will sync once the real data layer lands.', { variant: 'success' });
  }

  function saveEdit() {
    if (!editing) return;
    setCustomCollections((prev) => prev.map((c) => (c.id === editing.id ? editing : c)));
    setEditing(null);
    toast.show('Collection renamed.', { variant: 'success' });
  }

  return (
    <div className="flex flex-col gap-8 pt-4 pb-24">
      <header>
        <h1 className="text-page-title">Collections</h1>
        <p className="text-caption mt-1">Organized automatically and by hand</p>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Smart Collections</h2>
        <div className="grid grid-cols-2 gap-3">
          {smartCollections.map((sc) => {
            const matches = memoriesFor(sc.matches);
            return (
              <CollectionCard
                key={sc.id}
                name={sc.name}
                count={matches.length}
                coverImage={matches[0]?.coverImage}
                icon={sc.icon}
                onClick={() => navigate(`/collections/${sc.id}`)}
              />
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Your Collections</h2>
        {customCollections.length === 0 ? (
          <EmptyState
            icon={<Layers size={32} />}
            title="No custom collections yet"
            description="Group memories that belong together — a trip, a project, a person."
            actionLabel="Create collection"
            onAction={() => setCreateOpen(true)}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {customCollections.map((c) => {
              const matches = galleryMemories.filter((m) => m.tags?.includes(c.tag));
              return (
                <CollectionCard
                  key={c.id}
                  name={c.name}
                  count={matches.length}
                  coverImage={matches[0]?.coverImage}
                  icon="layers"
                  onClick={() => navigate(`/collections/${c.id}`)}
                  onLongPress={() => setEditing(c)}
                />
              );
            })}
          </div>
        )}
      </section>

      <FloatingActionButton icon={<Plus size={22} />} label="Create collection" onClick={() => setCreateOpen(true)} />

      <Dialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="New collection"
        description="Give it a name — you can add memories to it afterward."
        footer={
          <>
            <Button variant="ghost" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={createCollection}>Create</Button>
          </>
        }
      >
        <Input label="Collection name" placeholder="e.g. Karachi Trip 2026" value={newName} onChange={(e) => setNewName(e.target.value)} />
      </Dialog>

      <Dialog
        open={!!editing}
        onClose={() => setEditing(null)}
        title="Rename collection"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEditing(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { setDeleting(editing); setEditing(null); }}>Delete</Button>
            <Button variant="primary" onClick={saveEdit}>Save</Button>
          </>
        }
      >
        {editing && (
          <Input
            label="Collection name"
            value={editing.name}
            onChange={(e) => setEditing({ ...editing, name: e.target.value })}
          />
        )}
      </Dialog>

      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={() => {
          setCustomCollections((prev) => prev.filter((c) => c.id !== deleting?.id));
          setDeleting(null);
          toast.show('Collection deleted.', { variant: 'warning' });
        }}
        title="Delete this collection?"
        description="The memories inside it stay in your archive."
        confirmLabel="Delete"
        variant="destructive"
      />
    </div>
  );
}
