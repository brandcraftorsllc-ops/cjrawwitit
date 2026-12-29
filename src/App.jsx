import SiteLayout from './layouts/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Drops from './pages/Drops.jsx';
import Lookbook from './pages/Lookbook.jsx';
import FitGuide from './pages/FitGuide.jsx';
import About from './pages/About.jsx';
import Help from './pages/Help.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderConfirmed from './pages/OrderConfirmed.jsx';
import NotFound from './pages/NotFound.jsx';

export const routes = [
  {
    element: <SiteLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/shop', element: <Shop /> },
      { path: '/drops', element: <Drops /> },
      { path: '/lookbook', element: <Lookbook /> },
      { path: '/fit-guide', element: <FitGuide /> },
      { path: '/about', element: <About /> },
      { path: '/help', element: <Help /> },
      { path: '/checkout', element: <Checkout /> },
      { path: '/order-confirmed', element: <OrderConfirmed /> },
      { path: '*', element: <NotFound /> },
    ],
  },
];
