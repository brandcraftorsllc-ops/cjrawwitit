import { useNavigate } from 'react-router';
import Img from './Img.jsx';
import Modal from './Modal.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import { Trash } from './icons.jsx';
import { FREE_SHIPPING_OVER } from '../data/site.js';
import { useCart } from '../hooks/useCart.jsx';
import { useJumpTo } from '../hooks/useJumpTo.js';
import { formatPrice } from '../utils/format.js';

function CartLine({ item }) {
  const { setQty, removeItem } = useCart();
  return (
    <div className="flex gap-3 px-5 py-4">
      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-concrete">
        <Img name={item.image} alt={item.name} className="h-full w-full" sizes="64px" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <p className="font-heading text-xs uppercase leading-tight tracking-wide">{item.name}</p>
          <button
            type="button"
            onClick={() => removeItem(item.key)}
            aria-label={`Remove ${item.name}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center text-bone/45 transition-colors hover:text-hazard"
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-bone/50">Size {item.size}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <QuantityStepper
            value={item.qty}
            onChange={(qty) => setQty(item.key, qty)}
            className="border-white/20"
            buttonClassName="h-9 w-9 hover:bg-white/10"
            iconClassName="h-3.5 w-3.5"
            valueClassName="w-7 text-xs"
          />
          <p className="font-mono text-sm">{formatPrice(item.price * item.qty)}</p>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { items, count, subtotal, isOpen, closeCart } = useCart();
  const navigate = useNavigate();
  const jumpTo = useJumpTo();
  const remaining = Math.max(0, FREE_SHIPPING_OVER - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_OVER) * 100);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };
  const handleShop = () => {
    closeCart();
    // Let the drawer release the scroll lock before the page moves.
    window.setTimeout(() => jumpTo('shop'), 320);
  };

  return (
    <Modal
      open={isOpen}
      onClose={closeCart}
      variant="right"
      className="flex w-full flex-col border-l-2 border-hazard bg-raw text-bone sm:max-w-md"
      title={<span className="font-heading text-xl uppercase tracking-[0.1em]">Your bag</span>}
      titleAside={
        <span className="font-mono text-xs uppercase tracking-widest text-bone/50">
          {count} item{count === 1 ? '' : 's'}
        </span>
      }
      titleClassName="flex items-center justify-between border-b-2 border-white/10 px-5 py-5 text-left text-lg font-semibold"
    >
      <div className="border-b-2 border-white/10 px-5 py-4">
        {remaining > 0 ? (
          <p className="font-mono text-[11px] uppercase tracking-widest text-bone/70">
            {formatPrice(remaining)} away from free shipping
          </p>
        ) : (
          <p className="font-mono text-[11px] uppercase tracking-widest text-tape">Free shipping unlocked ✦</p>
        )}
        <div className="mt-2 h-2.5 w-full overflow-hidden bg-white/15">
          <div className="rw-stripes h-full transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="font-heading text-2xl uppercase tracking-wide text-bone/80">Your bag is empty</p>
          <p className="font-body text-sm text-bone/50">The drop won&apos;t wait around. Grab something raw.</p>
          <button type="button" onClick={handleShop} className="btn-hard mt-2">
            Shop the drop
          </button>
        </div>
      ) : (
        <>
          <div className="flex-1 divide-y divide-white/10 overflow-y-auto">
            {items.map((item) => (
              <CartLine key={item.key} item={item} />
            ))}
          </div>
          <div className="border-t-2 border-white/10 px-5 py-5">
            <div className="flex items-baseline justify-between">
              <span className="font-heading text-sm uppercase tracking-[0.18em]">Subtotal</span>
              <span className="font-mono text-lg">{formatPrice(subtotal)}</span>
            </div>
            <p className="mt-1 font-body text-[11px] leading-relaxed text-bone/40">
              Shipping and taxes calculated at checkout. Demo store — no payment is taken.
            </p>
            <button type="button" onClick={handleCheckout} className="btn-hard mt-4 w-full">
              Checkout
            </button>
            <button
              type="button"
              onClick={handleShop}
              className="mt-3 w-full font-mono text-[11px] uppercase tracking-widest text-bone/50 underline underline-offset-4 hover:text-bone"
            >
              Keep shopping
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}
