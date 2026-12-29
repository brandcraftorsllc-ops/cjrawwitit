import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { Plus } from '../components/icons.jsx';
import { FEATURED_PRODUCT } from '../data/products.js';
import { useCart } from '../hooks/useCart.jsx';
import { useJumpTo } from '../hooks/useJumpTo.js';
import { useQuickView } from '../hooks/useQuickView.jsx';
import { cx, formatPrice } from '../utils/format.js';

const HEADLINE = ['Raw', 'With', 'It.'];

function FeaturedCard() {
  const { addItem, openCart } = useCart();
  const openQuickView = useQuickView();
  const product = FEATURED_PRODUCT;
  return (
    <div className="absolute bottom-24 right-4 z-20 hidden w-60 lg:block xl:w-64">
      <div className="overflow-hidden rounded-[24px] border-2 border-bone/20 bg-raw/85 backdrop-blur-sm">
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="block w-full text-left"
          aria-label={`Quick view ${product.name}`}
        >
          <div className="relative aspect-[5/4] w-full overflow-hidden">
            <Img name={product.images[0]} alt={product.alt} className="h-full w-full" sizes="256px" />
          </div>
        </button>
        <div className="flex items-center justify-between gap-2 px-3 py-3">
          <div className="min-w-0">
            <p className="truncate font-heading text-[11px] uppercase tracking-[0.08em] text-bone">{product.name}</p>
            <p className="mt-0.5 font-mono text-xs text-bone/60">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              addItem(product);
              openCart();
            }}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-bone/40 text-bone transition-colors hover:border-hazard hover:bg-hazard hover:text-raw"
          >
            <Plus className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const jumpTo = useJumpTo();
  return (
    <section id="drops" className="grain relative min-h-[100svh] w-full overflow-hidden bg-raw">
      <Img
        name="hero-graffiti-wall"
        alt="Model in an oversized black hoodie under a hard flash against a graffiti-tagged wall in Austin at night"
        className="absolute inset-0 h-full w-full"
        sizes="max(100vw, 178vh)"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-raw via-raw/75 to-raw/20" />
      <div className="absolute inset-0 bg-raw/25" />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 lg:pb-24">
        <div className="max-w-3xl">
          <TapeLabel rotate={-3}>Drop 001 · Night Shift</TapeLabel>
          <h1 className="mt-5 headline text-[clamp(3.6rem,13vw,9.5rem)] text-bone">
            {HEADLINE.map((word, index) => (
              <span
                key={word}
                className={cx('hero-word block', index === 2 && 'text-hazard')}
                style={{ '--word-delay': `${0.08 + index * 0.11}s` }}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="marker mt-3 inline-block -rotate-2 text-lg text-tape sm:text-2xl">Austin made</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={() => jumpTo('shop')} className="btn-hard">
              Shop the drop
            </button>
            <Link to="/lookbook" className="btn-line">
              View lookbook
            </Link>
          </div>
        </div>
      </div>
      <FeaturedCard />
    </section>
  );
}
