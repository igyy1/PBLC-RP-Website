import { AppLink, Button, CopyHandle, DemoTag, PageHeader, Picture, Reveal } from '../components/ui';
import { content } from '../data/content';
import { formatDate, listDepartmentArticles } from '../lib/news';

const { departments, pages } = content;

export function Departments() {
  return (
    <>
      <PageHeader title="Departments" texture="rosette-3" lede={pages.departments}>
        <nav className="dept-index" aria-label="Departments on this page">
          {departments.map((d) => <AppLink key={d.id} to={`/departments#${d.id}`} className={`dept-index__item dept-index__item--${d.theme}`}><strong>{d.abbreviation}</strong><span>{d.name}</span></AppLink>)}
        </nav>
      </PageHeader>
      {departments.map((d) => {
        const news = listDepartmentArticles(d.id).slice(0, 4);
        return (
        <section key={d.id} id={d.id} className={`dept dept--${d.theme}`} aria-labelledby={`${d.id}-title`}>
          <div className="dept__art parallax"><Picture id={d.image} alt="" /></div>
          <div className="wrap dept__inner">
            <p className="dept__abbr" aria-hidden="true">{d.abbreviation.replace('PBLC:', '')}</p>
            <Reveal className="dept__main">
              <h2 id={`${d.id}-title`}>{d.name}</h2>
              <p className="dept__lede">{d.description}</p>
              <Button href={d.discord} icon="discord">Join the {d.abbreviation} Discord</Button>
            </Reveal>
            <Reveal delay={90} className="dept__facts">
              <dl>
                <div><dt>Abbreviation</dt><dd>{d.abbreviation}</dd></div>
                <div><dt>Representative</dt><dd><CopyHandle value={d.representative} /></dd></div>
                <div><dt>Recruitment</dt><dd>{d.recruitment}</dd></div>
              </dl>
            </Reveal>
            {d.divisions.length > 0 && (
              <Reveal className="dept__divisions">
                <h3>Divisions</h3>
                <ul>{d.divisions.map((v) => <li key={v.name}><h4>{v.name}</h4><p>{v.description}</p></li>)}</ul>
              </Reveal>
            )}
            {news.length > 0 && (
              <Reveal className="dept__news">
                <h3>{d.abbreviation} news</h3>
                <ul>{news.map((a) => <li key={a.slug}><AppLink to={`/news/${a.slug}`}><time dateTime={a.date}>{formatDate(a.date)}</time><strong>{a.title}</strong>{a.demo && <DemoTag />}</AppLink></li>)}</ul>
              </Reveal>
            )}
          </div>
        </section>
        );
      })}
    </>
  );
}
