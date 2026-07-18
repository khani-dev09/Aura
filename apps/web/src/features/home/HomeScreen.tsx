import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useToast } from '@components/Toast';
import { EmptyState } from '@components/EmptyState';
import { FloatingActionButton } from '@components/FloatingActionButton';
import { FloatingBackground } from '@features/home/components/FloatingBackground';
import { GreetingHeader } from '@features/home/components/GreetingHeader';
import { HeroMemoryCard } from '@features/home/components/HeroMemoryCard';
import { HorizontalMemoryScroll } from '@features/home/components/HorizontalMemoryScroll';
import { OnThisDaySection } from '@features/home/components/OnThisDaySection';
import { LifeChaptersPreview } from '@features/home/components/LifeChaptersPreview';
import { CollectionsPreview } from '@features/home/components/CollectionsPreview';
import { QuickActions } from '@features/home/components/QuickActions';
import { PullToRefresh } from '@features/home/components/PullToRefresh';
import { HomeSkeleton } from '@features/home/components/HomeSkeleton';
import { useHomeData } from '@features/home/mock-data';
import { galleryMemories } from '@features/gallery/mock-data';

const QUICK_ACTION_ROUTES: Record<string, string> = {
  search: '/search',
  timeline: '/timeline',
  collections: '/collections',
  favorites: '/gallery',
  statistics: '/statistics',
  journal: '/journal',
};

export function HomeScreen() {
  const data = useHomeData();
  const navigate = useNavigate();
  const toast = useToast();

  function openMemory(id: string) {
    navigate(`/memory/${id}`);
  }

  function handleQuickAction(key: string) {
    if (key === 'surprise') {
      const random = galleryMemories[Math.floor(Math.random() * galleryMemories.length)];
      if (random) navigate(`/memory/${random.id}`);
      return;
    }
    const route = QUICK_ACTION_ROUTES[key];
    if (route) navigate(route);
    else toast.show(`${key[0].toUpperCase()}${key.slice(1)} lands in a later phase.`);
  }

  if (data.status === 'loading') {
    return (
      <>
        <FloatingBackground />
        <HomeSkeleton />
      </>
    );
  }

  if (data.status === 'empty') {
    return (
      <>
        <FloatingBackground />
        <GreetingHeader name="Arbaz" memoryCount={0} onProfileClick={() => navigate('/profile')} />
        <EmptyState
          icon={<Sparkles size={32} />}
          title="Your archive starts here"
          description="Add your first memory and AURA will begin building your timeline, life chapters, and On This Day moments."
          actionLabel="Add your first memory"
          onAction={() => toast.show('Opens the add-memory flow once the Memory feature lands.')}
        />
      </>
    );
  }

  return (
    <>
      <FloatingBackground />
      <PullToRefresh onRefresh={() => new Promise((r) => setTimeout(r, 900))}>
        <div className="flex flex-col gap-10 pb-10">
          <GreetingHeader name="Arbaz" memoryCount={data.memoryCount} onProfileClick={() => navigate('/profile')} />

          {data.heroMemory && <HeroMemoryCard memory={data.heroMemory} onOpen={() => openMemory(data.heroMemory!.id)} />}

          {data.continueJourney.length > 0 && (
            <HorizontalMemoryScroll
              title="Continue Your Journey"
              subtitle="Pick up where you left off"
              memories={data.continueJourney}
              onSelect={(m) => openMemory(m.id)}
            />
          )}

          {data.onThisDay && <OnThisDaySection group={data.onThisDay} onSelect={openMemory} />}

          {data.recentlyAdded.length > 0 && (
            <HorizontalMemoryScroll
              title="Recently Added"
              memories={data.recentlyAdded}
              onSelect={(m) => openMemory(m.id)}
            />
          )}

          {data.lifeChapters.length > 0 && (
            <LifeChaptersPreview
              chapters={data.lifeChapters}
              onSelect={(id) => toast.show(`Opens Life Chapter "${id}" in a later phase.`)}
              onSeeAll={() => toast.show('Life Chapters index lands in a later phase.')}
            />
          )}

          {data.collections.length > 0 && (
            <CollectionsPreview
              collections={data.collections}
              onSelect={() => navigate('/collections')}
              onSeeAll={() => navigate('/collections')}
            />
          )}

          <QuickActions onAction={handleQuickAction} />
        </div>
      </PullToRefresh>
      <FloatingActionButton
        icon={<Sparkles size={22} />}
        label="Surprise me"
        onClick={() => handleQuickAction('surprise')}
      />
    </>
  );
}
