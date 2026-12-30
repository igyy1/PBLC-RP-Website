import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router';
import { navigation, site } from '../data/site';
import { useScroll, useScrollSpy } from '../lib/hooks';
import { Icon } from './icons';
import { AppLink, Button, Logo, Wordmark } from './ui';

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function Header() {
  const { pathname } = useLocation();
  const [solid, setSolid] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const spy = useScrollSpy(pathname === '/' ? ['about', 'after-about'] : []);

  const activeTo = pathname === '/' ? (spy === 'about' ? '/#about' : '/') : '/' + pathname.split('/')[1];

  useScroll(useCallback(() => {
    setSolid(scrollY > 4);
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  }, []));

  // Slide the marker under the active link.
  useIsoLayoutEffect(() => {
    const ul = list.current!;
    const place = () => {
      const link = ul.querySelector<HTMLElement>('[aria-current]');
      ul.style.setProperty('--w', link ? `${link.offsetWidth}` : '0');
      if (link) ul.style.setProperty('--x', `${link.offsetLeft}px`);
    };
    place();
    document.fonts?.ready.then(place);
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [activeTo]);

  const closeDrawer = () => drawer.current?.close();
  useEffect(closeDrawer, [pathname]);
  useEffect(() => {
    const mq = matchMedia('(min-width: 1261px)');
    mq.addEventListener('change', closeDrawer);
    return () => mq.removeEventListener('change', closeDrawer);
  }, []);

  const current = (to: string) => (to === activeTo ? (to.includes('#') ? 'location' as const : 'page' as const) : undefined);

  return (
    <header className={`site-header${solid ? ' is-solid' : ''}`}>
      <div className="site-header__bar">
        <AppLink to="/" className="site-header__brand"><Logo size={56} /><Wordmark /><span className="sr-only"> home</span></AppLink>
        <nav className="site-nav" aria-label="Main">
          <ul ref={list}>
            {navigation.map((n) => (
              <li key={n.to}><AppLink to={n.to} aria-current={current(n.to)}>{n.label}</AppLink></li>
            ))}
          </ul>
        </nav>
        <div className="site-header__join"><Button href={site.links.discord} size="small" icon="discord">Join Discord</Button></div>
        <button type="button" className="menu-button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
          <span>Menu</span><span className="menu-button__bars" aria-hidden="true" />
        </button>
      </div>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />

      <dialog className="drawer" ref={drawer} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && closeDrawer()}>
        <div className="drawer__panel">
          <div className="drawer__top">
            <Wordmark />
            <button type="button" className="icon-button" onClick={closeDrawer}><Icon name="close" size={22} /><span className="sr-only">Close menu</span></button>
          </div>
          <nav aria-label="Mobile">
            <ul>
              {[...navigation, { label: 'Contact', to: '/contact' }].map((n) => (
                <li key={n.to}><AppLink to={n.to} aria-current={current(n.to)} onClick={closeDrawer}>{n.label}</AppLink></li>
              ))}
            </ul>
          </nav>
          <Button href={site.links.discord} icon="discord">Join Discord</Button>
        </div>
      </dialog>
    </header>
  );
}
