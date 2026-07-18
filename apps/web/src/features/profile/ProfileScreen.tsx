import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, MapPin } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { Card } from '@components/Card';
import { Button } from '@components/Button';

const userName = 'Arbaz';

export function ProfileScreen() {
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const years = new Set(galleryMemories.map((m) => new Date(m.date).getFullYear()));
    const photos = galleryMemories.filter((m) => !m.isVideo).length;
    const videos = galleryMemories.filter((m) => m.isVideo).length;
    const locationCounts = new Map<string, number>();
    galleryMemories.forEach((m) => {
      if (!m.location) return;
      locationCounts.set(m.location, (locationCounts.get(m.location) ?? 0) + 1);
    });
    const favoritePlaces = Array.from(locationCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
    return { years: years.size, photos, videos, total: galleryMemories.length, favoritePlaces };
  }, []);

  const storageUsedGb = 12.4;
  const storageTotalGb = 50;

  return (
    <div className="flex flex-col gap-6 pt-4 pb-24">
      <header className="flex flex-col items-center gap-3 pt-4">
        <div
          className="w-24 h-24 rounded-full flex items-center justify-center text-display-title text-background"
          style={{ background: 'rgb(var(--color-accent))' }}
        >
          {userName[0]}
        </div>
        <div className="text-center">
          <h1 className="text-page-title">{userName}</h1>
          <p className="text-caption mt-0.5">Archiving memories since 2021</p>
        </div>
        <Button variant="secondary" size="sm" onClick={() => navigate('/settings')}>
          <Settings size={15} /> Settings
        </Button>
      </header>

      <section className="grid grid-cols-3 gap-3">
        <StatCard label="Memories" value={stats.total} />
        <StatCard label="Years archived" value={stats.years} />
        <StatCard label="Photos / Videos" value={`${stats.photos}/${stats.videos}`} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Favorite Places</h2>
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          {stats.favoritePlaces.map(([place, count]) => (
            <div key={place} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <MapPin size={16} className="text-accent shrink-0" />
              <span className="text-body flex-1">{place}</span>
              <span className="text-caption">{count} memories</span>
            </div>
          ))}
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Storage</h2>
        <Card elevation={1}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-body">{storageUsedGb} GB used</span>
            <span className="text-caption">of {storageTotalGb} GB</span>
          </div>
          <div className="h-2 rounded-full bg-background-elevated overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-[width] duration-slow ease-standard"
              style={{ width: `${(storageUsedGb / storageTotalGb) * 100}%` }}
            />
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Personal Information</h2>
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          <InfoRow label="Name" value={userName} />
          <InfoRow label="Member since" value="2021" />
          <InfoRow label="Language" value="English" />
        </Card>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card elevation={1} className="flex flex-col items-center gap-1 p-4">
      <span className="text-page-title">{value}</span>
      <span className="text-metadata text-center">{label}</span>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 first:pt-0 last:pb-0">
      <span className="text-caption">{label}</span>
      <span className="text-body">{value}</span>
    </div>
  );
}
