import { useEffect, useRef, useState } from 'react';
import Img from './Img.jsx';
import TapeLabel from './TapeLabel.jsx';
import { Plus } from './icons.jsx';
import { defaultSize } from '../data/products.js';
import { useCart } from '../hooks/useCart.jsx';
import { useQuickView } from '../hooks/useQuickView.jsx';
import { cx, formatPrice } from '../utils/format.js';

export default function ProductCard({ product, wide = false }) {
  const { addItem, openCart } = useCart();
  const openQuickView = useQuickView();
  const [size, setSize] = useState(() => defaultSize(product));
  const [added, setAdded] = useState(false);
  const timer = useRef(null);
  const sizes = wide ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw';

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    addItem(product, size, 1);
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setAdded(false);
      openCart();
    }, 700);
  };

  return (
    <article
      className={cx(
        'group relative flex flex-col overflow-hidden rounded-[24px] border-2 border-raw bg-bone',
        wide && 'col-span-2 sm:col-span-2',
      )}
    >
      <div
        className={cx(
          'relative w-full overflow-hidden bg-concrete',
          wide ? 'aspect-[16/12] sm:aspect-[16/9]' : 'aspect-[4/5]',
        )}
      >
        <Img
          name={product.images[0]}
          alt={product.alt}
          sizes={sizes}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <Img
          name={product.images[1]}
          alt=""
          sizes={sizes}
          className="hover-photo absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 z-20">
            <TapeLabel rotate={-3} variant={product.badge === 'NEW' ? undefined : 'orange'}>
              {product.badge}
            </TapeLabel>
          </span>
        )}
        <button
          type="button"
          onClick={() => openQuickView(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute inset-0 z-10 h-full w-full"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 z-20 hidden rounded-full bg-raw/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-bone opacity-0 transition-opacity group-hover:opacity-100 sm:block">
          Quick view
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h3 className="font-heading text-[13px] leading-tight tracking-[0.03em] sm:text-base">{product.name}</h3>
        <p className="mt-1 font-mono text-sm text-raw/70">{formatPrice(product.price)}</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSize(option)}
              aria-pressed={size === option}
              aria-label={`Size ${option}`}
              className={cx(
                'h-8 min-w-8 border-2 px-1.5 font-mono text-[11px] uppercase transition-colors',
                size === option ? 'border-raw bg-raw text-bone' : 'border-raw/25 text-raw/70 hover:border-raw',
              )}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={cx(
            'mt-3 flex h-12 w-full items-center justify-center gap-1.5 border-2 border-raw font-heading text-xs uppercase tracking-[0.14em] transition-colors',
            added ? 'bg-bruise text-bone' : 'bg-hazard text-raw hover:bg-raw hover:text-bone',
          )}
        >
          {added ? (
            'Added ✓'
          ) : (
            <>
              <Plus className="h-4 w-4" strokeWidth={3} /> Add
            </>
          )}
        </button>
      </div>
    </article>
  );
}
