import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const scrollPositions = new Map<string, number>();

/** Saves window scroll position per pathname and restores it when navigating back. */
export function useScrollRestoration() {
  const location = useLocation();
  const prevPathname = useRef(location.pathname);

  useLayoutEffect(() => {
    const key = location.pathname;
    const saved = scrollPositions.get(key);
    window.scrollTo(0, saved ?? 0);

    return () => {
      scrollPositions.set(prevPathname.current, window.scrollY);
      prevPathname.current = location.pathname;
    };
  }, [location.pathname]);
}
