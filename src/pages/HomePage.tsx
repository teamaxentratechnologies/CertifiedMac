import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/assets';
import { PRODUCTS } from '../data/products';
import { CUSTOMER_EXPERIENCE_ITEMS, ECOSYSTEM_ITEMS, WHY_CERTIFIED_MAC } from '../data/content';
import { Link, useRouter } from '../hooks/useRouter';
import { MediaFrame } from '../components/ui/MediaFrame';
import { EcosystemArt } from '../components/ui/EcosystemArt';
import { MagneticButton } from '../components/ui/MagneticButton';
import { LineReveal } from '../components/ui/MotionPrimitives';
import { ProductCard } from '../components/products/ProductCard';
import { CinematicHeroFilm } from '../components/animations/CinematicHeroFilm';
import { MacBookProFilm } from '../components/animations/MacBookProFilm';
import { IMacColorFilm, MacBookAirFilm, MacMiniFilm, MacStudioFilm } from '../components/animations/MacFamilyFilms';
import { ChapterProgressNav, HorizontalLineupGallery } from '../components/animations/HorizontalLineupGallery';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const { navigate } = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle ambient zoom on closing cinematic CTA
      gsap.fromTo(
        '.final-cta-bg',
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.12,
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: '.final-cta-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Staggered editorial grid entrance
      gsap.fromTo(
        '.why-mac-item',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.why-mac-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="w-full overflow-x-clip">
      <ChapterProgressNav />

      {/* ANIMATION 1 — PINNED CINEMATIC MACBOOK INTRO */}
      <CinematicHeroFilm />

      {/* ANIMATION 2 — 6-STAGE PINNED MACBOOK PRO STORY */}
      <MacBookProFilm />

      {/* ANIMATION 3 — MACBOOK AIR FLOATING HORIZONTAL GLIDE */}
      <MacBookAirFilm />

      {/* ANIMATION 4 — IMAC COLORFUL ENTRANCE & DISPLAY STAGE */}
      <IMacColorFilm />

      {/* ANIMATION 5 — MAC MINI DARK EMERGENCE & METALLIC SWEEP */}
      <MacMiniFilm />

      {/* ANIMATION 6 — MAC STUDIO DEPTH-LAYERED WORKSTATION */}
      <MacStudioFilm />

      {/* HORIZONTAL SCROLLING PRODUCT GALLERY REEL */}
      <HorizontalLineupGallery />

      {/* WHY CERTIFIED MAC */}
      <section className="bg-white text-[#1D1D1F] py-24 sm:py-32">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="max-w-[680px]">
            <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium mb-3">
              Our Approach
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.3rem)] font-semibold tracking-[-0.03em] leading-[1.08]">
              More Than Just a Mac.
            </h2>
            <p className="mt-4 text-[16px] text-[#6E6E73] leading-relaxed">
              Clear guidance, honest hardware specs, and a calm purchasing process focused entirely on helping you pick the right configuration.
            </p>
          </div>

          <div className="why-mac-grid mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 border-t border-black/10 pt-12">
            {WHY_CERTIFIED_MAC.map((item) => (
              <div key={item.title} className="why-mac-item">
                <div className="font-mono text-[12px] text-[#0071E3] mb-2">{item.index}</div>
                <h3 className="font-display text-[20px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2.5 text-[14px] text-[#6E6E73] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPLORE THE ECOSYSTEM */}
      <section className="bg-[#F5F5F7] text-[#1D1D1F] py-24 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium mb-2">
                Connected Experience
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-tight">
                Explore the Ecosystem.
              </h2>
            </div>
            <Link to="/accessories" className="inline-flex items-center gap-1 text-[14px] font-medium text-[#0071E3] hover:underline">
              <span>View Accessories</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {ECOSYSTEM_ITEMS.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className={`group rounded-2xl overflow-hidden flex flex-col border transition-transform duration-300 hover:-translate-y-1 ${
                  item.theme === 'dark'
                    ? 'bg-[#0C0C0F] text-white border-white/10'
                    : 'bg-white text-[#1D1D1F] border-black/[0.06]'
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                    <EcosystemArt artType={item.artType} />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-display text-[17px] font-semibold tracking-tight">{item.name}</h3>
                  <p className={`text-[12px] mt-0.5 ${item.theme === 'dark' ? 'text-white/55' : 'text-[#6E6E73]'}`}>
                    {item.tagline}
                  </p>
                  <p className={`text-[13px] mt-2.5 leading-relaxed flex-1 ${item.theme === 'dark' ? 'text-white/70' : 'text-[#424245]'}`}>
                    {item.description}
                  </p>
                  <span className={`mt-4 inline-flex items-center gap-1 text-[12px] font-medium ${item.theme === 'dark' ? 'text-[#2997FF]' : 'text-[#0071E3]'}`}>
                    <span>Explore</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OFFERS AND FEATURED PRODUCTS */}
      <section className="bg-white text-[#1D1D1F] py-24 sm:py-32">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#6E6E73] font-medium mb-2">
                Featured Lineup
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-tight">
                Find Your Perfect Mac.
              </h2>
              <p className="text-[13px] text-[#6E6E73] mt-2">
                Prices below are editable indicative INR placeholders for storefront preview.
              </p>
            </div>
            <div className="flex items-center gap-5 text-[14px] font-medium">
              <Link to="/compare" className="text-[#1D1D1F]/75 hover:text-[#1D1D1F]">
                Compare Mac
              </Link>
              <Link to="/store" className="inline-flex items-center gap-1 text-[#0071E3] hover:underline">
                <span>View All</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER EXPERIENCE */}
      <section className="bg-[#F5F5F7] text-[#1D1D1F] py-24 sm:py-28 border-t border-black/5">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.6rem)] font-semibold tracking-[-0.03em] mb-12">
            Designed Around How You Buy.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-black/10 pt-10">
            {CUSTOMER_EXPERIENCE_ITEMS.map((item) => (
              <div key={item.title} className="flex flex-col">
                <h3 className="font-display text-[18px] font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2.5 text-[14px] text-[#6E6E73] leading-relaxed flex-1">
                  {item.description}
                </p>
                <Link
                  to={item.href}
                  className="mt-5 inline-flex items-center gap-1 text-[13px] font-medium text-[#0071E3] hover:underline"
                >
                  <span>{item.cta}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CINEMATIC CTA */}
      <section className="final-cta-section relative min-h-[78vh] bg-[#070709] text-white flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 final-cta-bg will-change-transform">
          <MediaFrame
            src={MEDIA_ASSETS.macbookProShowcase}
            alt="MacBook Pro dark atmospheric backdrop"
            className="w-full h-full opacity-55"
            theme="dark"
            fallbackTitle="CERTIFIED MAC"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/65 to-[#070709]/85" />
        </div>

        <div className="relative z-10 max-w-[760px] mx-auto px-6 text-center py-20">
          <LineReveal>
            <h2 className="font-display text-[clamp(2.3rem,5vw,4.2rem)] font-semibold tracking-[-0.032em] leading-[1.06] text-metallic">
              Your Next Chapter Starts Here.
            </h2>
            <p className="mt-4 text-[17px] sm:text-[19px] text-white/70">
              Discover the Mac that’s made for you.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton
                type="button"
                onClick={() => navigate('/mac')}
                className="px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors"
              >
                Explore All Mac
              </MagneticButton>
              <MagneticButton
                type="button"
                onClick={() => navigate('/contact')}
                className="px-6 py-3 rounded-full border border-white/25 hover:bg-white/10 text-white text-[14px] font-medium transition-colors"
              >
                Contact Us
              </MagneticButton>
            </div>
          </LineReveal>
        </div>
      </section>
    </div>
  );
}
