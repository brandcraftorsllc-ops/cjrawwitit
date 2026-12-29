import { createContext, useCallback, useContext, useState } from 'react';
import QuickView from '../components/QuickView.jsx';

const QuickViewContext = createContext(null);

export function QuickViewProvider({ children }) {
  const [product, setProduct] = useState(null);
  const [open, setOpen] = useState(false);

  const openQuickView = useCallback((next) => {
    setProduct(next);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <QuickViewContext.Provider value={openQuickView}>
      {children}
      <QuickView product={product} open={open} onClose={close} />
    </QuickViewContext.Provider>
  );
}

/** Returns openQuickView(product). */
export const useQuickView = () => useContext(QuickViewContext);
