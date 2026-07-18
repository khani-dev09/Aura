import { useMemo } from 'react';
import { Image as ImageIcon, Video, CalendarRange, MapPin, Heart } from 'lucide-react';
import { galleryMemories } from '@features/gallery/mock-data';
import { Card } from '@components/Card';
import { MiniBarChart } from '@components/MiniBarChart';

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export function StatisticsScreen() {
  const stats = useMemo(() => {
    const photos = galleryMemories.filter((m) => !m.isVideo).length;
    const videos = galleryMemories.filter((m) => m.isVideo).length;
    const favorites = galleryMemories.filter((m) => m.isFavorite).length;
    const years = Array.from(new Set(galleryMemories.map((m) => new Date(m.date).getFullYear()))).sort();

    const monthlyActivity = MONTHS.map((label, i) => ({
      label,
      value: galleryMemories.filter((m) => new Date(m.date).getMonth() === i).length,
    }));

    const yearlyActivity = years.map((y) => ({
      label: String(y).slice(2),
      value: galleryMemories.filter((m) => new Date(m.date).getFullYear() === y).length,
    }));

    const locationCounts = new Map<string, number>();
    galleryMemories.forEach((m) => {
      if (!m.location) return;
      locationCounts.set(m.location, (locationCounts.get(m.location) ?? 0) + 1);
    });
    const topLocations = Array.from(locationCounts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 5);

    return { photos, videos, favorites, years, monthlyActivity, yearlyActivity, topLocations };
  }, []);

  return (
    <div className="flex flex-col gap-6 pt-4 pb-24">
      <header>
        <h1 className="text-page-title">Statistics</h1>
        <p className="text-caption mt-1">A quiet look at how much life you've kept</p>
      </header>

      <section className="grid grid-cols-2 gap-3">
        <StatCard icon={<ImageIcon size={18} />} label="Total Memories" value={galleryMemories.length} />
        <StatCard icon={<Video size={18} />} label="Videos" value={stats.videos} />
        <StatCard icon={<CalendarRange size={18} />} label="Years Archived" value={stats.years.length} />
        <StatCard icon={<Heart size={18} />} label="Favorites" value={stats.favorites} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Monthly Activity</h2>
        <Card elevation={1}>
          <MiniBarChart data={stats.monthlyActivity} />
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Memories per Year</h2>
        <Card elevation={1}>
          <MiniBarChart data={stats.yearlyActivity} height={140} />
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-section-title">Favorite Locations</h2>
        <Card elevation={1} className="flex flex-col divide-y divide-border">
          {stats.topLocations.map(([place, count]) => (
            <div key={place} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <MapPin size={16} className="text-accent shrink-0" />
              <span className="text-body flex-1">{place}</span>
              <span className="text-caption">{count}</span>
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <Card elevation={1} className="flex flex-col gap-2 p-4">
      <span className="text-accent">{icon}</span>
      <span className="text-page-title">{value.toLocaleString()}</span>
      <span className="text-metadata">{label}</span>
    </Card>
  );
}
