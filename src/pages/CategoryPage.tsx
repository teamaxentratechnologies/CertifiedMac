import { ChevronRight } from 'lucide-react';
import { getProductsByCategory } from '../data/products';
import { MEDIA_ASSETS } from '../data/assets';
import { Link } from '../hooks/useRouter';
import { MediaFrame } from '../components/ui/MediaFrame';
import { ProductCard } from '../components/products/ProductCard';
import { LineReveal } from '../components/ui/MotionPrimitives';

interface CategoryConfig {
  key: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  theme: 'dark' | 'light';
  highlights: { title: string; detail: string }[];
}

const CATEGORY_META: Record<string, CategoryConfig> = {
  mac: {
    key: 'mac',
    eyebrow: 'Mac Lineup',
    title: 'Which Mac is right for you?',
    subtitle: 'From whisper-quiet everyday notebooks to modular multi-display studio workstations.',
    image: MEDIA_ASSETS.heroMacbookDark,
    theme: 'light',
    highlights: [
      { title: 'Portable Lineup', detail: 'MacBook Air and MacBook Pro for mobile power.' },
      { title: 'All-in-One Simplicity', detail: 'iMac 24" with 4.5K Retina clarity.' },
      { title: 'Modular Desktops', detail: 'Mac mini, Mac Studio, and Mac Pro.' },
    ],
  },
  'macbook-air': {
    key: 'macbook-air',
    eyebrow: 'MacBook Air',
    title: 'Lightness. Without Limits.',
    subtitle: 'Silent fanless portability in 13-inch and 15-inch Liquid Retina silhouettes.',
    image: MEDIA_ASSETS.macbookAirLight,
    theme: 'light',
    highlights: [
      { title: 'Fanless Acoustics', detail: 'Zero moving fan noise during everyday workflows.' },
      { title: 'All-Day Carry', detail: '1.24 kg (13") and 1.51 kg (15") aluminum frames.' },
      { title: 'Dual External Display', detail: 'Expand your desk setup whenever you dock.' },
    ],
  },
  'macbook-pro': {
    key: 'macbook-pro',
    eyebrow: 'MacBook Pro',
    title: 'Power Meets Possibility.',
    subtitle: 'Liquid Retina XDR brilliance, active thermal cooling, and pro-grade Thunderbolt ports.',
    image: MEDIA_ASSETS.macbookProShowcase,
    theme: 'dark',
    highlights: [
      { title: 'XDR Mini-LED', detail: 'ProMotion adaptive 120Hz with deep blacks.' },
      { title: 'M4 / Pro / Max', detail: 'Configurable unified memory for demanding builds.' },
      { title: 'Full Port Array', detail: 'Thunderbolt, HDMI, SDXC, and MagSafe 3.' },
    ],
  },
  imac: {
    key: 'imac',
    eyebrow: 'iMac 24"',
    title: 'Your Workspace. Reimagined.',
    subtitle: 'An ultra-thin 4.5K Retina all-in-one desktop that unifies display, compute, and audio.',
    image: MEDIA_ASSETS.imacStudioDisplay,
    theme: 'light',
    highlights: [
      { title: '4.5K Retina', detail: 'Crisp P3 wide color for design and media.' },
      { title: 'One-Cable Desk', detail: 'Clean minimal footprint in studio finishes.' },
      { title: 'Desk View Camera', detail: '12MP Center Stage built right into the bezel.' },
    ],
  },
  'mac-mini': {
    key: 'mac-mini',
    eyebrow: 'Mac mini',
    title: 'Small Design. Big Possibilities.',
    subtitle: 'A compact 12.7 cm square desktop ready to power creative studios, dev setups, and home offices.',
    image: MEDIA_ASSETS.macMiniDark,
    theme: 'dark',
    highlights: [
      { title: 'Compact Form', detail: 'Tucks cleanly beside or under any monitor.' },
      { title: 'Front USB-C Access', detail: 'Convenient everyday peripheral hookups.' },
      { title: 'Up to 3 Displays', detail: 'Flexible multi-screen desk layouts.' },
    ],
  },
  'mac-studio': {
    key: 'mac-studio',
    eyebrow: 'Mac Studio',
    title: 'Power for the Extraordinary.',
    subtitle: 'Quiet workstation performance engineered for colorists, 3D teams, and music producers.',
    image: MEDIA_ASSETS.macStudioPro,
    theme: 'dark',
    highlights: [
      { title: '10Gb Ethernet', detail: 'Rapid shared NAS and studio storage transfers.' },
      { title: 'Massive Memory', detail: 'Up to 64GB unified memory pool options.' },
      { title: 'Quiet Thermals', detail: 'Sustained output without distracting fan ramp.' },
    ],
  },
  'mac-pro': {
    key: 'mac-pro',
    eyebrow: 'Mac Pro',
    title: 'Modular Workstation Architecture.',
    subtitle: 'PCIe Gen 4 expansion combined with M2 Ultra compute for specialized lab and broadcast suites.',
    image: MEDIA_ASSETS.macStudioPro,
    theme: 'dark',
    highlights: [
      { title: '6× PCIe Slots', detail: 'Dedicated capture, audio DSP, and fiber cards.' },
      { title: '8× Thunderbolt 4', detail: 'Extensive high-throughput peripheral array.' },
      { title: 'Dual 10Gb Ethernet', detail: 'Built for redundant facility workflows.' },
    ],
  },
  accessories: {
    key: 'accessories',
    eyebrow: 'Accessories',
    title: 'Complete Your Setup.',
    subtitle: 'Studio displays and low-profile wireless peripherals built to complement every Mac.',
    image: MEDIA_ASSETS.imacStudioDisplay,
    theme: 'light',
    highlights: [
      { title: 'Single-Cable Charging', detail: 'Clean host power delivery on compatible displays.' },
      { title: 'Aluminum Harmony', detail: 'Matched textures across desk peripherals.' },
      { title: 'Effortless Pairing', detail: 'USB-C rechargeable wireless convenience.' },
    ],
  },
  offers: {
    key: 'offers',
    eyebrow: 'Selected Highlights',
    title: 'Featured Configurations & Offers.',
    subtitle: 'Explore popular configurations. Replace placeholder offer notices with verified seasonal terms before launch.',
    image: MEDIA_ASSETS.macbookAirLight,
    theme: 'light',
    highlights: [
      { title: 'Placeholder Notice', detail: 'No unverified discounts or fake urgency timers shown.' },
      { title: 'Guidance Available', detail: 'Request tailored team or education quotes directly.' },
      { title: 'Transparent Totals', detail: 'Clear indicative INR figures throughout.' },
    ],
  },
};

export function CategoryPage({ categoryKey }: { categoryKey: string }) {
  const meta = CATEGORY_META[categoryKey] || CATEGORY_META.mac;
  const products = getProductsByCategory(meta.key);
  const isDark = meta.theme === 'dark';

  return (
    <div className={isDark ? 'bg-[#070709] text-white min-h-screen' : 'bg-white text-[#1D1D1F] min-h-screen'}>
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <LineReveal>
                <p className={`text-[12px] tracking-[0.18em] uppercase font-medium mb-3 ${isDark ? 'text-[#2997FF]' : 'text-[#6E6E73]'}`}>
                  {meta.eyebrow}
                </p>
                <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.8rem)] font-semibold tracking-[-0.03em] leading-[1.05]">
                  {meta.title}
                </h1>
                <p className={`mt-4 text-[16px] leading-relaxed ${isDark ? 'text-white/70' : 'text-[#6E6E73]'}`}>
                  {meta.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to="/compare"
                    className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-medium transition-colors ${
                      isDark
                        ? 'bg-[#0071E3] hover:bg-[#0077ED] text-white'
                        : 'bg-[#1D1D1F] hover:bg-[#323236] text-white'
                    }`}
                  >
                    <span>Compare Models</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/store"
                    className={`text-[13px] font-medium hover:underline ${isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'}`}
                  >
                    Browse Full Store
                  </Link>
                </div>
              </LineReveal>
            </div>
            <div className="lg:col-span-7">
              <div className={`aspect-[16/10] rounded-2xl overflow-hidden ${isDark ? 'bg-[#111114]' : 'bg-[#F5F5F7]'}`}>
                <MediaFrame
                  src={meta.image}
                  alt={meta.eyebrow}
                  className="w-full h-full"
                  loading="eager"
                  theme={meta.theme}
                  fallbackTitle={meta.eyebrow}
                />
              </div>
            </div>
          </div>

          <div className={`mt-14 pt-8 border-t grid grid-cols-1 md:grid-cols-3 gap-8 ${isDark ? 'border-white/10' : 'border-black/10'}`}>
            {meta.highlights.map((h) => (
              <div key={h.title}>
                <h2 className="font-display text-[17px] font-semibold">{h.title}</h2>
                <p className={`mt-1.5 text-[14px] ${isDark ? 'text-white/60' : 'text-[#6E6E73]'}`}>{h.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className={`py-20 ${isDark ? 'bg-[#0B0B0E] border-t border-white/8' : 'bg-[#F5F5F7]'}`}>
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-[28px] font-semibold tracking-tight">
                Available Configurations
              </h2>
              <p className={`text-[13px] mt-1 ${isDark ? 'text-white/55' : 'text-[#6E6E73]'}`}>
                Showing {products.length} {products.length === 1 ? 'model' : 'models'} · Indicative placeholder INR prices
              </p>
            </div>
            <Link to="/contact" className={`text-[13px] font-medium hover:underline ${isDark ? 'text-[#2997FF]' : 'text-[#0071E3]'}`}>
              Request custom build quote
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} variant={isDark ? 'dark' : 'light'} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
