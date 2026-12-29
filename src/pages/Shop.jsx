import { Link } from 'react-router';
import ProductGrid from '../components/ProductGrid.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { CATEGORIES, PRODUCTS } from '../data/products.js';
import { useHydratedSearchParam } from '../hooks/useHydratedSearchParam.js';
import { cx } from '../utils/format.js';

const FILTERS = [{ key: null, label: 'ALL' }, ...CATEGORIES];

/** Every product. `?cat=hoodies` filters the grid. */
export default function Shop() {
  const cat = useHydratedSearchParam('cat');
  const active = CATEGORIES.some((category) => category.key === cat) ? cat : null;
  const products = active ? PRODUCTS.filter((product) => product.category === active) : PRODUCTS;

  return (
    <div className="bg-concrete text-raw">
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <TapeLabel rotate={-2} variant="dark">
          Pick your lane
        </TapeLabel>
        <h1 className="mt-5 headline text-[clamp(2.6rem,9vw,7rem)]">Shop</h1>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <nav aria-label="Product categories" className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <Link
                key={filter.label}
                to={filter.key ? `/shop?cat=${filter.key}` : '/shop'}
                preventScrollReset
                aria-current={active === filter.key ? 'true' : undefined}
                className={cx(
                  'inline-flex h-11 items-center border-2 px-3 font-mono text-[11px] uppercase tracking-widest transition-colors',
                  active === filter.key ? 'border-raw bg-raw text-bone' : 'border-raw/25 text-raw/70 hover:border-raw',
                )}
              >
                {filter.label}
              </Link>
            ))}
          </nav>
          <p role="status" className="font-mono text-[11px] uppercase tracking-[0.2em] text-raw/55">
            {products.length} piece{products.length === 1 ? '' : 's'}
          </p>
        </div>
        <h2 className="sr-only">Products</h2>
        <ProductGrid products={products} />
        <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-raw/45">
          Placeholder product names and photos — final lineup drops with the client&apos;s real pieces.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link to="/fit-guide" className="btn-hard">
            Fit guide
          </Link>
          <Link to="/help" className="btn-outline">
            Shipping &amp; returns
          </Link>
        </div>
      </section>
    </div>
  );
}
