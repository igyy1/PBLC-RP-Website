import { useMemo, useState, type ReactNode } from 'react';
import { Icon } from '../components/icons';
import { useToast } from '../components/Toast';
import { AppLink, Button, copyText, PageHeader } from '../components/ui';
import { content } from '../data/content';
import { site } from '../data/site';
import type { Regulation } from '../data/types';
import { useScrollSpy } from '../lib/hooks';

const { regulations, pages } = content;

const norm = (s: string) => s.toLowerCase().replace(/[’‘]/g, "'");
const matches = (r: Regulation, q: string) => norm([r.title, r.text ?? '', ...(r.items ?? [])].join(' ')).includes(q);

export function Rules() {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState('all');
  const q = norm(query.trim());
  const sections = useMemo(() => regulations
    .filter((s) => scope === 'all' || s.id === scope)
    .map((s) => ({ ...s, rules: q ? s.rules.filter((r) => matches(r, q)) : s.rules }))
    .filter((s) => s.rules.length), [q, scope]);
  const count = sections.reduce((n, s) => n + s.rules.length, 0);
  const active = useScrollSpy(sections.flatMap((s) => [s.id, ...s.rules.map((r) => r.id)]));
  const activeSection = sections.find((s) => s.id === active || s.rules.some((r) => r.id === active))?.id;

  return (
    <>
      <PageHeader title="Rules" texture="ribbon" lede={pages.rules}>
        <Button href={site.links.regulationsChannel} variant="line" icon="discord">View the original in Discord</Button>
      </PageHeader>
      <div className="wrap rules">
        <aside className="rules__side">
          <nav aria-label="Regulations">
            {sections.map((s) => (
              <div key={s.id} className="rules__group" data-active={s.id === activeSection || undefined}>
                <AppLink to={`/rules#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>{s.title}</AppLink>
                <ol>{s.rules.map((r) => <li key={r.id}><AppLink to={`/rules#${r.id}`} aria-current={active === r.id ? 'location' : undefined}>{r.number && <span>{r.number}</span>}{r.title.replace(/ \(.*\)/, '')}</AppLink></li>)}</ol>
              </div>
            ))}
          </nav>
        </aside>
        <div className="rules__main">
          <div className="rules__search">
            <label className="search">
              <Icon name="search" /><span className="sr-only">Search the regulations</span>
              <input type="search" value={query} placeholder="Search the regulations" autoComplete="off" onChange={(e) => setQuery(e.target.value)} />
            </label>
            <div className="segments" role="group" aria-label="Choose a set of regulations">
              <button type="button" aria-pressed={scope === 'all'} onClick={() => setScope('all')}>All</button>
              {regulations.map((s) => <button key={s.id} type="button" aria-pressed={scope === s.id} onClick={() => setScope(s.id)}>{s.shortTitle}</button>)}
            </div>
            <p role="status" className="rules__count">{q ? (count ? `${count} ${count === 1 ? 'entry mentions' : 'entries mention'} “${query.trim()}”` : '') : ''}</p>
          </div>
          {sections.map((s) => (
            <section key={s.id} id={s.id} className={`regs regs--${s.id}`} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              <div className="regs__intro">{s.introduction.map((p) => <p key={p}>{p}</p>)}</div>
              <div className="regs__list">{s.rules.map((r) => <Rule key={r.id} rule={r} q={q} />)}</div>
            </section>
          ))}
          {!count && (
            <div className="empty">
              <p>No regulation mentions “{query.trim()}”{scope !== 'all' && ' in this set'}.</p>
              <button type="button" className="plain-button" onClick={() => { setQuery(''); setScope('all'); }}>Clear the search</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Rule({ rule, q }: { rule: Regulation; q: string }) {
  const toast = useToast();
  const copy = () => copyText(`${location.origin}${location.pathname}#${rule.id}`).then(
    () => toast(`Link to “${rule.title}” copied`), () => toast('Your browser blocked copying the link.'));
  return (
    <article id={rule.id} className="rule">
      {rule.number && <span className="rule__number">{rule.number}</span>}
      <div>
        <h3>{highlight(rule.title, q)}</h3>
        {rule.text && <p>{highlight(rule.text, q)}</p>}
        {rule.items && rule.items.length > 0 && <ul>{rule.items.map((i) => <li key={i}>{highlight(i, q)}</li>)}</ul>}
      </div>
      <button type="button" className="icon-button rule__link" onClick={copy}><Icon name="link" /><span className="sr-only">Copy link to {rule.title}</span></button>
    </article>
  );
}

function highlight(text: string, q: string): ReactNode {
  if (!q) return text;
  const out: ReactNode[] = [];
  const hay = norm(text);
  let from = 0;
  for (let at = hay.indexOf(q); at !== -1; at = hay.indexOf(q, from)) {
    out.push(text.slice(from, at), <mark key={at}>{text.slice(at, at + q.length)}</mark>);
    from = at + q.length;
  }
  return [...out, text.slice(from)];
}
