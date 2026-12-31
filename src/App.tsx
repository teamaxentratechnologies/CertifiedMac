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
import { NOT_FOUND_TITLE, resolveRoute } from './utils/routes';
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
  const { path, isMalformed } = useRouter();
  const { toastMessage, dismissToast } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);

  const route = isMalformed
    ? { kind: 'not-found' as const, path, title: NOT_FOUND_TITLE, darkTop: true as const }
    : resolveRoute(path);

  useSmoothScroll(path);

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  let content: React.ReactNode;
  switch (route.kind) {
    case 'home':
      content = <HomePage />;
      break;
    case 'store':
      content = <StorePage />;
      break;
    case 'category':
      content = <CategoryPage categoryKey={route.categoryKey} />;
      break;
    case 'product':
      content = <ProductDetailPage slug={route.slug} />;
      break;
    case 'compare':
      content = <ComparePage />;
      break;
    case 'checkout':
      content = <CheckoutPage />;
      break;
    case 'support':
      content = <SupportPage />;
      break;
    case 'about':
      content = <AboutPage />;
      break;
    case 'contact':
      content = <ContactPage />;
      break;
    case 'policy':
      content = <PolicyPage policyKey={route.policyKey} />;
      break;
    case 'not-found':
      content = <NotFoundPage />;
      break;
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
