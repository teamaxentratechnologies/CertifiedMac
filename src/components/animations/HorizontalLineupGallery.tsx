import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { formatINR } from '../../utils/format';
import { Link } from '../../hooks/useRouter';
import { smoothScrollTo } from '../../hooks/useSmoothScroll';
import { getGsap } from '../../utils/gsap';
import { MediaFrame } from '../ui/MediaFrame';

/**
 * HORIZONTAL SCROLLING PRODUCT GALLERY
 * Pinned horizontal film strip on desktop with live progress rail; native
 * smooth touch-snap horizontal scrolling on tablet/mobile.
 */
export function HorizontalLineupGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const macs = PRODUCTS.filter((p) => p.category !== 'accessories');

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !trackRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current!;
        const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

        const tween = gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${Math.round(getScrollAmount() * 0.9)}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to('.horiz-progress-bar', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${Math.round(getScrollAmount() * 0.9)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        // Subtle counter-parallax inside each gallery frame
        gsap.utils.toArray<HTMLElement>('.horiz-card-img').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -5 },
            {
              xPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-gallery"
      ref={sectionRef}
      className="relative bg-[#070709] text-white py-20 lg:py-0 lg:h-[100svh] flex flex-col justify-center overflow-hidden border-t border-white/8"
    >
      <div className="max-w-[1280px] mx-auto w-full px-6 lg:px-8 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#2997FF] font-medium mb-2">
            Interactive Reel
          </p>
          <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-[-0.03em] leading-tight">
            The Complete Mac Family.
          </h2>
        </div>
        <Link
          to="/compare"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
        >
          <span>Compare Side by Side</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Scroll Track */}
      <div className="w-full overflow-x-auto lg:overflow-visible px-6 lg:px-0">
        <div
          ref={trackRef}
          className="flex gap-6 lg:pl-[max(2rem,calc((100vw-1280px)/2+2rem))] pr-12 w-max lg:w-max snap-x snap-mandatory lg:snap-none will-change-transform"
        >
          {macs.map((product) => (
            <Link
              key={product.id}
              to={`/products/${product.slug}`}
              className="group snap-start shrink-0 w-[300px] sm:w-[340px] lg:w-[390px] bg-[#111114] border border-white/10 hover:border-white/25 rounded-2xl overflow-hidden flex flex-col transition-colors duration-300"
            >
              <div className="aspect-[16/11] overflow-hidden bg-[#0A0A0D]">
                <div className="horiz-card-img w-[112%] h-full -ml-[6%] will-change-transform">
                  <MediaFrame
                    src={product.cardImage}
                    alt={product.name}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 420px"
                    theme={product.surfaceTheme}
                    fallbackTitle={product.name}
                  />
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-[11px] text-white/50">
                  {product.categoryLabel} · {product.specs.chip}
                </div>
                <h3 className="mt-1 font-display text-[22px] font-semibold tracking-tight group-hover:text-[#2997FF] transition-colors">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-[13px] text-white/65 leading-relaxed line-clamp-2">
                  {product.tagline}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10">
                  <div>
                    <span className="font-mono text-[14px] tabular-nums">{formatINR(product.basePriceINR)}</span>
                    <span className="block text-[10px] text-white/40">Indicative INR</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#2997FF]">
                    <span>Explore</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop horizontal progress rail */}
      <div className="hidden lg:block max-w-[1280px] mx-auto w-full px-8 mt-10">
        <div className="h-[1.5px] w-full bg-white/12 rounded-full overflow-hidden">
          <div className="horiz-progress-bar h-full w-full bg-[#2997FF] origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
}

const CHAPTERS: { id: string; label: string; theme: 'dark' | 'light' }[] = [
  { id: '#chapter-intro', label: 'Intro', theme: 'dark' },
  { id: '#chapter-pro', label: 'Pro', theme: 'dark' },
  { id: '#chapter-air', label: 'Air', theme: 'light' },
  { id: '#chapter-imac', label: 'iMac', theme: 'light' },
  { id: '#chapter-mini', label: 'Mini', theme: 'dark' },
  { id: '#chapter-studio', label: 'Studio', theme: 'dark' },
  { id: '#chapter-gallery', label: 'Reel', theme: 'dark' },
];

/**
 * Right-edge chapter jump ticks with automatic dark/light contrast adaptation.
 */
export function ChapterProgressNav() {
  const [activeId, setActiveId] = useState('#chapter-intro');

  useLayoutEffect(() => {
    const observers: IntersectionObserver[] = [];
    CHAPTERS.forEach((chapter) => {
      const el = document.querySelector(chapter.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveId(chapter.id);
          });
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const activeTheme = CHAPTERS.find((c) => c.id === activeId)?.theme ?? 'dark';
  const isLightSurface = activeTheme === 'light';

  return (
    <nav
      aria-label="Homepage chapters"
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 pointer-events-auto"
    >
      {CHAPTERS.map((c) => {
        const active = activeId === c.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => smoothScrollTo(c.id)}
            aria-label={`Jump to ${c.label} chapter`}
            aria-current={active ? 'location' : undefined}
            className="group flex items-center gap-2 cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
          >
            <span
              className={`text-[10px] tracking-[0.08em] uppercase transition-all duration-200 px-2 py-0.5 rounded backdrop-blur-md ${
                isLightSurface
                  ? 'bg-white/80 text-[#1D1D1F] border border-black/10'
                  : 'bg-black/60 text-white border border-white/10'
              } ${
                active
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-90 group-focus-visible:opacity-100'
              }`}
            >
              {c.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                active
                  ? isLightSurface
                    ? 'w-6 bg-[#0071E3]'
                    : 'w-6 bg-[#2997FF]'
                  : isLightSurface
                    ? 'w-3 bg-[#1D1D1F]/35 group-hover:bg-[#1D1D1F]/75'
                    : 'w-3 bg-white/40 group-hover:bg-white/85'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
