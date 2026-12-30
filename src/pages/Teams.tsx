import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Icon } from '../components/icons';
import { AppLink, Button, Leader, PageHeader, Reveal, StatusBadge } from '../components/ui';
import { site } from '../data/site';
import { content } from '../data/content';
import type { RecruitmentStatus, Team } from '../data/types';
import { withTransition } from '../lib/hooks';

const { iic, teams, pages } = content;

const filters: { value: RecruitmentStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All' }, { value: 'open', label: 'Open' }, { value: 'closed', label: 'Closed' }, { value: 'unknown', label: 'Not published' },
];

export function Teams() {
  const { hash } = useLocation();
  const [filter, setFilter] = useState<RecruitmentStatus | 'all'>('all');
  const [open, setOpen] = useState<string[]>(teams.slice(0, 1).map((t) => t.id));
  const visible = teams.filter((t) => filter === 'all' || t.status === filter);

  // Links such as /teams#design open that team's profile.
  useEffect(() => {
    const id = hash.slice(1);
    if (teams.some((t) => t.id === id)) { setFilter('all'); setOpen([id]); }
  }, [hash]);

  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const allOpen = visible.length > 0 && visible.every((t) => open.includes(t.id));

  return (
    <>
      <PageHeader title="Teams" texture="rosette-7" lede={pages.teams} />

      <section id="iic" className="iic" aria-labelledby="iic-title">
        <div className="wrap iic__grid">
          <Reveal className="iic__head">
            <p className="iic__abbr">{iic.short}</p>
            <h2 id="iic-title">{iic.name}</h2>
          </Reveal>
          <Reveal className="iic__slogan"><p>{iic.slogan}</p></Reveal>
          <div className="iic__body">
            <p className="iic__lede">{iic.description}</p>
            <h3>Our promise</h3>
            <p>{iic.promise}</p>
            <div className="button-row">
              <Button href={site.links.codeOfConduct}>Read the Code of Conduct</Button>
            </div>
          </div>
          <div className="iic__lists">
            <div><h3>Cases handled</h3><ul>{iic.cases.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div><h3>Standards</h3><ul>{iic.standards.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
          <div className="iic__foot">
            {iic.leadership.map((p, i) => <Leader key={i} person={p} />)}
            <dl>
              <div><dt>Maximum membership</dt><dd>{iic.membership}</dd></div>
              <div><dt>Contact</dt><dd>{iic.contact}</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section directory" aria-labelledby="directory-title">
        <div className="wrap">
          <div className="section-head"><h2 id="directory-title">The other teams</h2>
            <button type="button" className="plain-button" onClick={() => setOpen(allOpen ? [] : visible.map((t) => t.id))}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
          </div>
          <div className="toolbar">
            <div className="segments" role="group" aria-label="Filter by recruitment status">
              {filters.map((f) => (
                <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => withTransition(() => setFilter(f.value))}>
                  {f.label} <span>{f.value === 'all' ? teams.length : teams.filter((t) => t.status === f.value).length}</span>
                </button>
              ))}
            </div>
            <div className="legend" aria-label="Status key"><StatusBadge status="open" /><StatusBadge status="exceptions" /><StatusBadge status="closed" /></div>
          </div>
          <ul className="roster">
            {visible.map((t) => <TeamRow key={t.id} team={t} open={open.includes(t.id)} onToggle={() => toggle(t.id)} />)}
          </ul>
        </div>
      </section>
    </>
  );
}

function TeamRow({ team, open, onToggle }: { team: Team; open: boolean; onToggle: () => void }) {
  const { action } = team;
  return (
    <li id={team.id} className={`team${open ? ' is-open' : ''}`} style={{ viewTransitionName: `team-${team.id}` }}>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={`${team.id}-profile`} onClick={onToggle}>
          <span className="team__name">{team.name}</span>
          <span className="team__summary">{team.summary}</span>
          <StatusBadge status={team.status} />
          <span className="team__toggle"><Icon name="plus" size={20} /></span>
        </button>
      </h3>
      <div className="expander" data-open={open || undefined} id={`${team.id}-profile`}>
        <div>
          <div className="team__profile">
            <div className="team__about">
              <p>{team.description}</p>
              {action.kind === 'form' && <Button href={action.href} variant={team.status === 'open' ? 'solid' : 'line'}>{action.label}</Button>}
              {action.kind === 'ticket' && <><Button href={site.links.discord} icon="discord" variant={team.status === 'open' ? 'solid' : 'line'}>{action.label}</Button><p className="note">Tickets are opened in the Discord server.</p></>}
            </div>
            <div><h4>Responsibilities</h4><ul className="ticks">{team.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></div>
            <div>
              {team.requirements.length > 0 && <><h4>Requirements</h4><ul className="ticks">{team.requirements.map((r) => <li key={r}>{r}</li>)}</ul></>}
              <h4>Leadership</h4>
              {team.leadership.length ? team.leadership.map((p, i) => <Leader key={i} person={p} />) : <p className="note">Not published.</p>}
              {team.requirements.length === 0 && <p className="note">No requirements published. <AppLink to="/contact" className="inline-link">Ask a question</AppLink></p>}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
