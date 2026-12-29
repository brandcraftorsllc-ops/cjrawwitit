import { useCallback, useState } from 'react';
import { Link } from 'react-router';
import AccountDialog from './AccountDialog.jsx';
import MobileMenu from './MobileMenu.jsx';
import SearchDialog from './SearchDialog.jsx';
import { Menu, Search, ShoppingBag, User } from './icons.jsx';
import { NAV } from '../data/site.js';
import { useCart } from '../hooks/useCart.jsx';
import { useJumpTo } from '../hooks/useJumpTo.js';

const navClass =
  'font-heading text-sm uppercase tracking-[0.14em] text-bone/85 transition-colors hover:text-hazard';

export default function Header() {
  const { count, openCart } = useCart();
  const jumpTo = useJumpTo();
  const [panel, setPanel] = useState(null); // 'menu' | 'search' | 'account'
  const close = useCallback(() => setPanel(null), []);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-white/10 bg-raw/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPanel('menu')}
            aria-label="Open menu"
            className="flex h-12 w-12 items-center justify-center text-bone lg:hidden"
          >
            <Menu className="h-6 w-6" strokeWidth={2.5} />
          </button>
          <Link to="/" className="relative inline-flex items-center" aria-label="RAWWITIT home">
            <span className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 -rotate-2 bg-tape" />
            <span className="relative px-1.5 font-heading text-xl tracking-[0.04em] text-raw sm:text-2xl">RAWWITIT</span>
          </Link>
        </div>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((item) =>
            item.to ? (
              <Link key={item.label} to={item.to} className={navClass}>
                {item.label}
              </Link>
            ) : (
              <button key={item.label} type="button" onClick={() => jumpTo(item.jump)} className={navClass}>
                {item.label}
              </button>
            ),
          )}
        </nav>

        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setPanel('search')}
            aria-label="Search products"
            className="flex h-12 w-12 items-center justify-center text-bone transition-colors hover:text-hazard"
          >
            <Search className="h-5 w-5" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => setPanel('account')}
            aria-label="Your account"
            className="hidden h-12 w-12 items-center justify-center text-bone transition-colors hover:text-hazard sm:flex"
          >
            <User className="h-5 w-5" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart, ${count} item${count === 1 ? '' : 's'}`}
            className="relative flex h-12 w-12 items-center justify-center text-bone transition-colors hover:text-hazard"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={2.5} />
            {count > 0 && (
              <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-hazard px-1 font-mono text-[11px] font-bold text-raw">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      <SearchDialog open={panel === 'search'} onClose={close} />
      <AccountDialog open={panel === 'account'} onClose={close} />
      <MobileMenu open={panel === 'menu'} onClose={close} />
    </header>
  );
}
