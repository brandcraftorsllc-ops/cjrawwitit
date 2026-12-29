import { Link } from 'react-router';
import { Instagram, Mail, Music, Phone } from './icons.jsx';
import { EMAIL, EMAIL_HREF, INSTAGRAM_URL, PHONE, PHONE_HREF, TIKTOK_URL } from '../data/site.js';
import { useJumpTo } from '../hooks/useJumpTo.js';

const SHOP_LINKS = [
  { label: 'Tees', to: '/?cat=tees' },
  { label: 'Hoodies', to: '/?cat=hoodies' },
  { label: 'Sets', to: '/?cat=sets' },
  { label: 'Hats & Accessories', to: '/?cat=hats' },
];
const HELP_LINKS = [
  { label: 'Shipping & Returns', to: '/help' },
  { label: 'Fit Guide', to: '/fit-guide' },
  { label: 'Contact', to: '/help' },
  { label: 'About', to: '/about' },
];
const SOCIAL_LINKS = [
  { label: 'RAWWITIT on Instagram', href: INSTAGRAM_URL, icon: Instagram },
  { label: 'RAWWITIT on TikTok', href: TIKTOK_URL, icon: Music },
];
const listClass = 'mt-4 space-y-2.5 font-body text-sm text-bone/70';

function FooterHeading({ children }) {
  return <h3 className="font-heading text-sm uppercase tracking-[0.18em] text-hazard">{children}</h3>;
}

function FooterLinks({ links }) {
  return links.map((link) => (
    <li key={link.label}>
      <Link to={link.to} className="hover:text-bone">
        {link.label}
      </Link>
    </li>
  ));
}

export default function Footer() {
  const jumpTo = useJumpTo();
  return (
    <footer className="grain relative overflow-hidden border-t-2 border-white/10 bg-raw pb-10">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="grid gap-10 border-b border-white/10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <FooterHeading>Shop</FooterHeading>
            <ul className={listClass}>
              <li>
                <button type="button" onClick={() => jumpTo('shop')} className="hover:text-bone">
                  The Latest Drop
                </button>
              </li>
              <FooterLinks links={SHOP_LINKS} />
            </ul>
          </div>
          <div>
            <FooterHeading>Help</FooterHeading>
            <ul className={listClass}>
              <FooterLinks links={HELP_LINKS} />
            </ul>
          </div>
          <div>
            <FooterHeading>Contact</FooterHeading>
            <ul className={listClass}>
              <li>
                <a href={EMAIL_HREF} className="inline-flex items-center gap-2 hover:text-bone">
                  <Mail className="h-4 w-4" /> {EMAIL}
                </a>
              </li>
              <li>
                <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-bone">
                  <Phone className="h-4 w-4" /> {PHONE}
                </a>
              </li>
              <li className="font-mono text-xs uppercase tracking-widest text-bone/45">Austin, Texas</li>
            </ul>
          </div>
          <div>
            <FooterHeading>Social</FooterHeading>
            <div className="mt-4 flex gap-3">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-12 w-12 items-center justify-center border-2 border-bone/25 text-bone transition-colors hover:border-hazard hover:text-hazard"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-bone/40">
              Tag @rawwitit to get featured
            </p>
          </div>
        </div>
        <div className="relative pt-8">
          <p className="select-none font-heading text-[19vw] leading-[0.8] tracking-[-0.02em] text-bone/10 lg:text-[13vw]">
            RAWWITIT
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-widest text-bone/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© Rawwitit Dezignz n Werrz · Austin, TX</p>
          <p>Raw with it.</p>
        </div>
      </div>
    </footer>
  );
}
