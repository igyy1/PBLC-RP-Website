import { navigation, site } from '../data/site';
import { content } from '../data/content';
import { AppLink, Button, Logo, Wordmark } from './ui';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__top">
        <div className="site-footer__intro">
          <Logo size={150} />
          <p>{site.footerText}</p>
          <Button href={site.links.discord} icon="discord">Join Discord</Button>
        </div>
        <nav aria-label="Footer" className="site-footer__nav">
          <div>
            <h2>Community</h2>
            <ul>{[...navigation.filter((n) => n.to !== '/departments'), { label: 'Contact', to: '/contact' }].map((n) => <li key={n.to}><AppLink to={n.to}>{n.label}</AppLink></li>)}</ul>
          </div>
          <div>
            <h2>Departments</h2>
            <ul>{content.departments.map((d) => <li key={d.id}><AppLink to={`/departments#${d.id}`}>{d.abbreviation}</AppLink></li>)}</ul>
          </div>
          <div>
            <h2>Elsewhere</h2>
            <ul>
              <li><AppLink href={site.links.discord}>Discord</AppLink></li>
              <li><AppLink href={site.links.roblox}>Roblox community</AppLink></li>
              <li><AppLink href={site.links.codeOfConduct}>IIC Code of Conduct</AppLink></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="site-footer__mark" aria-hidden="true"><Wordmark /></div>
      <div className="wrap site-footer__legal">
        <p>© {site.year} PBLC:RP. All rights reserved.</p>
        <p>A fan-run roleplay community. Not affiliated with Roblox, ER:LC or any government agency.</p>
      </div>
    </footer>
  );
}
