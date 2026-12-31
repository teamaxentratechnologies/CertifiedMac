import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { SUGGESTED_SEARCHES } from '../../data/content';
import { Link } from '../../hooks/useRouter';
import { formatINR } from '../../utils/format';
import { MediaFrame } from '../ui/MediaFrame';
import { CINEMATIC_EASE } from '../ui/MotionPrimitives';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((product) => {
      const hay = [
        product.name,
        product.categoryLabel,
        product.tagline,
        product.shortDescription,
        product.specs.chip,
        product.specs.memory,
        product.specs.storage,
        product.specs.display,
        ...product.configurations.map((c) => c.label),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search CERTIFIED MAC"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] bg-[#070709]/92 backdrop-blur-2xl text-white overflow-y-auto"
        >
          <div className="max-w-[920px] mx-auto px-6 pt-8 pb-20">
            <div className="flex items-center justify-end mb-8">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/8 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4 border-b border-white/18 pb-4">
              <Search className="w-6 h-6 text-white/50 shrink-0" strokeWidth={1.5} />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Mac models, chips, memory, or storage..."
                className="w-full bg-transparent text-2xl sm:text-3xl font-display font-medium tracking-tight text-white placeholder:text-white/35 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs text-white/60 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  Clear
                </button>
              )}
            </div>

            {!query.trim() ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.35, ease: CINEMATIC_EASE }}
                className="mt-10"
              >
                <p className="text-[12px] tracking-[0.06em] text-white/45 mb-5">Suggested searches</p>
                <div className="flex flex-wrap gap-3">
                  {SUGGESTED_SEARCHES.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-4 py-2 text-[14px] text-white/82 bg-white/[0.06] hover:bg-white/[0.12] rounded-lg transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <div className="mt-14 grid sm:grid-cols-2 gap-x-10 gap-y-4">
                  <p className="sm:col-span-2 text-[12px] tracking-[0.06em] text-white/45 mb-1">Quick links</p>
                  {[
                    { label: 'Explore All Mac', href: '/mac' },
                    { label: 'Compare Mac Models', href: '/compare' },
                    { label: 'Mac Accessories', href: '/accessories' },
                    { label: 'Purchase Assistance', href: '/support' },
                  ].map((link) => (
                    <Link
                      key={link.href}
                      to={link.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-3 border-b border-white/10 text-[16px] text-white/85 hover:text-white group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            ) : results.length > 0 ? (
              <div className="mt-10">
                <p className="text-[12px] text-white/50 mb-6 tabular-nums">
                  {results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”
                </p>
                <div className="divide-y divide-white/10">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-5 py-5 group"
                    >
                      <div className="w-24 h-16 shrink-0 rounded-lg overflow-hidden bg-[#141418]">
                        <MediaFrame
                          src={product.cardImage}
                          alt={product.name}
                          className="w-full h-full"
                          theme={product.surfaceTheme}
                          fallbackTitle={product.name}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-white/50">{product.categoryLabel} · {product.specs.chip}</div>
                        <div className="font-display text-lg font-semibold text-white group-hover:text-[#2997FF] transition-colors truncate">
                          {product.name}
                        </div>
                        <div className="text-[13px] text-white/60 truncate">{product.tagline}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-mono text-[14px] text-white tabular-nums">
                          {formatINR(product.basePriceINR)}
                        </div>
                        <div className="text-[11px] text-white/45">Indicative</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-16 text-center py-12 border border-white/10 rounded-xl bg-white/[0.02]">
                <p className="font-display text-xl font-medium text-white">No matching products found</p>
                <p className="text-[14px] text-white/55 mt-2">
                  Try searching for “MacBook Air”, “M4 Pro”, “iMac”, “Mac mini”, or “1TB”.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-6 px-5 py-2.5 rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium transition-colors cursor-pointer"
                >
                  Reset search
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
