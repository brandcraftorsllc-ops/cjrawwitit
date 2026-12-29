import { useEffect } from 'react';
import { Link } from 'react-router';
import ProductCard from '../components/ProductCard.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { X } from '../components/icons.jsx';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import { useHydratedSearchParam } from '../hooks/useHydratedSearchParam.js';

/** Product grid. `?cat=hoodies` filters it and scrolls it into view. */
export default function LatestDrop() {
  const cat = useHydratedSearchParam('cat');
  const category = CATEGORIES.find((entry) => entry.key === cat);
  const products = cat ? PRODUCTS.filter((product) => product.category === cat) : PRODUCTS;

  useEffect(() => {
    if (!cat) return undefined;
    const timer = window.setTimeout(
      () => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      80,
    );
    return () => window.clearTimeout(timer);
  }, [cat]);

  return (
    <section id="shop" className="relative bg-concrete py-16 text-raw sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <TapeLabel rotate={-2} variant="dark">
              Limited
            </TapeLabel>
            <h2 className="mt-4 headline text-[clamp(2.4rem,7vw,5.5rem)]">The latest drop</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {category && (
              <Link
                to="/"
                className="inline-flex h-11 items-center gap-2 border-2 border-raw bg-raw px-3 font-mono text-[11px] uppercase tracking-widest text-bone"
              >
                Showing: {category.label}
                <X className="h-3.5 w-3.5" strokeWidth={3} />
              </Link>
            )}
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-raw/55">
              {products.length} piece{products.length === 1 ? '' : 's'} · sizes S–2XL
            </p>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} wide={index === 0 && !cat} />
          ))}
        </div>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-raw/45">
          Placeholder product names and photos — final lineup drops with the client&apos;s real pieces.
        </p>
      </div>
    </section>
  );
}
