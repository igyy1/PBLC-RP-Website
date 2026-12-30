import { useState } from 'react';
import { ArticleCard } from '../components/ArticleCard';
import { HeroBackground, HeroControls, useSlideshow } from '../components/HeroSlideshow';
import { Lightbox, MediaTile } from '../components/Media';
import { AppLink, Button, linkProps, Picture, Reveal, TextLink, Wordmark } from '../components/ui';
import { Icon } from '../components/icons';
import { MemberBar } from '../components/MemberBar';
import { content } from '../data/content';
import { site } from '../data/site';
import { listArticles } from '../lib/news';

const { about, departments, gallery, join, server } = content;

export function Home() {
  return (
    <>
      <Hero />
      <Introduction />
      <div id="after-about">
        <ServerPreview />
        <DepartmentsPreview />
        <NewsPreview />
        <MediaPreview />
        <JoinSection />
      </div>
    </>
  );
}

function Hero() {
  const slides = useSlideshow();
  return (
    <section className="hero" aria-label="Introduction">
      <HeroBackground {...slides} />
      <div className="wrap hero__inner">
        <MemberBar />
        <h1 className="hero__mark"><Wordmark /></h1>
        <div className="hero__row">
          <p className="hero__tagline">{site.tagline}</p>
          <div className="hero__copy">
            <p>{site.heroText}</p>
            <div className="button-row">
              <Button href={site.links.discord} icon="discord">Join our community</Button>
              <Button to="/#about" variant="line" icon="down">Explore PBLC</Button>
            </div>
          </div>
        </div>
        <div className="hero__foot">
          <HeroControls {...slides} />
          <AppLink to="/#about" className="hero__scroll"><span>Scroll</span><Icon name="down" size={16} /></AppLink>
        </div>
      </div>
    </section>
  );
}

function Introduction() {
  return (
    <section id="about" className="section intro" aria-labelledby="about-title">
      <div className="wrap">
        <Reveal><h2 id="about-title" className="intro__title">{about.title}</h2></Reveal>
        <div className="intro__grid">
          <figure className="intro__figure parallax">
            <Picture id={about.image} alt={about.imageAlt} sizes="(max-width: 900px) 160vw, 110vw" style={{ objectPosition: `${about.imageFocus.x}% ${about.imageFocus.y}%` }} />
          </figure>
          <div className="intro__text">
            <Reveal className="intro__lead"><p>{about.lead}</p></Reveal>
            <dl className="intro__list">
              {about.points.map((p) => (
                <Reveal key={p.title}>
                  <dt>{p.title}</dt>
                  <dd>{p.text}{p.link && p.linkLabel && <> <AppLink {...linkProps(p.link)} className="inline-link">{p.linkLabel}</AppLink>.</>}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
        {about.statement ? <Reveal className="intro__quote"><p>{about.statement}</p></Reveal> : <div className="intro__gap" />}
        <div className="arrivals">
          <h3>{about.stepsTitle}</h3>
          <ol>
            {about.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90}><strong>{s.title}</strong><p>{s.text}</p>{s.link && s.linkLabel && <TextLink {...linkProps(s.link)}>{s.linkLabel}</TextLink>}</Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/** The picture follows whichever focus is pointed at. On small screens each one carries its own picture instead. */
function ServerPreview() {
  const [active, setActive] = useState(0);
  if (!server.focuses.length) return null;
  return (
    <section className="server-preview" aria-labelledby="server-title">
      <div className="server-preview__art" aria-hidden="true">
        {server.focuses.map((f, i) => <div key={f.id} data-active={i === active || undefined}><Picture id={f.image} alt="" sizes="60vw" /></div>)}
      </div>
      <div className="wrap server-preview__inner">
        <h2 id="server-title">{server.title}</h2>
        <ul>
          {server.focuses.map((f, i) => (
            <li key={f.id} data-active={i === active || undefined} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <AppLink to={`/server#${f.id}`}>
                <span className="server-preview__image"><Picture id={f.image} alt="" sizes="100vw" /></span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </AppLink>
            </li>
          ))}
        </ul>
        <TextLink to="/server#server-news">Read the server news</TextLink>
      </div>
    </section>
  );
}

function DepartmentsPreview() {
  return (
    <section className="departments-preview" aria-labelledby="departments-title">
      <div className="wrap section-head">
        <h2 id="departments-title">Departments</h2>
        <TextLink to="/departments">All department information</TextLink>
      </div>
      <div className="fields">
        {departments.map((d) => (
          <article key={d.id} className={`field field--${d.theme}`}>
            <div className="field__art"><Picture id={d.image} alt="" sizes="(max-width: 900px) 100vw, 50vw" /></div>
            <div className="field__body">
              <p className="field__abbr" aria-hidden="true">{d.abbreviation.replace('PBLC:', '')}</p>
              <div className="field__info">
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <dl><dt>Representative</dt><dd>{d.representative}</dd></dl>
                <Button to={`/departments#${d.id}`} variant="line">{d.divisions.length ? 'Divisions and contact' : 'Department details'}</Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function NewsPreview() {
  const [first, ...rest] = listArticles().slice(0, 3);
  if (!first) return null;
  return (
    <section className="section" aria-labelledby="news-title">
      <div className="wrap">
        <div className="section-head"><h2 id="news-title">Latest news</h2><TextLink to="/news">All news</TextLink></div>
        <div className="news-preview">
          <Reveal><ArticleCard article={first} sizes="(max-width: 900px) 100vw, 60vw" /></Reveal>
          <div className="news-preview__side">
            {rest.map((a, i) => <Reveal key={a.slug} delay={90 * (i + 1)}><ArticleCard article={a} layout="row" sizes="240px" /></Reveal>)}
          </div>
        </div>
      </div>
    </section>
  );
}

const previewItems = [...gallery.filter((g) => g.homepage), ...gallery.filter((g) => !g.homepage)].slice(0, 5);

function MediaPreview() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="media-preview" aria-labelledby="media-title">
      <div className="wrap section-head"><h2 id="media-title">From the server</h2><TextLink to="/media">Open the gallery</TextLink></div>
      <div className="media-preview__grid">
        {previewItems.map((item, i) => <MediaTile key={item.id} item={item} onOpen={() => setOpen(i)} sizes="(max-width: 900px) 100vw, 60vw" />)}
      </div>
      <Lightbox items={previewItems} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
    </section>
  );
}

function JoinSection() {
  return (
    <section className="join" aria-labelledby="join-title">
      <div className="join__image parallax"><Picture id={join.image} alt="" /></div>
      <div className="wrap join__inner">
        <Reveal><h2 id="join-title">{join.title}</h2></Reveal>
        <Reveal delay={100} className="join__side">
          <p>{join.text}</p>
          <div className="button-row">
            <Button href={site.links.discord} icon="discord">Join our community</Button>
            <Button to="/applications" variant="line">View applications</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
