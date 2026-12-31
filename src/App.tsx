import { useEffect, useState } from 'react';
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
import { HomePage } from './pages/HomePage';
import { StorePage } from './pages/StorePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ComparePage } from './pages/ComparePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { SupportPage } from './pages/SupportPage';
import { AboutPage, ContactPage, PolicyPage } from './pages/EditorialPages';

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

function AppShell() {
  const { path } = useRouter();
  const { toastMessage, dismissToast } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);

  useSmoothScroll(path);

  useEffect(() => {
    const title = PAGE_TITLES[path] || 'CERTIFIED MAC — Experience Mac. Experience More.';
    document.title = title;
  }, [path]);

  let content: React.ReactNode;
  if (path === '/') {
    content = <HomePage />;
  } else if (path === '/store') {
    content = <StorePage />;
  } else if (
    path === '/mac' ||
    path === '/macbook-air' ||
    path === '/macbook-pro' ||
    path === '/imac' ||
    path === '/mac-mini' ||
    path === '/mac-studio' ||
    path === '/mac-pro' ||
    path === '/accessories' ||
    path === '/offers'
  ) {
    content = <CategoryPage categoryKey={path.slice(1)} />;
  } else if (path.startsWith('/products/')) {
    const slug = path.replace('/products/', '').split('/')[0];
    content = <ProductDetailPage slug={slug} />;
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
    content = <PolicyPage policyKey={key} />;
  } else {
    content = <HomePage />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <main className="flex-1">{content}</main>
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
