import { Link } from 'react-router';
import FitNotes from '../components/FitNotes.jsx';
import SizeChart from '../components/SizeChart.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { GUIDE_FIT_NOTES, MEASURING_STEPS } from '../data/content.js';

export default function FitGuide() {
  return (
    <div className="bg-concrete text-raw">
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <TapeLabel rotate={-2} variant="dark">
          Fit guide
        </TapeLabel>
        <h1 className="mt-5 headline text-[clamp(2.6rem,9vw,7rem)]">Know your size</h1>
        <p className="mt-4 max-w-2xl font-body text-base leading-relaxed text-raw/70">
          Everything we make runs oversized and boxy on purpose. If you want a regular fit, size down one. Between
          sizes? Size down.
        </p>
        <FitNotes notes={GUIDE_FIT_NOTES} headingLevel="h2" />
        <div className="mt-10 border-2 border-raw bg-bone p-5 sm:p-8">
          <h2 className="font-heading text-xl uppercase tracking-[0.12em]">Size chart</h2>
          <div className="mt-5">
            <SizeChart />
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {MEASURING_STEPS.map((step, index) => (
            <div key={step.label}>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-raw/45">0{index + 1}</p>
              <h3 className="mt-2 font-heading text-lg uppercase tracking-[0.08em]">{step.label}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-raw/70">{step.copy}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/" className="btn-hard">
            Shop the drop
          </Link>
          <Link to="/help" className="btn-outline">
            Shipping &amp; returns
          </Link>
        </div>
      </section>
    </div>
  );
}
