import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { getProductBySlug, PRODUCTS } from '../data/products';
import { Link, useRouter } from '../hooks/useRouter';
import { useCart } from '../hooks/useCart';
import { formatINR, formatStorage } from '../utils/format';
import { MediaFrame } from '../components/ui/MediaFrame';
import { ProductCard } from '../components/products/ProductCard';

export function ProductDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const { addItem, openBag } = useCart();
  const product = getProductBySlug(slug);

  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedConfigIdx, setSelectedConfigIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setSelectedConfigIdx(0);
    setActiveImageIdx(0);
    setOpenFaqIdx(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[75vh] bg-[#F5F5F7] text-[#1D1D1F] flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Product not found</h1>
        <p className="mt-2 text-[15px] text-[#6E6E73]">
          This model could not be located in the current catalogue.
        </p>
        <Link
          to="/store"
          className="mt-6 px-5 py-2.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium rounded-lg"
        >
          Return to Store
        </Link>
      </div>
    );
  }

  const isDark = product.surfaceTheme === 'dark';
  const finish = product.finishes[selectedFinishIdx] || product.finishes[0];
  const config = product.configurations[selectedConfigIdx] || product.configurations[0];
  const galleryItem = product.gallery[activeImageIdx] || product.gallery[0];
  const totalPrice = product.basePriceINR + config.priceDeltaINR;
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToBag = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.cardImage,
      finishName: finish.name,
      finishHex: finish.hex,
      configLabel: config.label,
      chip: config.chip,
      memoryGB: config.memoryGB,
      storageGB: config.storageGB,
      unitPriceINR: totalPrice,
      surfaceTheme: product.surfaceTheme,
    });
    openBag();
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const specRows = [
    { label: 'Chip', value: config.chip },
    { label: 'CPU', value: config.cpu },
    { label: 'GPU', value: config.gpu },
    { label: 'Neural Engine', value: product.specs.neuralEngine },
    { label: 'Unified Memory', value: config.memoryGB > 0 ? `${config.memoryGB}GB unified memory` : product.specs.memory },
    { label: 'Storage', value: config.storageGB > 0 ? `${formatStorage(config.storageGB)} SSD` : product.specs.storage },
    { label: 'Display', value: product.specs.display },
    { label: 'Battery / Power', value: product.specs.battery },
    { label: 'Connectivity', value: product.specs.connectivity },
    { label: 'Camera', value: product.specs.camera },
    { label: 'Audio', value: product.specs.audio },
    { label: 'Weight', value: product.specs.weight },
    { label: 'Dimensions', value: product.specs.dimensions },
  ];

  return (
    <div
      className={
        isDark
          ? 'bg-[#070709] text-white min-h-screen pb-24 md:pb-0'
          : 'bg-white text-[#1D1D1F] min-h-screen pb-24 md:pb-0'
      }
    >
      {/* Sticky Product Sub-Nav */}
      <div
        className={`sticky top-12 z-30 border-b backdrop-blur-xl ${
          isDark ? 'bg-[#070709]/85 border-white/10' : 'bg-white/85 border-black/8'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('/store')}
              className={`inline-flex items-center gap-1 text-[12px] hover:underline cursor-pointer shrink-0 ${
                isDark ? 'text-white/60' : 'text-[#6E6E73]'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Store</span>
            </button>
            <span className={`font-display text-[14px] font-semibold truncate`}>{product.name}</span>
          </div>

          <div className="flex items-center gap-5 text-[12px] shrink-0">
            <button type="button" onClick={() => scrollToSection('configure')} className="hidden sm:inline opacity-75 hover:opacity-100 cursor-pointer">
              Configure
            </button>
            <button type="button" onClick={() => scrollToSection('specs')} className="hidden sm:inline opacity-75 hover:opacity-100 cursor-pointer">
              Specs
            </button>
            <button type="button" onClick={() => scrollToSection('faq')} className="hidden sm:inline opacity-75 hover:opacity-100 cursor-pointer">
              FAQ
            </button>
            <span className="hidden md:inline font-mono tabular-nums font-medium">{formatINR(totalPrice)}</span>
            <button
              type="button"
              onClick={handleAddToBag}
              className="hidden md:inline-flex px-3.5 py-1.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[12px] font-medium rounded-full cursor-pointer transition-colors whitespace-nowrap"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>

      {/* Contiguous Purchase & Interactive Gallery Module */}
      <section id="configure" className="pt-14 pb-20 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className={`relative aspect-[16/10] rounded-2xl overflow-hidden ${isDark ? 'bg-[#111114]' : 'bg-[#F5F5F7]'}`}>
              <MediaFrame
                src={galleryItem.src}
                alt={galleryItem.alt}
                className="w-full h-full"
                loading="eager"
                filter={finish.filter || galleryItem.filter}
                objectPosition={galleryItem.position}
                scale={galleryItem.scale}
                theme={product.surfaceTheme}
                fallbackTitle={product.name}
              />
              {product.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => setActiveImageIdx((i) => (i - 1 + product.gallery.length) % product.gallery.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setActiveImageIdx((i) => (i + 1) % product.gallery.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 text-white inline-flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className={`text-[12px] ${isDark ? 'text-white/55' : 'text-[#6E6E73]'}`}>
                {galleryItem.caption} · Finish preview: {finish.name}
              </p>
              {product.gallery.length > 1 && (
                <div className="flex items-center gap-2">
                  {product.gallery.map((g, i) => (
                    <button
                      key={g.caption + i}
                      type="button"
                      onClick={() => setActiveImageIdx(i)}
                      aria-label={`View image ${i + 1}`}
                      className={`w-14 h-9 rounded-md overflow-hidden border transition-all cursor-pointer ${
                        i === activeImageIdx
                          ? 'border-[#0071E3] ring-1 ring-[#0071E3]'
                          : isDark
                            ? 'border-white/15 opacity-60 hover:opacity-100'
                            : 'border-black/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <MediaFrame src={g.src} alt={g.alt} className="w-full h-full" theme={product.surfaceTheme} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Hardware Highlights */}
            <div className={`mt-8 grid grid-cols-3 gap-4 border-t pt-6 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              {product.highlights.map((h) => (
                <div key={h.label}>
                  <div className={`text-[11px] uppercase tracking-[0.06em] ${isDark ? 'text-white/45' : 'text-[#6E6E73]'}`}>
                    {h.label}
                  </div>
                  <div className="font-display text-[20px] font-semibold mt-0.5 tabular-nums">{h.value}</div>
                  <div className={`text-[12px] mt-0.5 ${isDark ? 'text-white/60' : 'text-[#6E6E73]'}`}>{h.detail}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Purchase & Configuration Module Right */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className={`text-[12px] flex items-center gap-2 ${isDark ? 'text-white/55' : 'text-[#6E6E73]'}`}>
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.availability}</span>
              </div>
              <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-semibold tracking-[-0.03em] leading-tight">
                {product.name}
              </h1>
              <p className={`mt-2 text-[17px] font-medium ${isDark ? 'text-white/80' : 'text-[#424245]'}`}>
                {product.tagline}
              </p>
              <p className={`mt-3 text-[14px] leading-relaxed ${isDark ? 'text-white/65' : 'text-[#6E6E73]'}`}>
                {product.shortDescription}
              </p>
            </div>

            <div className={`pt-5 border-t ${isDark ? 'border-white/10' : 'border-black/10'}`}>
              <div className="font-mono text-[28px] font-medium tabular-nums">{formatINR(totalPrice)}</div>
              <p className={`text-[12px] mt-1 ${isDark ? 'text-white/50' : 'text-[#6E6E73]'}`}>
                {product.priceNote} · Updates live with configuration selection.
              </p>
            </div>

            {/* Finish Selector */}
            <div>
              <p className="text-[13px] font-medium mb-3">
                Finish — <span className={isDark ? 'text-white/65 font-normal' : 'text-[#6E6E73] font-normal'}>{finish.name}</span>
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {product.finishes.map((f, idx) => {
                  const active = idx === selectedFinishIdx;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setSelectedFinishIdx(idx)}
                      aria-label={`Select ${f.name}`}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-[12px] transition-all cursor-pointer ${
                        active
                          ? isDark
                            ? 'border-[#0071E3] bg-white/8 text-white'
                            : 'border-[#0071E3] bg-[#0071E3]/6 text-[#1D1D1F]'
                          : isDark
                            ? 'border-white/12 text-white/70 hover:border-white/30'
                            : 'border-black/12 text-[#424245] hover:border-black/30'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: f.hex }}
                      />
                      <span>{f.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Configuration Selector */}
            <div>
              <p className="text-[13px] font-medium mb-3">Choose your configuration</p>
              <div className="space-y-2.5">
                {product.configurations.map((c, idx) => {
                  const active = idx === selectedConfigIdx;
                  const price = product.basePriceINR + c.priceDeltaINR;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedConfigIdx(idx)}
                      aria-pressed={active}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                        active
                          ? isDark
                            ? 'border-[#0071E3] bg-[#0071E3]/12'
                            : 'border-[#0071E3] bg-[#0071E3]/5'
                          : isDark
                            ? 'border-white/12 hover:border-white/30'
                            : 'border-black/12 hover:border-black/30'
                      }`}
                    >
                      <div>
                        <div className="text-[14px] font-medium">{c.chip}</div>
                        <div className={`text-[12px] mt-0.5 ${isDark ? 'text-white/60' : 'text-[#6E6E73]'}`}>
                          {c.label}
                        </div>
                      </div>
                      <div className="font-mono text-[13px] tabular-nums shrink-0">{formatINR(price)}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleAddToBag}
                className="w-full py-3.5 px-6 rounded-xl bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag — {formatINR(totalPrice)}</span>
              </button>
              <div className="flex items-center justify-between text-[13px] pt-1">
                <Link to="/compare" className={`hover:underline ${isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'}`}>
                  Compare with other Macs
                </Link>
                <Link to="/contact" className={`hover:underline ${isDark ? 'text-white/70' : 'text-[#6E6E73]'}`}>
                  Ask a specialist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section
        id="specs"
        className={`py-20 border-t ${isDark ? 'bg-[#0B0B0E] border-white/10' : 'bg-[#F5F5F7] border-black/8'}`}
      >
        <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
          <h2 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-tight mb-10">
            Technical Specifications
          </h2>
          <dl className={`divide-y ${isDark ? 'divide-white/10 border-y border-white/10' : 'divide-black/10 border-y border-black/10'}`}>
            {specRows.map((row) => (
              <div key={row.label} className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className={`text-[13px] font-medium ${isDark ? 'text-white/60' : 'text-[#6E6E73]'}`}>
                  {row.label}
                </dt>
                <dd className="sm:col-span-2 text-[14px] leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Product FAQs */}
      {product.faqs.length > 0 && (
        <section id="faq" className="py-20">
          <div className="max-w-[820px] mx-auto px-6 lg:px-8">
            <h2 className="font-display text-[26px] font-semibold tracking-tight mb-8">
              Frequently Asked Questions
            </h2>
            <div className={`divide-y ${isDark ? 'divide-white/10 border-y border-white/10' : 'divide-black/10 border-y border-black/10'}`}>
              {product.faqs.map((faq, idx) => {
                const open = openFaqIdx === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(open ? null : idx)}
                      aria-expanded={open}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-[16px] font-medium">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open && (
                      <p className={`pb-5 text-[14px] leading-relaxed ${isDark ? 'text-white/65' : 'text-[#6E6E73]'}`}>
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Products */}
      <section className={`py-20 border-t ${isDark ? 'bg-[#0B0B0E] border-white/10' : 'bg-[#F5F5F7] border-black/8'}`}>
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <h2 className="font-display text-[26px] font-semibold tracking-tight mb-8">
            You Might Also Explore
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} variant={isDark ? 'dark' : 'light'} />
            ))}
          </div>
        </div>
      </section>
      {/* Mobile Sticky Bottom Purchase Bar */}
      <div
        role="region"
        aria-label={`Purchase ${product.name}`}
        className={`md:hidden fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-xl px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3 ${
          isDark
            ? 'bg-[#0B0B0E]/95 border-white/12 text-white'
            : 'bg-white/95 border-black/10 text-[#1D1D1F]'
        }`}
      >
        <div className="min-w-0">
          <div className="font-display text-[13px] font-semibold truncate">{product.name}</div>
          <div
            className={`font-mono text-[13px] font-medium tabular-nums ${
              isDark ? 'text-white/80' : 'text-[#424245]'
            }`}
          >
            {formatINR(totalPrice)}
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium rounded-full cursor-pointer transition-colors whitespace-nowrap"
        >
          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Add to Bag</span>
        </button>
      </div>
    </div>
  );
}
