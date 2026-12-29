import { Outlet, ScrollRestoration, useLocation } from 'react-router';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CartDrawer from '../components/CartDrawer.jsx';
import Footer from '../components/Footer.jsx';
import Header from '../components/Header.jsx';
import MobileShopBar from '../components/MobileShopBar.jsx';
import { CartProvider } from '../hooks/useCart.jsx';
import { usePendingJump } from '../hooks/useJumpTo.js';
import { QuickViewProvider } from '../hooks/useQuickView.jsx';
import { useSeo } from '../hooks/useSeo.js';

// Checkout pages drop the marquee, footer and mobile bar.
const FOCUSED_PATHS = ['/checkout', '/order-confirmed'];
// These pages already list the products, so the "Shop the drop" bar is not needed.
const PRODUCT_PATHS = ['/shop', '/drops'];

export default function SiteLayout() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '');
  const focused = FOCUSED_PATHS.includes(path);
  const showShopBar = !focused && !PRODUCT_PATHS.includes(path);
  useSeo();
  usePendingJump();

  return (
    <CartProvider>
      <QuickViewProvider>
        <div className="flex min-h-screen flex-col bg-raw text-bone">
          {!focused && <AnnouncementBar />}
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
          {!focused && <Footer />}
          {showShopBar && <MobileShopBar />}
          <CartDrawer />
        </div>
      </QuickViewProvider>
      <ScrollRestoration />
    </CartProvider>
  );
}
