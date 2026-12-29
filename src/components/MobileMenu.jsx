import { Link } from 'react-router';
import Modal from './Modal.jsx';
import { EMAIL, EMAIL_HREF, NAV, PHONE, PHONE_HREF } from '../data/site.js';

const itemClass =
  'border-b border-bone/10 py-4 font-heading text-3xl uppercase tracking-wide transition-colors hover:text-hazard';
const contactClass = 'block font-mono text-xs uppercase tracking-widest text-bone/60';

export default function MobileMenu({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="left"
      className="max-w-sm border-r-2 border-hazard bg-raw text-bone"
      title="Menu"
      titleClassName="sr-only"
    >
      <div className="flex h-full flex-col p-6">
        <p className="font-heading text-2xl tracking-wide">RAWWITIT</p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-bone/45">Austin, TX</p>
        <nav className="mt-10 flex flex-col gap-1" aria-label="Mobile">
          {NAV.map((item) => (
            <Link key={item.label} to={item.to} onClick={onClose} className={itemClass}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-1 pt-8">
          <a href={EMAIL_HREF} className={contactClass}>
            {EMAIL}
          </a>
          <a href={PHONE_HREF} className={contactClass}>
            {PHONE}
          </a>
        </div>
      </div>
    </Modal>
  );
}
