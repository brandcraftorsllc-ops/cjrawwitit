import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from '../data/site.js';

const DETAILS = [
  { label: 'Owner', value: 'Cj Johnson' },
  { label: 'Based', value: 'Austin, Texas' },
  { label: 'Email', value: EMAIL, href: EMAIL_HREF },
  { label: 'Phone', value: PHONE, href: PHONE_HREF },
];

export default function About() {
  return (
    <div className="bg-raw">
      <section className="grain relative overflow-hidden">
        <div className="absolute inset-0">
          <Img
            name="screen-printing-studio"
            alt="Hands screen printing a shirt in a small garage studio"
            className="h-full w-full"
            sizes="max(100vw, 980px)"
            priority
          />
          <div className="absolute inset-0 bg-raw/80" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
          <TapeLabel rotate={-3} variant="orange">
            Who we are
          </TapeLabel>
          <h1 className="mt-5 max-w-4xl headline text-[clamp(2.4rem,8vw,6.5rem)] text-bone">
            Built from nothing. Worn with everything.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 font-body text-base leading-relaxed text-bone/75 sm:text-lg">
            <p>
              Rawwitit started in Austin with one idea: wear it raw, wear it real. Every piece is designed by Cj Johnson
              for people who move different.
            </p>
            <p>
              We print in small runs, we keep the pieces heavy, and we don&apos;t restock just because something sold
              out. When a drop is gone, it&apos;s gone.
            </p>
            <p className="text-bone/50">
              Full brand story coming from the client — this is placeholder copy until the real words land.
            </p>
            <p className="marker -rotate-2 text-xl text-tape sm:text-2xl">– Cj</p>
          </div>
          <aside className="border-2 border-bone/20 p-6">
            <h2 className="font-heading text-sm uppercase tracking-[0.18em] text-hazard">The details</h2>
            <dl className="mt-4 space-y-4 font-body text-sm text-bone/70">
              {DETAILS.map((detail) => (
                <div key={detail.label}>
                  <dt className="font-heading text-[11px] uppercase tracking-[0.16em] text-bone/40">{detail.label}</dt>
                  <dd className="mt-1">
                    {detail.href ? (
                      <a href={detail.href} className="underline underline-offset-4">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <Link to="/" className="btn-hard mt-6 w-full">
              Shop the drop
            </Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
