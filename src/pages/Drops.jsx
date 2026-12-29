import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import LookbookTile from '../components/LookbookTile.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { LOOKBOOK_SHOTS } from '../data/content.js';
import { PRODUCTS } from '../data/products.js';
import DropAlerts from '../sections/DropAlerts.jsx';

export default function Drops() {
  return (
    <div className="bg-raw">
      <section className="grain relative overflow-hidden">
        <div className="absolute inset-0">
          <Img
            name="hero-graffiti-wall"
            alt="Model in an oversized black hoodie against a graffiti-tagged wall in Austin at night"
            className="h-full w-full"
            sizes="max(100vw, 1150px)"
            priority
          />
          <div className="absolute inset-0 bg-raw/70" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
          <TapeLabel rotate={-3}>Drop 001 · Live now</TapeLabel>
          <h1 className="mt-5 headline text-[clamp(3rem,12vw,9rem)] text-bone">Night Shift</h1>
          <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-bone/70 sm:text-base">
            We print in small runs, we keep the pieces heavy, and we don&apos;t restock just because something sold out.
            When a drop is gone, it&apos;s gone.
          </p>
        </div>
      </section>

      <section className="bg-concrete py-16 text-raw sm:py-24">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <TapeLabel rotate={-2} variant="dark">
            Limited
          </TapeLabel>
          <h2 className="mt-4 headline text-[clamp(2.4rem,7vw,5.5rem)]">In this drop</h2>
          <ProductGrid products={PRODUCTS} featureFirst />
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-raw/45">
            Placeholder product names and photos — final lineup drops with the client&apos;s real pieces.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <TapeLabel rotate={2} variant="orange">
              Lookbook
            </TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2rem,6vw,4.5rem)] text-bone">Shot after dark</h2>
          </div>
          <Link to="/lookbook" className="btn-line">
            See the full lookbook
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {LOOKBOOK_SHOTS.slice(1, 5).map((shot) => (
            <LookbookTile key={shot.caption} shot={shot} />
          ))}
        </div>
      </section>

      <DropAlerts />
    </div>
  );
}
