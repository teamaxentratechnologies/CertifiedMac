import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../../data/assets';
import { Link } from '../../hooks/useRouter';
import { smoothScrollTo } from '../../hooks/useSmoothScroll';
import { getGsap } from '../../utils/gsap';
import { MediaFrame } from '../ui/MediaFrame';

interface ProStage {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  /** Target normalized scroll progress [0..1] when tab is selected on desktop */
  seekProgress: number;
}

const PRO_STAGES: ProStage[] = [
  {
    index: '01',
    eyebrow: 'Closed Silhouette',
    title: 'Carved from a single block of aluminum.',
    description: 'Low-profile anodized Space Black finish engineered to resist fingerprints and hold clean studio reflections.',
    metric: '1.55 cm',
    metricLabel: '14-inch enclosure profile',
    seekProgress: 0.04,
  },
  {
    index: '02',
    eyebrow: 'The Reveal',
    title: 'Power Meets Possibility.',
    description: 'Opens cleanly into a balanced mobile studio for developers, filmmakers, photographers, and designers.',
    metric: '14" & 16"',
    metricLabel: 'Pro chassis sizes',
    seekProgress: 0.24,
  },
  {
    index: '03',
    eyebrow: 'Liquid Retina XDR',
    title: 'Deep blacks. Brilliant specular detail.',
    description: 'Mini-LED backlighting paired with ProMotion adaptive 120Hz refresh delivers smooth timelines and faithful contrast.',
    metric: '1600 nits',
    metricLabel: 'Peak HDR brightness',
    seekProgress: 0.42,
  },
  {
    index: '04',
    eyebrow: 'Apple Silicon',
    title: 'M4, M4 Pro, and M4 Max options.',
    description: 'High-bandwidth unified memory sits directly alongside CPU and GPU cores for rapid compiles and multi-stream edits.',
    metric: 'Up to 48GB',
    metricLabel: 'Catalogue memory ceiling',
    seekProgress: 0.58,
  },
  {
    index: '05',
    eyebrow: 'Ports & Tactile Deck',
    title: 'Direct studio I/O. Zero clutter.',
    description: 'Three Thunderbolt ports, full-size HDMI, SDXC card slot, MagSafe 3 charging, and a calm backlit keyboard deck.',
    metric: '24 hrs',
    metricLabel: 'Rated video playback',
    seekProgress: 0.74,
  },
  {
    index: '06',
    eyebrow: 'Ready For Work',
    title: 'Built for your most ambitious day.',
    description: 'Explore configurations side-by-side or tailor memory and storage directly to your daily applications.',
    metric: 'Space Black',
    metricLabel: '& Silver finishes',
    seekProgress: 0.96,
  },
];

/**
 * ANIMATION 2 — MACBOOK PRO 6-STAGE CINEMATIC PRODUCT STORY
 * Pinned camera choreography transitions from closed dramatic silhouette to
 * open reveal, XDR display push-in, silicon stage, ports/keyboard macro pan,
 * and final hero pullback. Stage tabs bidirectionally seek the pinned timeline.
 */
export function MacBookProFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const stRef = useRef<{ start: number; end: number } | null>(null);
  const activeStageRef = useRef(0);
  const [activeStage, setActiveStage] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: 0.65,
            anticipatePin: 1,
            onRefresh: (self) => {
              stRef.current = { start: self.start, end: self.end };
            },
            onUpdate: (self) => {
              stRef.current = { start: self.start, end: self.end };
              const idx = Math.min(
                PRO_STAGES.length - 1,
                Math.floor(self.progress * PRO_STAGES.length)
              );
              if (idx !== activeStageRef.current) {
                activeStageRef.current = idx;
                setActiveStage(idx);
              }
            },
          },
        });

        stRef.current = tl.scrollTrigger
          ? { start: tl.scrollTrigger.start, end: tl.scrollTrigger.end }
          : null;

        // Stage 1 -> 2: Crossfade closed silhouette into open basalt studio shot
        tl.fromTo(
          '.pro-img-closed',
          { opacity: 1, scale: 0.9, rotateX: 8 },
          { opacity: 0, scale: 1.05, rotateX: 0, duration: 0.18, ease: 'power2.inOut' },
          0.08
        )
          .fromTo(
            '.pro-img-open',
            { opacity: 0, scale: 0.88, clipPath: 'inset(14% 8% 14% 8% round 20px)' },
            { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 20px)', duration: 0.2, ease: 'power2.out' },
            0.1
          )
          // Stage 3: Camera pushes into Liquid Retina XDR display
          .to(
            '.pro-img-open',
            { scale: 1.44, xPercent: 10, yPercent: 12, duration: 0.22, ease: 'power2.inOut' },
            0.3
          )
          // Stage 4: Subtle silicon aura glow during performance beat
          .fromTo(
            '.pro-silicon-glow',
            { opacity: 0, scale: 0.7 },
            { opacity: 0.6, scale: 1.22, duration: 0.16, ease: 'power2.out' },
            0.48
          )
          .to('.pro-silicon-glow', { opacity: 0.12, duration: 0.14 }, 0.64)
          // Stage 5: Macro camera pan down to ports & keyboard edge
          .to(
            '.pro-img-open',
            { scale: 1.62, xPercent: 22, yPercent: -17, duration: 0.22, ease: 'power2.inOut' },
            0.62
          )
          // Stage 6: Pull back cleanly into full product hero
          .to(
            '.pro-img-open',
            { scale: 1, xPercent: 0, yPercent: 0, duration: 0.18, ease: 'power2.out' },
            0.84
          )
          .to('.pro-film-rail', { scaleX: 1, duration: 1, ease: 'none' }, 0);
      });

      mm.add('(max-width: 1023px)', () => {
        stRef.current = null;
      });
    }, sectionRef);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSelectStage = (idx: number) => {
    activeStageRef.current = idx;
    setActiveStage(idx);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!prefersReduced && isDesktop && stRef.current) {
      const { start, end } = stRef.current;
      const targetY = start + (end - start) * PRO_STAGES[idx].seekProgress;
      smoothScrollTo(targetY);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectStage((idx + 1) % PRO_STAGES.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectStage((idx - 1 + PRO_STAGES.length) % PRO_STAGES.length);
    }
  };

  const current = PRO_STAGES[activeStage];

  return (
    <section
      id="chapter-pro"
      ref={sectionRef}
      className="relative min-h-[100svh] bg-[#0B0B0E] text-white flex items-center py-20 lg:py-0 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto w-full px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Story Narrative Column */}
        <div className="lg:col-span-5 z-10 flex flex-col">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#2997FF] font-medium mb-3">
            MacBook Pro · Chapter {current.index} of 06
          </p>

          <div
            role="tabpanel"
            aria-label={`MacBook Pro stage ${current.index}: ${current.eyebrow}`}
            className="min-h-[180px] sm:min-h-[195px]"
          >
            <p className="text-[13px] text-white/55 mb-2">{current.eyebrow}</p>
            <h2 className="font-display text-[clamp(2rem,3.9vw,3.35rem)] font-semibold tracking-[-0.03em] leading-[1.06] transition-opacity duration-300">
              {current.title}
            </h2>
            <p className="mt-4 text-[15px] sm:text-[16px] text-white/70 leading-relaxed max-w-[440px]">
              {current.description}
            </p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/12 flex items-baseline gap-3">
            <span className="font-display text-[30px] sm:text-[34px] font-semibold tabular-nums text-white">
              {current.metric}
            </span>
            <span className="text-[13px] text-white/55">{current.metricLabel}</span>
          </div>

          {/* Interactive 6-stage stepper synced to ScrollTrigger */}
          <div
            className="mt-6 grid grid-cols-6 gap-2"
            role="tablist"
            aria-label="MacBook Pro story stages"
          >
            {PRO_STAGES.map((stage, i) => (
              <button
                key={stage.index}
                type="button"
                role="tab"
                aria-selected={activeStage === i}
                aria-label={`Stage ${stage.index}: ${stage.eyebrow}`}
                onClick={() => handleSelectStage(i)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className="group text-left py-2 cursor-pointer"
              >
                <div
                  className={`h-[2px] w-full rounded-full transition-colors duration-300 ${
                    i <= activeStage ? 'bg-[#2997FF]' : 'bg-white/18 group-hover:bg-white/40'
                  }`}
                />
                <span
                  className={`block mt-1.5 font-mono text-[10px] ${
                    i === activeStage ? 'text-white' : 'text-white/45'
                  }`}
                >
                  {stage.index}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/macbook-pro"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#070709] hover:bg-white/90 text-[13px] font-medium transition-colors"
            >
              <span>Explore MacBook Pro</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              to="/products/macbook-pro-14-m4"
              className="text-[13px] text-[#2997FF] hover:underline font-medium"
            >
              Configure 14"
            </Link>
          </div>
        </div>

        {/* Camera Stage Column */}
        <div className="lg:col-span-7 [perspective:1400px]">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0F1014] border border-white/10">
            {/* Ambient silicon energy bloom (Stage 4) */}
            <div
              className="pro-silicon-glow pointer-events-none absolute inset-0 opacity-0 z-20"
              style={{
                background:
                  'radial-gradient(circle at 46% 52%, rgba(41,151,255,0.34) 0%, rgba(120,160,255,0.08) 42%, transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Closed / Silhouette Layer (Stage 1) */}
            <div className="pro-img-closed absolute inset-0 will-change-transform z-10 lg:block hidden">
              <MediaFrame
                src={MEDIA_ASSETS.heroMacbookDark}
                alt="MacBook Pro dark silhouette rim-lit profile"
                className="w-full h-full"
                filter="brightness(0.84) contrast(1.14)"
                sizes="(max-width: 1024px) 100vw, 60vw"
                theme="dark"
                fallbackTitle="MacBook Pro"
              />
            </div>

            {/* Open Showcase Layer (Stages 2–6 camera pan/zoom) */}
            <div className="pro-img-open absolute inset-0 will-change-transform">
              <MediaFrame
                src={MEDIA_ASSETS.macbookProShowcase}
                alt="MacBook Pro open space black chassis resting on basalt plinth"
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 60vw"
                theme="dark"
                fallbackTitle="MacBook Pro"
              />
            </div>

            {/* Subtle edge framing scrim */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#0B0B0E]/45 via-transparent to-transparent pointer-events-none z-20" />
          </div>

          <div className="hidden lg:block mt-4 h-[1.5px] w-full bg-white/10 rounded-full overflow-hidden">
            <div className="pro-film-rail h-full w-full bg-[#2997FF] origin-left scale-x-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
