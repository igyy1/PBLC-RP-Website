/** Small shared pieces: links, buttons, images, reveal, status, wordmark. */
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { content } from '../data/content';
import { statusLabels } from '../data/options';
import type { ImageId, Person, RecruitmentStatus } from '../data/types';
import { asset } from '../lib/asset';
import { images } from '../lib/images';
import { useToast } from './Toast';
import { Icon, type IconName } from './icons';

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(' ');

/** The brand's colon: two squares, steel over red, like a light bar turned on its end. */
export const Colon = () => <span className="colon" aria-hidden="true" />;

export function Wordmark({ prefix = 'PBLC', suffix = 'RP', breakable }: { prefix?: string; suffix?: string; breakable?: boolean }) {
  return (
    <span className="wordmark">
      <span className="sr-only">{`${prefix}:${suffix}`}</span>
      <span aria-hidden="true"><span>{prefix}</span><Colon />{breakable && <wbr />}<span>{suffix}</span></span>
    </span>
  );
}

interface AppLinkProps {
  to?: string; href?: string; className?: string; children: ReactNode; style?: CSSProperties;
  onClick?: (e: MouseEvent) => void; 'aria-current'?: 'page' | 'location'; 'aria-label'?: string; 'data-cursor'?: string;
}

/** Internal links use the router and scroll smoothly to same-page anchors; external links open a new tab. */
export function AppLink({ to, href, children, onClick, ...rest }: AppLinkProps) {
  const pathname = useLocation().pathname.replace(/(.)\/$/, '$1');
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} {...rest}>
        {children}<span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  const [path, hash] = (to ?? '/').split('#');
  const samePage = (path || pathname) === pathname;
  return (
    <Link to={to ?? '/'} viewTransition={!samePage} preventScrollReset={samePage} {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (!samePage || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
        const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        if (hash) document.getElementById(hash)?.scrollIntoView({ behavior });
        else scrollTo({ top: 0, behavior });
      }}>
      {children}
    </Link>
  );
}

interface ButtonProps { to?: string; href?: string; children: ReactNode; variant?: 'solid' | 'line'; icon?: IconName; size?: 'small'; onClick?: () => void }

/** A label and a square end cell for the icon, divided by a rule. */
export function Button({ to, href, children, variant = 'solid', icon, size, onClick }: ButtonProps) {
  const className = cx('button', `button--${variant}`, size && `button--${size}`);
  const inner = (
    <>
      <span className="button__label">{children}</span>
      <span className="button__cell"><Icon name={icon ?? (href ? 'external' : 'arrow')} /></span>
    </>
  );
  if (!to && !href) return <button type="button" className={className} onClick={onClick}>{inner}</button>;
  return <AppLink to={to} href={href} className={className} onClick={onClick}>{inner}</AppLink>;
}

export function TextLink({ to, href, children }: { to?: string; href?: string; children: ReactNode }) {
  return (
    <AppLink to={to} href={href} className="text-link">
      <span>{children}</span><Icon name={href ? 'external' : 'arrow'} size={16} />
    </AppLink>
  );
}

interface PictureProps { id: ImageId; alt: string; sizes?: string; priority?: boolean; className?: string; style?: CSSProperties }

export function Picture({ id, alt, sizes = '100vw', priority, className, style }: PictureProps) {
  const img = images[id];
  if (!img) return null;
  const src = (w: number) => asset(`images/${id}-${w}.webp`);
  return (
    <img className={className} style={style} alt={alt} width={img.width} height={img.height} sizes={sizes}
      src={src(img.widths[Math.min(1, img.widths.length - 1)])}
      srcSet={img.widths.map((w) => `${src(w)} ${w}w`).join(', ')}
      loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />
  );
}
export const imageRatio = (id: ImageId) => (images[id] ? images[id].width / images[id].height : 1.5);

/** The community's emblem, set in the admin panel. */
export const Logo = ({ size, className }: { size: number; className?: string }) => <Picture id={content.site.logo} alt="" sizes={`${size}px`} priority className={cx('logo', className)} />;

/** Splits a saved link into the right AppLink prop: paths stay on this site, everything else opens a new tab. */
export const linkProps = (link: string) => (link.startsWith('/') ? { to: link } : { href: link });
export const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

let observer: IntersectionObserver | undefined;
const observe = (el: Element) => {
  observer ??= new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-in', ''); observer!.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  observer.observe(el);
  return () => observer!.unobserve(el);
};

/** Fades content up the first time it is scrolled into view. */
export function Reveal({ children, className, delay = 0, as: Tag = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' }) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  useEffect(() => observe(ref.current!), []);
  return <Tag ref={ref} className={className} data-reveal="" style={{ '--delay': `${delay}ms` } as CSSProperties}>{children}</Tag>;
}

export function StatusBadge({ status }: { status: RecruitmentStatus }) {
  return <span className={`status status--${status}`}><span className="status__mark" aria-hidden="true" />{statusLabels[status]}</span>;
}

export const DemoTag = () => <span className="demo-tag">Demonstration</span>;

export function CopyHandle({ value }: { value: string }) {
  const toast = useToast();
  return (
    <button type="button" className="handle" onClick={() => copyText(value).then(
      () => toast(`Copied ${value}`), () => toast('Your browser blocked copying. Select the name and copy it instead.'))}>
      <span>{value}</span><Icon name="copy" size={16} /><span className="sr-only">Copy username</span>
    </button>
  );
}

export const copyText = (text: string) =>
  navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error('Clipboard unavailable'));

export function Leader({ person }: { person: Person }) {
  return (
    <div className={cx('leader', !person.appointed && 'leader--vacant')}>
      <span className="leader__mark" aria-hidden="true">{person.appointed ? person.name.slice(0, 1) : ''}</span>
      <div>
        <p className="leader__role">{person.role}</p>
        {person.appointed ? <CopyHandle value={person.name} /> : <p className="leader__name">{person.name}</p>}
      </div>
    </div>
  );
}

/** Interior page masthead. The title uses the community's own namespace, e.g. PBLC:TEAMS. */
export function PageHeader({ title, lede, texture, children }: { title: string; lede: string; texture: 'rosette-3' | 'rosette-7' | 'rosette-12' | 'ribbon'; children?: ReactNode }) {
  return (
    <header className={`page-header page-header--${texture.split('-')[0]}`}>
      <img className="page-header__texture" src={asset(`images/${texture}.svg`)} alt="" aria-hidden="true" />
      <div className="wrap page-header__inner">
        <h1 className="page-title"><Wordmark suffix={title} breakable /></h1>
        <p className="page-header__lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}
