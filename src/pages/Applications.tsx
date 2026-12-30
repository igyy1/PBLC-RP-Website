import { useState } from 'react';
import { Icon } from '../components/icons';
import { useToast } from '../components/Toast';
import { AppLink, Button, PageHeader, Reveal, StatusBadge, TextLink } from '../components/ui';
import { content } from '../data/content';
import { site } from '../data/site';
import type { RecruitmentStatus, Team } from '../data/types';

const { staffApplication: staff, departments, teams, pages } = content;

const order: RecruitmentStatus[] = ['open', 'exceptions', 'closed', 'unknown'];
const sorted = [...teams].sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));

export function Applications() {
  return (
    <>
      <PageHeader title="Applications" texture="rosette-12" lede={pages.applications} />
      <StaffApplication />
      <section className="section" aria-labelledby="team-apps-title">
        <div className="wrap">
          <div className="section-head"><h2 id="team-apps-title">Internal teams</h2><TextLink to="/teams">Full team directory</TextLink></div>
          <div className="openings">{sorted.map((t, i) => <Reveal key={t.id} delay={(i % 3) * 70}><Opening team={t} /></Reveal>)}</div>
        </div>
      </section>
      <section className="section section--raised" aria-labelledby="dept-apps-title">
        <div className="wrap">
          <div className="section-head"><h2 id="dept-apps-title">Department recruitment</h2><TextLink to="/departments">About the departments</TextLink></div>
          <p className="section-intro">Departments handle their own recruitment. Join the department’s Discord server to ask what is open.</p>
          <ul className="dept-apps">
            {departments.map((d) => (
              <li key={d.id} className={`dept-apps__item dept-apps__item--${d.theme}`}>
                <strong>{d.abbreviation}</strong><span>{d.name}</span><span className="dept-apps__rep">{d.representative}</span>
                <Button href={d.discord} variant="line" size="small" icon="discord">Join server</Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function StaffApplication() {
  const [checked, setChecked] = useState<number[]>([]);
  const toast = useToast();
  const total = staff.requirements.length;
  const toggle = (i: number) => {
    const next = checked.includes(i) ? checked.filter((x) => x !== i) : [...checked, i];
    setChecked(next);
    if (next.length === total) toast('All requirements confirmed. You are ready to apply.');
  };
  return (
    <section className="staff-app" aria-labelledby="staff-title">
      <div className="wrap staff-app__grid">
        <div className="staff-app__lead">
          <StatusBadge status={staff.status} />
          <h2 id="staff-title">{staff.title}</h2>
          <p>{staff.introduction}</p>
          <div className="staff-app__apply">
            <Button href={staff.href}>Start your application</Button>
            {staff.href.includes('melonly') && <p className="note">The form is hosted on Melonly and asks you to sign in.</p>}
          </div>
        </div>
        <div className="staff-app__form">
          <div className="staff-app__progress">
            <h3>Requirements</h3>
            <p aria-live="polite">{checked.length} of {total} confirmed</p>
            <span aria-hidden="true"><span style={{ transform: `scaleX(${checked.length / total})` }} /></span>
          </div>
          <ol>
            {staff.requirements.map((r, i) => (
              <li key={i}>
                <label className="check">
                  <input type="checkbox" checked={checked.includes(i)} onChange={() => toggle(i)} />
                  <span className="check__box"><Icon name="check" size={16} /></span>
                  <span className="check__number">{i + 1}</span>
                  <span>{r.text}{r.link && r.linkLabel && <> <a href={r.link} target="_blank" rel="noopener noreferrer" className="inline-link">{r.linkLabel}<span className="sr-only"> (opens in a new tab)</span></a></>}</span>
                </label>
              </li>
            ))}
          </ol>
          <p className="note">This checklist is for you. Nothing is saved or sent.</p>
        </div>
      </div>
      {/* Outside the grid: the sticky column would otherwise slide over it. */}
      {staff.additional.length > 0 && <dl className="wrap staff-app__notes">{staff.additional.map((a) => <div key={a.title}><dt>{a.title}</dt><dd>{a.text}</dd></div>)}</dl>}
    </section>
  );
}

function Opening({ team }: { team: Team }) {
  const { action, status } = team;
  const href = action.kind === 'form' ? action.href : site.links.discord;
  return (
    <article className={`opening opening--${status}`}>
      <StatusBadge status={status} />
      <h3>{team.name}</h3>
      <p>{team.summary}</p>
      {team.requirements.length > 0 && <ul className="ticks">{team.requirements.map((r) => <li key={r}>{r}</li>)}</ul>}
      <div className="opening__foot">
        <Button href={href} size="small" variant={status === 'open' ? 'solid' : 'line'} icon={action.kind === 'form' ? 'external' : 'discord'}>{action.label}</Button>
        <AppLink to={`/teams#${team.id}`} className="inline-link">Team profile</AppLink>
      </div>
    </article>
  );
}
