import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Img from './Img.jsx';
import Modal from './Modal.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import { useCart } from '../hooks/useCart.jsx';
import { cx, formatPrice } from '../utils/format.js';

function QuickViewBody({ product, onClose }) {
  const { addItem, openCart } = useCart();
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleAdd = () => {
    if (added) return;
    if (!size) {
      setError('Pick a size first.');
      return;
    }
    addItem(product, size, qty);
    setError('');
    setAdded(true);
    timer.current = window.setTimeout(() => {
      onClose();
      openCart();
    }, 850);
  };

  return (
    <div className="grid sm:grid-cols-2">
      <div className="relative self-start bg-concrete">
        <div className="relative aspect-square w-full overflow-hidden">
          <Img name={product.images[imageIndex]} alt={product.alt} className="absolute inset-0 h-full w-full" sizes="(min-width: 640px) 382px, 100vw" />
        </div>
        <div className="absolute bottom-3 left-3 flex gap-2">
          {product.images.map((image, index) => (
            <button
              key={image}
              type="button"
              data-autofocus={index === 0 || undefined}
              onClick={() => setImageIndex(index)}
              aria-label={`View image ${index + 1}`}
              className={cx(
                'h-14 w-14 overflow-hidden rounded-lg border-2 transition-colors',
                imageIndex === index ? 'border-raw' : 'border-bone/60',
              )}
            >
              <Img name={image} alt="" className="h-full w-full" sizes="56px" />
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col p-5 sm:p-7">
        <h2 className="font-heading text-2xl leading-[0.95] tracking-wide sm:text-3xl">{product.name}</h2>
        <p className="mt-2 font-mono text-lg">{formatPrice(product.price)}</p>
        <p className="mt-4 font-body text-sm leading-relaxed text-raw/75">{product.description}</p>

        <div className="mt-5">
          <div className="flex items-baseline justify-between">
            <span className="font-heading text-xs uppercase tracking-[0.18em]">Size</span>
            <Link
              to="/fit-guide"
              onClick={onClose}
              className="font-mono text-[11px] uppercase tracking-widest text-raw/60 underline underline-offset-4 hover:text-bruise"
            >
              Fit guide
            </Link>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setSize(option);
                  setError('');
                }}
                aria-pressed={size === option}
                className={cx(
                  'flex h-12 min-w-12 items-center justify-center border-2 px-3 font-mono text-xs uppercase transition-colors',
                  size === option ? 'border-raw bg-raw text-bone' : 'border-raw/30 text-raw/80 hover:border-raw',
                )}
              >
                {option}
              </button>
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-2 font-mono text-[11px] uppercase tracking-widest text-hazard">
              {error}
            </p>
          )}
        </div>

        <div className="mt-5 flex items-stretch gap-3">
          <QuantityStepper
            value={qty}
            onChange={(next) => setQty(Math.min(9, Math.max(1, next)))}
            className="border-raw"
            buttonClassName="h-12 w-12 hover:bg-raw/10"
            iconClassName="h-4 w-4"
            valueClassName="w-8 text-sm"
          />
          <button
            type="button"
            onClick={handleAdd}
            className={cx(
              'flex h-12 flex-1 items-center justify-center border-2 border-raw font-heading text-sm uppercase tracking-[0.12em] transition-colors',
              added ? 'bg-bruise text-bone' : 'bg-hazard text-raw hover:bg-raw hover:text-bone',
            )}
          >
            {added ? 'Added ✓' : 'Add to cart'}
          </button>
        </div>

        <dl className="mt-6 space-y-2 border-t-2 border-raw/15 pt-4 font-body text-xs text-raw/70">
          <div className="flex gap-2">
            <dt className="font-heading uppercase tracking-[0.14em] text-raw/50">Fabric</dt>
            <dd>{product.fabric}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-heading uppercase tracking-[0.14em] text-raw/50">Fit</dt>
            <dd>{product.fit}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

export default function QuickView({ product, open, onClose }) {
  if (!product) return null;
  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="dialog"
      className="modal-quickview border-2 border-raw bg-bone text-raw"
      title={product.name}
      titleClassName="sr-only"
    >
      <QuickViewBody product={product} onClose={onClose} />
    </Modal>
  );
}
