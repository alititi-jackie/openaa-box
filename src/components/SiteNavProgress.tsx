import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

type Phase = 'idle' | 'loading' | 'done';

const BAR_COLOR = '#1a73e8';
const TRACK_COLOR = 'rgba(26,115,232,0.15)';
const GROW_TRANSITION = 'width 5s cubic-bezier(0.1, 0.6, 0.2, 1)';
const DONE_TRANSITION = 'width 200ms ease-out';

/**
 * Top navigation loading progress bar (same spec as openaa.com SiteNavProgress).
 * Clicking a same-origin in-site link grows the bar to 70% via a pure CSS
 * transition; once the route actually changes, the bar completes to 100%
 * and is removed. Pure anchor / same-page links, target=_blank, download,
 * mailto: and tel: links never trigger it.
 */
export default function SiteNavProgress() {
  const location = useLocation();
  const [phase, setPhase] = useState<Phase>('idle');
  const [width, setWidth] = useState(0);
  const [transition, setTransition] = useState<string>('none');
  const phaseRef = useRef<Phase>('idle');
  const timersRef = useRef<number[]>([]);
  const firstKeyRef = useRef<string | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const later = (fn: () => void, ms: number) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const setPhaseBoth = (next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  };

  const reset = () => {
    clearTimers();
    setTransition('none');
    setWidth(0);
    setPhaseBoth('idle');
  };

  const finish = () => {
    if (phaseRef.current !== 'loading') return;
    clearTimers();
    // ~30ms later top the bar up to 100%, remove it at ~330ms (no fade-out).
    later(() => {
      setTransition(DONE_TRANSITION);
      setWidth(100);
      setPhaseBoth('done');
      later(() => reset(), 300);
    }, 30);
  };
  const finishRef = useRef(finish);
  finishRef.current = finish;

  // Start the bar on clicks of same-origin in-site links (capture phase).
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const anchor = (event.target as HTMLElement | null)?.closest?.('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href) return;
      if (anchor.hasAttribute('download')) return;
      const target = anchor.getAttribute('target');
      if (target && target !== '_self') return;
      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }
      if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
      if (url.origin !== window.location.origin) return;
      // Pure anchor / same-page link: no navigation, no bar.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      )
        return;

      clearTimers();
      setTransition('none');
      setWidth(0);
      setPhaseBoth('loading');
      // Next frame: grow smoothly to 70% on the pure CSS transition.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(GROW_TRANSITION);
          setWidth(70);
        });
      });
      // 10s safety net: complete and remove even if no route change lands.
      later(() => finishRef.current(), 10000);
    };

    const onPageShow = () => reset();

    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onPageShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onPageShow);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Route change: react-router commits the URL instantly, while the new
  // page's lazy chunks may still be loading behind the Suspense fallback
  // (#spinner). Like the main site (where the pathname only commits once
  // the navigation lands), finish the bar once the fallback is gone and
  // the new page has actually rendered.
  useEffect(() => {
    if (firstKeyRef.current === null) {
      firstKeyRef.current = location.key;
      return;
    }
    if (location.key === firstKeyRef.current) return;
    firstKeyRef.current = location.key;
    if (phaseRef.current !== 'loading') return;

    const startedAt = Date.now();
    let sawSpinner = false;
    const watcher = window.setInterval(() => {
      if (phaseRef.current !== 'loading') {
        window.clearInterval(watcher);
        return;
      }
      if (document.getElementById('spinner')) {
        sawSpinner = true;
        return;
      }
      if (sawSpinner || Date.now() - startedAt >= 250) {
        window.clearInterval(watcher);
        finishRef.current();
      }
    }, 50);
    timersRef.current.push(watcher);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.key]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '3px',
        backgroundColor: TRACK_COLOR,
        pointerEvents: 'none',
        zIndex: 9999
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${width}%`,
          backgroundColor: BAR_COLOR,
          transition
        }}
      />
    </div>
  );
}
