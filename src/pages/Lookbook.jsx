import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import LookbookTile from '../components/LookbookTile.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { LOOKBOOK_SHOTS } from '../data/content.js';
import { PRODUCTS } from '../data/products.js';

export default function Lookbook() {
  return (
    <div className="bg-raw">
      <section className="grain relative overflow-hidden">
        <div className="absolute inset-0">
          <Img
            name="lookbook-parking-lot"
            alt="Three friends in streetwear sitting on a car hood at dusk"
            className="h-full w-full"
            sizes="max(100vw, 960px)"
            priority
          />
          <div className="absolute inset-0 bg-raw/75" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28">
          <TapeLabel rotate={-3}>Drop 001</TapeLabel>
          <h1 className="mt-5 headline text-[clamp(3rem,12vw,9rem)] text-bone">Lookbook</h1>
          <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-bone/70 sm:text-base">
            East Austin, after dark. One flash, no styling team, no retouching. Everything you see is in the drop right
            now.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3">
          {LOOKBOOK_SHOTS.map((shot) => (
            <LookbookTile key={shot.caption} shot={shot} />
          ))}
        </div>
      </section>

      <section className="bg-concrete py-14 text-raw sm:py-20">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <TapeLabel rotate={-2} variant="dark">
                Shop the look
              </TapeLabel>
              <h2 className="mt-4 headline text-[clamp(2rem,6vw,4.5rem)]">Wear the shots</h2>
            </div>
            <Link
              to="/"
              className="font-heading text-sm uppercase tracking-[0.14em] underline underline-offset-8 hover:text-bruise"
            >
              Back to the drop
            </Link>
          </div>
          <ProductGrid products={PRODUCTS.slice(0, 4)} />
        </div>
      </section>
    </div>
  );
}
