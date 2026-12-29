import { Link } from 'react-router';
import FitNotes from '../components/FitNotes.jsx';
import SizeChart from '../components/SizeChart.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { ArrowRight } from '../components/icons.jsx';
import { HOME_FIT_NOTES } from '../data/content.js';

export default function FitAndQuality() {
  return (
    <section className="bg-concrete py-16 text-raw sm:py-20">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <TapeLabel rotate={-2}>Know before you buy</TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2.2rem,6vw,4.5rem)]">Fit &amp; quality</h2>
          </div>
          <Link
            to="/fit-guide"
            className="inline-flex items-center gap-2 font-heading text-sm uppercase tracking-[0.14em] underline underline-offset-8 hover:text-bruise"
          >
            Full size chart <ArrowRight className="h-4 w-4" strokeWidth={3} />
          </Link>
        </div>
        <FitNotes notes={HOME_FIT_NOTES} />
        <div className="mt-10 border-2 border-raw bg-bone p-5 sm:p-7">
          <h3 className="font-heading text-lg uppercase tracking-[0.12em]">Size chart</h3>
          <div className="mt-4">
            <SizeChart />
          </div>
        </div>
      </div>
    </section>
  );
}
