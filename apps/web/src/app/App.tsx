import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AppShell } from '@/app/AppShell';
import { HomeScreen } from '@features/home/HomeScreen';
import { TimelineScreen } from '@features/timeline/TimelineScreen';
import { GalleryScreen } from '@features/gallery/GalleryScreen';
import { CollectionsScreen } from '@features/collections/CollectionsScreen';
import { CollectionDetailScreen } from '@features/collections/CollectionDetailScreen';
import { SearchScreen } from '@features/search/SearchScreen';
import { ProfileScreen } from '@features/profile/ProfileScreen';
import { SettingsScreen } from '@features/settings/SettingsScreen';
import { StatisticsScreen } from '@features/statistics/StatisticsScreen';
import { JournalScreen } from '@features/journal/JournalScreen';
import { MemoryViewerScreen } from '@features/memory-viewer/MemoryViewerScreen';

const DesignSystemShowcase = lazy(() =>
  import('@features/dev/DesignSystemShowcase').then((m) => ({ default: m.DesignSystemShowcase })),
);

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        {/* Full-screen immersive routes — deliberately outside AppShell chrome */}
        <Route path="/memory/:id" element={<MemoryViewerScreen />} />

        <Route element={<AppShell />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/timeline" element={<TimelineScreen />} />
          <Route path="/gallery" element={<GalleryScreen />} />
          <Route path="/collections" element={<CollectionsScreen />} />
          <Route path="/collections/:id" element={<CollectionDetailScreen />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/statistics" element={<StatisticsScreen />} />
          <Route path="/journal" element={<JournalScreen />} />
        </Route>

        {import.meta.env.DEV && <Route path="/dev/design-system" element={<DesignSystemShowcase />} />}
      </Routes>
    </Suspense>
  );
}
