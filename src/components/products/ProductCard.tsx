import { Plus } from 'lucide-react';
import type { Product } from '../../types';
import { Link } from '../../hooks/useRouter';
import { useCart } from '../../hooks/useCart';
import { formatINR, formatStorage } from '../../utils/format';
import { MediaFrame } from '../ui/MediaFrame';

interface ProductCardProps {
  product: Product;
  variant?: 'light' | 'dark';
}

export function ProductCard({ product, variant = 'light' }: ProductCardProps) {
  const { addItem } = useCart();
  const baseConfig = product.configurations[0];
  const baseFinish = product.finishes[0];
  const isDark = variant === 'dark';

  const handleQuickAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.cardImage,
      finishName: baseFinish.name,
      finishHex: baseFinish.hex,
      configLabel: baseConfig.label,
      chip: baseConfig.chip,
      memoryGB: baseConfig.memoryGB,
      storageGB: baseConfig.storageGB,
      unitPriceINR: product.basePriceINR + baseConfig.priceDeltaINR,
      surfaceTheme: product.surfaceTheme,
    });
  };

  return (
    <article
      className={`group flex flex-col h-full transition-transform duration-300 ease-out hover:-translate-y-0.5 ${
        isDark
          ? 'bg-[#111114] border border-white/10 text-white'
          : 'bg-white border border-black/[0.07] text-[#1D1D1F]'
      } rounded-xl overflow-hidden`}
    >
      <Link to={`/products/${product.slug}`} className="block relative aspect-[4/3] overflow-hidden bg-[#141418]">
        <MediaFrame
          src={product.cardImage}
          alt={product.name}
          className="w-full h-full"
          imgClassName="group-hover:scale-[1.04]"
          theme={product.surfaceTheme}
          fallbackTitle={product.name}
        />
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className={`text-[12px] flex items-center gap-1.5 ${isDark ? 'text-white/55' : 'text-[#6E6E73]'}`}>
          <span>{product.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{product.availability}</span>
        </div>

        <Link to={`/products/${product.slug}`} className="mt-1.5 block">
          <h3 className="font-display text-[19px] font-semibold tracking-tight leading-snug group-hover:text-[#0071E3] transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className={`mt-1.5 text-[13px] leading-relaxed ${isDark ? 'text-white/65' : 'text-[#6E6E73]'}`}>
          {baseConfig.chip}
          {baseConfig.memoryGB > 0 && (
            <>
              {' · '}
              {baseConfig.memoryGB}GB memory
            </>
          )}
          {baseConfig.storageGB > 0 && (
            <>
              {' · '}
              {formatStorage(baseConfig.storageGB)} SSD
            </>
          )}
        </p>

        {product.finishes.length > 1 && (
          <div className="mt-3.5 flex items-center gap-2" aria-label="Available finishes">
            {product.finishes.slice(0, 5).map((f) => (
              <span
                key={f.id}
                title={f.name}
                className={`w-3 h-3 rounded-full border ${isDark ? 'border-white/25' : 'border-black/15'}`}
                style={{ backgroundColor: f.hex }}
              />
            ))}
          </div>
        )}

        <div className={`mt-auto pt-5 flex items-end justify-between gap-3 border-t ${isDark ? 'border-white/10' : 'border-black/8'}`}>
          <div>
            <div className="font-mono text-[15px] font-medium tabular-nums">
              {formatINR(product.basePriceINR)}
            </div>
            <div className={`text-[11px] ${isDark ? 'text-white/45' : 'text-[#6E6E73]'}`}>
              Indicative INR price
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/products/${product.slug}`}
              className={`px-3 py-2 text-[12px] font-medium rounded-lg whitespace-nowrap transition-colors ${
                isDark
                  ? 'bg-white/10 hover:bg-white/16 text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E8E8ED] text-[#1D1D1F]'
              }`}
            >
              Details
            </Link>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex items-center gap-1 px-3 py-2 text-[12px] font-medium rounded-lg bg-[#0071E3] hover:bg-[#0077ED] text-white whitespace-nowrap transition-colors cursor-pointer"
              aria-label={`Add ${product.name} to bag`}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
