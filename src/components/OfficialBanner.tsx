import { useState } from 'react';
import { site } from '../data/site';
import { Icon } from './icons';
import { Colon, shortUrl } from './ui';

/** After the banner on US government sites, and doubling as the non-affiliation notice. */
export function OfficialBanner() {
  const [open, setOpen] = useState(false);
  return (
    <aside className={`official${open ? ' is-open' : ''}`} aria-label="About this website">
      <div className="wrap official__bar">
        <Colon />
        <p>The official website of PBLC:RP<span>, a Roblox roleplay community</span></p>
        <button type="button" aria-expanded={open} aria-controls="official-details" onClick={() => setOpen(!open)}>
          How to check <Icon name="plus" size={14} />
        </button>
      </div>
      <div className="expander" data-open={open || undefined} id="official-details">
        <div>
          <div className="wrap official__details">
            <div>
              <h2>Use our official links</h2>
              <p>The PBLC:RP Discord invitation is <a href={site.links.discord} target="_blank" rel="noopener noreferrer">{shortUrl(site.links.discord)}</a>. Our Roblox community is <a href={site.links.roblox} target="_blank" rel="noopener noreferrer">PBLC:RP on Roblox</a>.</p>
            </div>
            <div>
              <h2>This is a game community</h2>
              <p>Departments on this site exist only within roleplay. PBLC:RP is not a government body and is not affiliated with Roblox, the makers of ER:LC or any real agency.</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
