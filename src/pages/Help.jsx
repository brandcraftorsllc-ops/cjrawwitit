import { Link } from 'react-router';
import TapeLabel from '../components/TapeLabel.jsx';
import { HELP_TOPICS } from '../data/content.js';
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from '../data/site.js';

export default function Help() {
  return (
    <div className="bg-concrete text-raw">
      <section className="mx-auto max-w-[1000px] px-4 py-16 sm:px-6 sm:py-24">
        <TapeLabel rotate={-2} variant="dark">
          Help
        </TapeLabel>
        <h1 className="mt-5 headline text-[clamp(2.4rem,8vw,5.5rem)]">Shipping &amp; returns</h1>
        <div className="mt-10 space-y-4">
          {HELP_TOPICS.map((topic) => (
            <div key={topic.label} className="border-2 border-raw p-5 sm:p-6">
              <h2 className="font-heading text-lg uppercase tracking-[0.1em]">{topic.label}</h2>
              <p className="mt-2 font-body text-sm leading-relaxed text-raw/70">{topic.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 border-2 border-raw bg-raw p-6 text-bone">
          <h2 className="font-heading text-xl uppercase tracking-[0.1em]">Contact</h2>
          <p className="mt-2 font-body text-sm text-bone/70">Real person, usually replies within a day.</p>
          <div className="mt-4 space-y-1 font-mono text-sm">
            <p>
              <a href={EMAIL_HREF} className="underline underline-offset-4">
                {EMAIL}
              </a>
            </p>
            <p>
              <a href={PHONE_HREF} className="underline underline-offset-4">
                {PHONE}
              </a>
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/" className="btn-hard">
            Shop the drop
          </Link>
          <Link to="/fit-guide" className="btn-outline">
            Fit guide
          </Link>
        </div>
      </section>
    </div>
  );
}
