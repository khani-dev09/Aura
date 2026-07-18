import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Home, Clock, Image, FolderHeart, User } from 'lucide-react';
import { TopNavBar } from '@components/nav/TopNavBar';
import { BottomNavDock, type NavDockItem } from '@components/nav/BottomNavDock';
import { PageTransition } from '@/app/PageTransition';
import { useScrollRestoration } from '@lib/use-scroll-restoration';

const NAV_ROUTES = [
  { key: 'home', path: '/', label: 'Home', icon: Home },
  { key: 'timeline', path: '/timeline', label: 'Timeline', icon: Clock },
  { key: 'gallery', path: '/gallery', label: 'Gallery', icon: Image },
  { key: 'collections', path: '/collections', label: 'Collections', icon: FolderHeart },
  { key: 'profile', path: '/profile', label: 'Profile', icon: User },
];

/**
 * Chapter 3/6: mobile-first shell. Top bar + routed content + floating
 * bottom dock, all safe-area aware. Desktop simply centers content and
 * keeps the same dock — no separate desktop nav paradigm introduced yet.
 */
export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  useScrollRestoration();

  const navItems: NavDockItem[] = NAV_ROUTES.map((route) => ({
    key: route.key,
    label: route.label,
    icon: <route.icon size={20} />,
    active: location.pathname === route.path,
    onClick: () => navigate(route.path),
  }));

  return (
    <div className="min-h-dvh bg-background text-text-primary flex flex-col">
      {!isHome && <TopNavBar title="AURA" />}
      <main className={`flex-1 pb-32 px-4 max-w-3xl w-full mx-auto ${isHome ? 'pt-safe' : ''}`}>
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Outlet />
          </PageTransition>
        </AnimatePresence>
      </main>
      <BottomNavDock items={navItems} />
    </div>
  );
}
