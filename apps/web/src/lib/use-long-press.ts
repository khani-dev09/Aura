import { useRef } from 'react';

interface LongPressHandlers {
  onPointerDown: (e: React.PointerEvent) => void;
  onPointerUp: (e: React.PointerEvent) => void;
  onPointerLeave: (e: React.PointerEvent) => void;
}

/** Fires `onLongPress` after `delay`ms of holding; short holds still fire `onTap`. */
export function useLongPress(onLongPress: () => void, onTap: () => void, delay = 450): LongPressHandlers {
  const timer = useRef<number | null>(null);
  const triggered = useRef(false);

  function start() {
    triggered.current = false;
    timer.current = window.setTimeout(() => {
      triggered.current = true;
      onLongPress();
    }, delay);
  }

  function clear(shouldTap: boolean) {
    if (timer.current) window.clearTimeout(timer.current);
    if (shouldTap && !triggered.current) onTap();
  }

  return {
    onPointerDown: start,
    onPointerUp: () => clear(true),
    onPointerLeave: () => clear(false),
  };
}
