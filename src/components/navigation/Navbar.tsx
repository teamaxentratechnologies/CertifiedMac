import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/content';
import { Link, useRouter } from '../../hooks/useRouter';
import { useCart } from '../../hooks/useCart';
import { BrandMark } from '../ui/BrandMark';
import { CINEMATIC_EASE } from '../ui/MotionPrimitives';

interface NavbarProps {
  onOpenSearch: () => void;
}

const DARK_TOP_ROUTES = new Set([
  '/',
  '/macbook-pro',
  '/mac-mini',
  '/mac-studio',
  '/mac-pro',
]);

export function Navbar({ onOpenSearch }: NavbarProps) {
  const { path } = useRouter();
  const { totalCount, openBag } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaId, setActiveMegaId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isDarkHeroTop =
    DARK_TOP_ROUTES.has(path) ||
    path.startsWith('/products/macbook-pro') ||
    path.startsWith('/products/mac-mini') ||
    path.startsWith('/products/mac-studio') ||
    path.startsWith('/products/mac-pro') ||
    (!NAV_ITEMS.some((n) => n.href === path) &&
      !path.startsWith('/products/') &&
      !path.startsWith('/policies/') &&
      path !== '/compare' &&
      path !== '/checkout' &&
      path !== '/about' &&
      path !== '/contact');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMegaId(null);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeMegaId) {
          const trigger = triggerRefs.current[activeMegaId];
          setActiveMegaId(null);
          trigger?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
        }
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        activeMegaId &&
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setActiveMegaId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [activeMegaId, mobileOpen]);

  const activeMega = NAV_ITEMS.find((item) => item.id === activeMegaId && item.megaLinks);
  const surfaceIsDark = isDarkHeroTop;

  const headerBgClass = mobileOpen
    ? 'bg-[#070709] text-white'
    : activeMega
      ? surfaceIsDark
        ? 'bg-[#0B0B0E]/96 backdrop-blur-2xl text-white border-b border-white/10'
        : 'bg-white/96 backdrop-blur-2xl text-[#1D1D1F] border-b border-black/8'
      : scrolled
        ? surfaceIsDark
          ? 'bg-[#070709]/80 backdrop-blur-xl text-white border-b border-white/10'
          : 'bg-white/82 backdrop-blur-xl text-[#1D1D1F] border-b border-black/8'
        : surfaceIsDark
          ? 'bg-transparent text-white border-b border-transparent'
          : 'bg-[#F5F5F7]/75 backdrop-blur-md text-[#1D1D1F] border-b border-black/5';

  const handleToggleMega = (id: string) => {
    setActiveMegaId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={containerRef}
      className="fixed top-0 left-0 right-0 z-50"
      onMouseLeave={() => setActiveMegaId(null)}
    >
      <header className={`transition-colors duration-300 ${headerBgClass}`}>
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-5 xl:px-8 h-12 flex items-center justify-between gap-3 xl:gap-4">
          <Link to="/" aria-label="CERTIFIED MAC Home" className="shrink-0">
            <BrandMark tone={mobileOpen || surfaceIsDark ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label="Global navigation"
            className="hidden lg:flex items-center gap-3.5 xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                path === item.href ||
                (item.href === '/store' && path.startsWith('/products/'));
              const isExpanded = activeMegaId === item.id;
              const hasMega = Boolean(item.megaLinks);

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveMegaId(hasMega ? item.id : null)}
                  className="relative py-3 inline-flex items-center gap-0.5"
                >
                  <Link
                    to={item.href}
                    className={`relative text-[11.5px] xl:text-[12px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-opacity duration-200 ${
                      active ? 'opacity-100 font-medium' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-1 h-[1px] transition-transform duration-200 origin-left ${
                        surfaceIsDark || mobileOpen ? 'bg-white' : 'bg-[#1D1D1F]'
                      } ${active || isExpanded ? 'scale-x-100' : 'scale-x-0'}`}
                    />
                  </Link>

                  {hasMega && (
                    <button
                      ref={(el) => {
                        triggerRefs.current[item.id] = el;
                      }}
                      type="button"
                      onClick={() => handleToggleMega(item.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`mega-panel-${item.id}`}
                      aria-label={`Toggle ${item.label} submenu`}
                      className="p-0.5 rounded opacity-65 hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.8}
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="w-9 h-9 inline-flex items-center justify-center rounded-full opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <Search className="w-[16px] h-[16px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Shopping bag (${totalCount} items)`}
              className="relative w-9 h-9 inline-flex items-center justify-center rounded-full opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-[16px] h-[16px]" strokeWidth={1.6} />
              {totalCount > 0 && (
                <span className="absolute top-1.5 right-1 min-w-[14px] h-[14px] px-1 rounded-full bg-[#0071E3] text-white text-[9px] font-medium flex items-center justify-center tabular-nums leading-none">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-9 h-9 inline-flex items-center justify-center rounded-full opacity-85 hover:opacity-100 transition-opacity cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-[18px] h-[18px]" strokeWidth={1.6} />
              ) : (
                <Menu className="w-[18px] h-[18px]" strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Desktop Disclosure Mega Menu Panel */}
      <AnimatePresence>
        {activeMega && activeMega.megaLinks && (
          <motion.div
            id={`mega-panel-${activeMega.id}`}
            role="region"
            aria-label={`${activeMega.label} submenu`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: CINEMATIC_EASE }}
            className={`hidden lg:block border-b backdrop-blur-2xl ${
              surfaceIsDark
                ? 'bg-[#0B0B0E]/96 text-white border-white/10'
                : 'bg-white/96 text-[#1D1D1F] border-black/8'
            }`}
          >
            <div className="max-w-[1280px] mx-auto px-8 py-10 grid grid-cols-12 gap-8">
              <div className="col-span-8">
                <p
                  className={`text-[11px] tracking-[0.06em] mb-4 ${
                    surfaceIsDark ? 'text-white/50' : 'text-[#6E6E73]'
                  }`}
                >
                  {activeMega.megaTitle}
                </p>
                <div className="grid grid-cols-2 gap-x-10 gap-y-4">
                  {activeMega.megaLinks.map((sub) => (
                    <Link
                      key={sub.href + sub.label}
                      to={sub.href}
                      onClick={() => setActiveMegaId(null)}
                      className="group block py-1"
                    >
                      <span className="font-display text-[20px] font-semibold tracking-tight group-hover:text-[#0071E3] transition-colors">
                        {sub.label}
                      </span>
                      {sub.description && (
                        <span
                          className={`block text-[13px] mt-0.5 ${
                            surfaceIsDark ? 'text-white/60' : 'text-[#6E6E73]'
                          }`}
                        >
                          {sub.description}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
              {activeMega.megaSecondaryLinks && (
                <div
                  className={`col-span-4 border-l pl-8 ${
                    surfaceIsDark ? 'border-white/10' : 'border-black/8'
                  }`}
                >
                  <p
                    className={`text-[11px] tracking-[0.06em] mb-4 ${
                      surfaceIsDark ? 'text-white/50' : 'text-[#6E6E73]'
                    }`}
                  >
                    {activeMega.megaSecondaryTitle}
                  </p>
                  <ul className="space-y-2.5">
                    {activeMega.megaSecondaryLinks.map((sub) => (
                      <li key={sub.href + sub.label}>
                        <Link
                          to={sub.href}
                          onClick={() => setActiveMegaId(null)}
                          className={`text-[14px] hover:text-[#0071E3] transition-colors ${
                            surfaceIsDark ? 'text-white/80' : 'text-[#1D1D1F]/80'
                          }`}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Full-Screen Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden fixed inset-0 top-12 bg-[#070709] text-white z-40 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="px-6 py-8 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03, duration: 0.3, ease: CINEMATIC_EASE }}
                >
                  <Link
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 font-display text-[26px] font-semibold tracking-tight text-white/92 hover:text-white border-b border-white/8"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-8 grid grid-cols-2 gap-4 text-[14px] text-white/65">
                <Link to="/compare" onClick={() => setMobileOpen(false)} className="hover:text-white py-1">
                  Compare Mac
                </Link>
                <Link to="/about" onClick={() => setMobileOpen(false)} className="hover:text-white py-1">
                  About Us
                </Link>
                <Link to="/contact" onClick={() => setMobileOpen(false)} className="hover:text-white py-1">
                  Contact
                </Link>
                <Link to="/checkout" onClick={() => setMobileOpen(false)} className="hover:text-white py-1">
                  View Bag ({totalCount})
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
