import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { Link } from '../../hooks/useRouter';
import { formatINR } from '../../utils/format';
import { MediaFrame } from '../ui/MediaFrame';
import { CINEMATIC_EASE } from '../ui/MotionPrimitives';

export function CartDrawer() {
  const { items, subtotalINR, totalCount, isOpen, closeBag, updateQuantity, removeItem } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[85] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeBag}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: CINEMATIC_EASE }}
            className="relative w-full max-w-[440px] h-full bg-white text-[#1D1D1F] flex flex-col shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-black/8 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-semibold tracking-tight">Your Bag</h2>
                <p className="text-[12px] text-[#6E6E73] tabular-nums">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} · Indicative INR totals
                </p>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close bag"
                className="w-9 h-9 inline-flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#1D1D1F]/25 mb-4" strokeWidth={1.3} />
                  <p className="font-display text-lg font-semibold">Your bag is empty</p>
                  <p className="text-[14px] text-[#6E6E73] mt-1.5 max-w-[260px]">
                    Explore our Mac catalogue to compare configurations and add models here.
                  </p>
                  <Link
                    to="/store"
                    onClick={closeBag}
                    className="mt-6 px-5 py-2.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium rounded-lg transition-colors"
                  >
                    Explore Store
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-black/8">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/products/${item.slug}`}
                        onClick={closeBag}
                        className="w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-[#F5F5F7]"
                      >
                        <MediaFrame
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full"
                          theme={item.surfaceTheme}
                          fallbackTitle={item.name}
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/products/${item.slug}`}
                            onClick={closeBag}
                            className="font-display text-[15px] font-semibold hover:text-[#0071E3] transition-colors leading-snug"
                          >
                            {item.name}
                          </Link>
                          <span className="font-mono text-[13px] font-medium tabular-nums whitespace-nowrap">
                            {formatINR(item.unitPriceINR * item.quantity)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[12px] text-[#6E6E73] mt-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: item.finishHex }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.finishName}</span>
                        </div>
                        <p className="text-[12px] text-[#6E6E73] mt-0.5 leading-snug">{item.configLabel}</p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-black/12 rounded-md">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-[12px] font-mono tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 inline-flex items-center justify-center hover:bg-black/5 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 text-[12px] text-[#6E6E73] hover:text-red-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-black/8 bg-[#F5F5F7]">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-[14px] text-[#6E6E73]">Estimated subtotal</span>
                  <span className="font-mono text-lg font-medium tabular-nums">{formatINR(subtotalINR)}</span>
                </div>
                <p className="text-[11px] text-[#6E6E73] mb-4">
                  Demo pricing in INR. No payment is processed in checkout preview mode.
                </p>
                <div className="grid grid-cols-1 gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={closeBag}
                    className="w-full py-3 bg-[#0071E3] hover:bg-[#0077ED] text-white text-center text-[14px] font-medium rounded-lg transition-colors"
                  >
                    Proceed to Checkout
                  </Link>
                  <button
                    type="button"
                    onClick={closeBag}
                    className="w-full py-2 text-[13px] text-[#1D1D1F]/75 hover:text-[#1D1D1F] transition-colors cursor-pointer"
                  >
                    Continue exploring
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
