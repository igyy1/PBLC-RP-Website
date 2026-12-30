import { useToast } from '../components/Toast';
import { Icon } from '../components/icons';
import { AppLink, Button, copyText, linkProps, PageHeader, shortUrl } from '../components/ui';
import { content } from '../data/content';
import { site } from '../data/site';

export function Contact() {
  const toast = useToast();
  return (
    <>
      <PageHeader title="Contact" texture="ribbon" lede={content.pages.contact} />
      <section className="section section--tight" aria-labelledby="contact-title">
        <div className="wrap contact">
          <div className="contact__card">
            <Icon name="discord" size={44} />
            <h2 id="contact-title">Official Discord server</h2>
            <p>Tickets, announcements and support for the whole community.</p>
            <Button href={site.links.discord} icon="discord">Join Discord</Button>
            <button type="button" className="handle" onClick={() => copyText(site.links.discord).then(() => toast('Invitation link copied'), () => toast('Your browser blocked copying the link.'))}>
              <span>{shortUrl(site.links.discord)}</span><Icon name="copy" size={16} /><span className="sr-only">Copy invitation link</span>
            </button>
          </div>
          <ul className="contact__routes">
            {content.contactRoutes.map((r) => (
              <li key={r.id}>
                <AppLink {...linkProps(r.link)}>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <span className="contact__via">{r.via}</span>
                  <span className="contact__action">{r.action}<Icon name={r.link.startsWith('/') ? 'arrow' : 'external'} size={16} /></span>
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
