import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import ProductCard from '../components/ProductCard.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import images from '../data/images.json';
import { LOOKBOOK_SHOTS } from '../data/content.js';
import { PRODUCTS } from '../data/products.js';

// Landscape photos are cropped to 4:5, so they need a file about twice as wide as the tile.
const tileSizes = (name) =>
  images[name].width > images[name].height
    ? '(min-width: 1024px) 74vw, 111vw'
    : '(min-width: 1024px) 33vw, 50vw';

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
            <figure
              key={shot.caption}
              className="group relative overflow-hidden rounded-[24px] border-2 border-bone/10"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Img
                  name={shot.image}
                  alt={shot.caption}
                  sizes={tileSizes(shot.image)}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-raw to-transparent px-3 pb-3 pt-8 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/80">
                {shot.caption}
              </figcaption>
            </figure>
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
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PRODUCTS.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
