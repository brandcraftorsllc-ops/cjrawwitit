import { useState } from 'react';
import Img from './Img.jsx';
import Modal from './Modal.jsx';
import { Search } from './icons.jsx';
import { PRODUCTS } from '../data/products.js';
import { useQuickView } from '../hooks/useQuickView.jsx';
import { formatPrice } from '../utils/format.js';

function SearchBody({ onClose }) {
  const openQuickView = useQuickView();
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const results = PRODUCTS.filter(
    (product) => product.name.toLowerCase().includes(term) || product.category.includes(term),
  );

  return (
    <>
      <div className="flex items-center gap-3 border-b-2 border-bone/15 px-5 py-4">
        <Search className="h-5 w-5 shrink-0 text-bone/50" />
        <input
          data-autofocus
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="TEE, HOODIE, SET..."
          aria-label="Search products"
          className="w-full bg-transparent font-mono text-sm uppercase tracking-widest text-bone outline-none placeholder:text-bone/35"
        />
      </div>
      <div className="max-h-[52vh] overflow-y-auto">
        {results.length === 0 ? (
          <p className="px-5 py-8 font-mono text-xs uppercase tracking-widest text-bone/50">
            Nothing matches that. Try &quot;tee&quot;.
          </p>
        ) : (
          results.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => {
                onClose();
                openQuickView(product);
              }}
              className="flex w-full items-center gap-4 border-b border-bone/10 px-5 py-3 text-left transition-colors hover:bg-white/5"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-concrete">
                <Img name={product.images[0]} alt={product.alt} className="h-full w-full" sizes="56px" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-heading text-sm uppercase tracking-wide">{product.name}</span>
                <span className="mt-1 block font-mono text-xs text-bone/60">{formatPrice(product.price)}</span>
              </span>
            </button>
          ))
        )}
      </div>
    </>
  );
}

export default function SearchDialog({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      variant="dialog"
      className="max-w-xl border-2 border-bone/20 bg-raw text-bone"
      title="Search the drop"
      titleClassName="border-b-2 border-bone/15 px-5 py-4 font-heading text-lg font-semibold uppercase tracking-[0.1em]"
    >
      <SearchBody onClose={onClose} />
    </Modal>
  );
}
