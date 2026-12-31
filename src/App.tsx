import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { RouterProvider, useRouter } from './hooks/useRouter';
import { CartProvider, useCart } from './hooks/useCart';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/navigation/Navbar';
import { SearchOverlay } from './components/navigation/SearchOverlay';
import { CartDrawer } from './components/cart/CartDrawer';
import { Footer } from './components/footer/Footer';
import { ScrollProgressBar } from './components/ui/MotionPrimitives';
import { RouteErrorBoundary } from './components/ui/RouteErrorBoundary';
import { HomePage } from './pages/HomePage';

// Route-level code splitting for secondary pages
const StorePage = lazy(() => import('./pages/StorePage').then((m) => ({ default: m.StorePage })));
const CategoryPage = lazy(() => import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage })));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })));
const ComparePage = lazy(() => import('./pages/ComparePage').then((m) => ({ default: m.ComparePage })));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage })));
const SupportPage = lazy(() => import('./pages/SupportPage').then((m) => ({ default: m.SupportPage })));
const AboutPage = lazy(() => import('./pages/EditorialPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/EditorialPages').then((m) => ({ default: m.ContactPage })));
const PolicyPage = lazy(() => import('./pages/EditorialPages').then((m) => ({ default: m.PolicyPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const PAGE_TITLES: Record<string, string> = {
  '/': 'CERTIFIED MAC — Experience Mac. Experience More.',
  '/store': 'Store — CERTIFIED MAC',
  '/mac': 'Mac Lineup — CERTIFIED MAC',
  '/macbook-air': 'MacBook Air — CERTIFIED MAC',
  '/macbook-pro': 'MacBook Pro — CERTIFIED MAC',
  '/imac': 'iMac — CERTIFIED MAC',
  '/mac-mini': 'Mac mini — CERTIFIED MAC',
  '/mac-studio': 'Mac Studio — CERTIFIED MAC',
  '/mac-pro': 'Mac Pro — CERTIFIED MAC',
  '/accessories': 'Accessories — CERTIFIED MAC',
  '/offers': 'Selected Offers — CERTIFIED MAC',
  '/compare': 'Compare Mac — CERTIFIED MAC',
  '/checkout': 'Shopping Bag & Checkout — CERTIFIED MAC',
  '/support': 'Support & FAQ — CERTIFIED MAC',
  '/about': 'About — CERTIFIED MAC',
  '/contact': 'Contact — CERTIFIED MAC',
};

const CATEGORY_ROUTES = new Set([
  '/mac',
  '/macbook-air',
  '/macbook-pro',
  '/imac',
  '/mac-mini',
  '/mac-studio',
  '/mac-pro',
  '/accessories',
  '/offers',
]);

function RouteFallback() {
  return (
    <div
      className="min-h-[75vh] bg-[#070709] flex items-center justify-center pt-16"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-7 h-7 rounded-full border-2 border-white/15 border-t-[#0071E3] animate-spin" />
        <span className="text-[12px] tracking-[0.12em] uppercase text-white/45">Loading</span>
      </div>
    </div>
  );
}

function AppShell() {
  const { path } = useRouter();
  const { toastMessage, dismissToast } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);

  useSmoothScroll(path);

  useEffect(() => {
    if (PAGE_TITLES[path]) {
      document.title = PAGE_TITLES[path];
    } else if (path.startsWith('/products/')) {
      document.title = 'Configure Mac — CERTIFIED MAC';
    } else if (path.startsWith('/policies/')) {
      document.title = 'Policy — CERTIFIED MAC';
    } else {
      document.title = 'Page Not Found — CERTIFIED MAC';
    }
  }, [path]);

  let content: React.ReactNode;
  if (path === '/') {
    content = <HomePage />;
  } else if (path === '/store') {
    content = <StorePage />;
  } else if (CATEGORY_ROUTES.has(path)) {
    content = <CategoryPage categoryKey={path.slice(1)} />;
  } else if (path.startsWith('/products/')) {
    const slug = path.replace('/products/', '').split('/')[0];
    content = slug ? <ProductDetailPage slug={slug} /> : <NotFoundPage />;
  } else if (path === '/compare') {
    content = <ComparePage />;
  } else if (path === '/checkout') {
    content = <CheckoutPage />;
  } else if (path === '/support') {
    content = <SupportPage />;
  } else if (path === '/about') {
    content = <AboutPage />;
  } else if (path === '/contact') {
    content = <ContactPage />;
  } else if (path.startsWith('/policies/')) {
    const key = path.replace('/policies/', '').split('/')[0];
    content = key ? <PolicyPage policyKey={key} /> : <NotFoundPage />;
  } else {
    content = <NotFoundPage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">
        <RouteErrorBoundary resetKey={path}>
          <Suspense fallback={<RouteFallback />}>{content}</Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer />

      {/* Subtle Add-to-Bag Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={dismissToast}
            role="status"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[90] px-5 py-3 rounded-full bg-[#1D1D1F] text-white text-[13px] font-medium shadow-xl border border-white/10 inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Check className="w-4 h-4 text-[#2997FF]" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </RouterProvider>
  );
}
