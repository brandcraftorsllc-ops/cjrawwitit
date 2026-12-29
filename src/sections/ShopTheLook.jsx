import { useState } from 'react';
import { Link } from 'react-router';
import Img from '../components/Img.jsx';
import TapeLabel from '../components/TapeLabel.jsx';
import { Plus, X } from '../components/icons.jsx';
import { LOOK_HOTSPOTS } from '../data/content.js';
import { findProduct } from '../data/products.js';
import { useCart } from '../hooks/useCart.jsx';
import { useQuickView } from '../hooks/useQuickView.jsx';
import { formatPrice } from '../utils/format.js';

export default function ShopTheLook() {
  const [activeId, setActiveId] = useState(null);
  const { addItem, openCart } = useCart();
  const openQuickView = useQuickView();
  const product = activeId && findProduct(activeId);

  return (
    <section className="grain relative overflow-hidden bg-raw">
      <div className="absolute inset-0">
        <Img
          name="lookbook-parking-lot"
          alt="Three friends in streetwear sitting on a car hood in a parking lot at dusk"
          className="h-full w-full"
          sizes="max(100vw, 160vh)"
        />
        <div className="absolute inset-0 bg-raw/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-raw via-transparent to-raw/60" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[86svh] max-w-[1400px] flex-col justify-between px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex items-start justify-between gap-4">
          <TapeLabel rotate={-3}>Shop the look</TapeLabel>
          <p className="marker -rotate-2 text-base text-tape sm:text-xl">tap the +</p>
        </div>
        <h2 className="headline text-outline select-none text-center text-[clamp(3rem,15vw,12rem)] text-transparent">
          Lookbook
        </h2>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-sm font-body text-sm leading-relaxed text-bone/70">
            Shot in East Austin at 2am, one flash, no styling team. Every piece in the photo is in the drop.
          </p>
          <Link to="/lookbook" className="btn-line">
            See the full lookbook
          </Link>
        </div>
      </div>

      {LOOK_HOTSPOTS.map((spot) => (
        <button
          key={spot.id}
          type="button"
          onClick={() => setActiveId((current) => (current === spot.productId ? null : spot.productId))}
          style={{ top: spot.top, left: spot.left }}
          aria-label={`Show ${findProduct(spot.productId).name}`}
          className="rw-pulse absolute z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-bone bg-hazard text-raw transition-transform hover:scale-110"
        >
          <Plus className="h-6 w-6" strokeWidth={3} />
        </button>
      ))}

      {product && (
        <div className="absolute inset-x-4 bottom-4 z-30 sm:inset-x-auto sm:left-6 sm:w-80">
          <div className="flex items-center gap-3 rounded-[18px] border-2 border-bone bg-raw/95 p-3 backdrop-blur">
            <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-concrete">
              <Img name={product.images[0]} alt={product.alt} className="h-full w-full" sizes="64px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-[11px] uppercase leading-tight tracking-wide text-bone">{product.name}</p>
              <p className="mt-1 font-mono text-xs text-bone/60">{formatPrice(product.price)}</p>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    addItem(product);
                    setActiveId(null);
                    openCart();
                  }}
                  className="h-9 border-2 border-raw bg-hazard px-2 font-heading text-[10px] uppercase tracking-[0.1em] text-raw"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(null);
                    openQuickView(product);
                  }}
                  className="h-9 border-2 border-bone/30 px-2 font-heading text-[10px] uppercase tracking-[0.1em] text-bone"
                >
                  View
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label="Close product"
              className="flex h-9 w-9 shrink-0 items-center justify-center text-bone/50 hover:text-bone"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
