import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import { getMeta } from '../lib/seo';
import { useScroll } from '../lib/hooks';
import { Footer } from './Footer';
import { Header } from './Header';
import { Icon } from './icons';
import { OfficialBanner } from './OfficialBanner';
import { ToastProvider } from './Toast';
import { Logo } from './ui';

export function Layout() {
  return (
    <ToastProvider>
      <a className="skip-link" href="#main">Skip to content</a>
      <Loader />
      <OfficialBanner />
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
      <Footer />
      <BackToTop />
      <CursorLabel />
      <PageMeta />
      {/* Every first load shares the key "default", so add the path or pages inherit each other's scroll position. */}
      <ScrollRestoration getKey={(l) => (l.key === 'default' ? `default:${l.pathname}${l.hash}` : l.key)} />
    </ToastProvider>
  );
}

/** Pure CSS, so it always clears itself. Shown once per visit. */
const Loader = () => <div className="loader" aria-hidden="true"><div className="loader__mark"><Logo size={240} /></div></div>;

function PageMeta() {
  const { pathname } = useLocation();
  const [announcement, setAnnouncement] = useState('');
  const first = useRef(true);
  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    if (first.current) { first.current = false; return; }
    setAnnouncement(meta.title);
  }, [pathname]);
  return <div className="sr-only" aria-live="assertive">{announcement}</div>;
}

function BackToTop() {
  const [shown, setShown] = useState(false);
  useScroll(useCallback(() => setShown(scrollY > innerHeight * 1.2), []));
  return (
    <button type="button" className="to-top" data-shown={shown || undefined} tabIndex={shown ? 0 : -1} aria-hidden={!shown}
      onClick={() => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
      <Icon name="up" size={20} /><span className="sr-only">Back to top</span>
    </button>
  );
}

/** A small label that follows a mouse over elements with data-cursor. Never shown for touch. */
function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current!;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
    const tick = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      el.style.translate = `${x}px ${y}px`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const target = (e.target as Element).closest?.<HTMLElement>('[data-cursor]');
      if (target) {
        if (!el.hasAttribute('data-shown')) { x = e.clientX; y = e.clientY; }
        el.firstElementChild!.textContent = target.dataset.cursor!;
      }
      el.toggleAttribute('data-shown', Boolean(target));
      tx = e.clientX; ty = e.clientY;
      if (target) frame ||= requestAnimationFrame(tick);
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(frame); };
  }, []);
  return <div className="cursor-label" ref={ref} aria-hidden="true"><span /></div>;
}
