import { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import type { ProductCategory } from '../types';
import { ProductCard } from '../components/products/ProductCard';
import { formatINR } from '../utils/format';
import { Link } from '../hooks/useRouter';

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'newest';

const CATEGORY_OPTIONS: { value: 'all' | ProductCategory; label: string }[] = [
  { value: 'all', label: 'All Products' },
  { value: 'macbook-air', label: 'MacBook Air' },
  { value: 'macbook-pro', label: 'MacBook Pro' },
  { value: 'imac', label: 'iMac' },
  { value: 'mac-mini', label: 'Mac mini' },
  { value: 'mac-studio', label: 'Mac Studio' },
  { value: 'mac-pro', label: 'Mac Pro' },
  { value: 'accessories', label: 'Accessories' },
];

const CHIP_OPTIONS = ['All', 'M4', 'M4 Pro', 'M4 Max', 'M2 Max', 'M2 Ultra'];
const MEMORY_OPTIONS = ['All', '16', '24', '32', '48', '64'];
const STORAGE_OPTIONS = ['All', '256', '512', '1024'];
const SCREEN_OPTIONS = [
  { value: 'All', label: 'All Sizes' },
  { value: '13-14', label: '13" – 14"' },
  { value: '15-16', label: '15" – 16"' },
  { value: '24-27', label: '24" – 27"' },
  { value: 'desktop', label: 'No Built-in Screen' },
];
const AVAILABILITY_OPTIONS = ['All', 'In Stock', 'Available to Order', 'Check Availability'];

export function StorePage() {
  const [category, setCategory] = useState<'all' | ProductCategory>('all');
  const [chip, setChip] = useState('All');
  const [memory, setMemory] = useState('All');
  const [storage, setStorage] = useState('All');
  const [screenSize, setScreenSize] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [maxPrice, setMaxPrice] = useState(800000);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (p.basePriceINR > maxPrice) return false;
      if (availability !== 'All' && p.availability !== availability) return false;

      if (chip !== 'All') {
        const matchesChip =
          p.specs.chip.toLowerCase().includes(chip.toLowerCase()) ||
          p.configurations.some((c) => c.chip.toLowerCase().includes(chip.toLowerCase()));
        if (!matchesChip) return false;
      }

      if (memory !== 'All') {
        const target = Number(memory);
        if (!p.configurations.some((c) => c.memoryGB === target)) return false;
      }

      if (storage !== 'All') {
        const target = Number(storage);
        if (!p.configurations.some((c) => c.storageGB >= target && c.storageGB > 0)) return false;
      }

      if (screenSize !== 'All') {
        const s = p.specs.screenSizeInches;
        if (screenSize === '13-14' && !(s !== null && s >= 13 && s <= 14.5)) return false;
        if (screenSize === '15-16' && !(s !== null && s >= 15 && s <= 16.5)) return false;
        if (screenSize === '24-27' && !(s !== null && s >= 24)) return false;
        if (screenSize === 'desktop' && s !== null) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.basePriceINR - b.basePriceINR);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.basePriceINR - a.basePriceINR);
    if (sortBy === 'newest') sorted.sort((a, b) => b.releaseOrder - a.releaseOrder);
    if (sortBy === 'recommended') {
      sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || b.releaseOrder - a.releaseOrder);
    }
    return sorted;
  }, [category, chip, memory, storage, screenSize, availability, maxPrice, sortBy]);

  const resetFilters = () => {
    setCategory('all');
    setChip('All');
    setMemory('All');
    setStorage('All');
    setScreenSize('All');
    setAvailability('All');
    setMaxPrice(800000);
    setSortBy('recommended');
  };

  const hasActiveFilters =
    category !== 'all' ||
    chip !== 'All' ||
    memory !== 'All' ||
    storage !== 'All' ||
    screenSize !== 'All' ||
    availability !== 'All' ||
    maxPrice < 800000;

  return (
    <div className="bg-[#F5F5F7] text-[#1D1D1F] min-h-screen pt-24 pb-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
          <div>
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#6E6E73] mb-2">
              Certified Mac Store
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold tracking-[-0.03em] leading-tight">
              Explore the Catalogue.
            </h1>
            <p className="mt-2 text-[14px] text-[#6E6E73] max-w-[540px]">
              Filter every Mac and accessory by chip, unified memory, storage, display size, or indicative INR budget.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/compare"
              className="px-4 py-2 text-[13px] font-medium border border-black/15 bg-white hover:bg-black/5 rounded-lg transition-colors whitespace-nowrap"
            >
              Compare Mac
            </Link>
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium bg-[#1D1D1F] text-white rounded-lg cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Category segmented bar */}
        <div className="py-5 flex items-center gap-2 overflow-x-auto border-b border-black/8">
          {CATEGORY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setCategory(opt.value)}
              className={`px-3.5 py-1.5 text-[13px] font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                category === opt.value
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-white text-[#1D1D1F]/75 hover:text-[#1D1D1F] border border-black/[0.06]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Filters */}
          <aside className={`lg:col-span-3 ${filtersOpen ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-xl border border-black/[0.06] p-6 space-y-6 lg:sticky lg:top-20">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[15px] font-semibold">Refine Results</h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-[12px] text-[#0071E3] hover:underline cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="price-range" className="flex items-center justify-between text-[12px] font-medium text-[#1D1D1F] mb-2">
                  <span>Max Indicative Price</span>
                  <span className="font-mono tabular-nums text-[#6E6E73]">{formatINR(maxPrice)}</span>
                </label>
                <input
                  id="price-range"
                  type="range"
                  min={20000}
                  max={800000}
                  step={10000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#0071E3] cursor-pointer"
                />
              </div>

              <div>
                <label htmlFor="filter-chip" className="block text-[12px] font-medium mb-1.5">
                  Chip
                </label>
                <select
                  id="filter-chip"
                  value={chip}
                  onChange={(e) => setChip(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  {CHIP_OPTIONS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-memory" className="block text-[12px] font-medium mb-1.5">
                  Unified Memory
                </label>
                <select
                  id="filter-memory"
                  value={memory}
                  onChange={(e) => setMemory(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  {MEMORY_OPTIONS.map((m) => (
                    <option key={m} value={m}>{m === 'All' ? 'All Memory' : `${m}GB`}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-storage" className="block text-[12px] font-medium mb-1.5">
                  Minimum Storage
                </label>
                <select
                  id="filter-storage"
                  value={storage}
                  onChange={(e) => setStorage(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  {STORAGE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s === 'All' ? 'All Storage' : s === '1024' ? '1TB+' : `${s}GB+`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-screen" className="block text-[12px] font-medium mb-1.5">
                  Display Size
                </label>
                <select
                  id="filter-screen"
                  value={screenSize}
                  onChange={(e) => setScreenSize(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  {SCREEN_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-availability" className="block text-[12px] font-medium mb-1.5">
                  Availability
                </label>
                <select
                  id="filter-availability"
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full px-3 py-2 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  {AVAILABILITY_OPTIONS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>

              <p className="text-[11px] text-[#6E6E73] pt-3 border-t border-black/8 leading-relaxed">
                Catalogue prices shown are editable INR placeholders for preview purposes.
              </p>
            </div>
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="text-[13px] text-[#6E6E73] tabular-nums">
                Showing <span className="font-medium text-[#1D1D1F]">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="sort-select" className="text-[12px] text-[#6E6E73]">
                  Sort by:
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-3 py-1.5 text-[13px] rounded-lg border border-black/12 bg-white cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-xl border border-black/[0.06] py-20 px-6 text-center">
                <h3 className="font-display text-xl font-semibold">No products match these filters</h3>
                <p className="text-[14px] text-[#6E6E73] mt-2">
                  Adjust your chip, memory, storage, or price threshold to see more configurations.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 px-5 py-2.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium rounded-lg cursor-pointer transition-colors"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
