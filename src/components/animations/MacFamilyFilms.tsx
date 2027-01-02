import { useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../../data/assets';
import { Link } from '../../hooks/useRouter';
import { getGsap } from '../../utils/gsap';
import { MediaFrame } from '../ui/MediaFrame';
import { CINEMATIC_EASE, LineReveal, WordReveal } from '../ui/MotionPrimitives';

const AIR_FINISHES = [
  { id: 'silver', name: 'Silver', hex: '#D8D9DB', filter: 'none', bg: '#F4F4F6' },
  { id: 'starlight', name: 'Starlight', hex: '#E3D5C1', filter: 'sepia(0.18) brightness(1.02)', bg: '#F6F3EE' },
  { id: 'sky-blue', name: 'Sky Blue', hex: '#B9CADE', filter: 'hue-rotate(190deg) saturate(0.65) brightness(1.02)', bg: '#EEF3F8' },
  { id: 'midnight', name: 'Midnight', hex: '#28303D', filter: 'brightness(0.55) contrast(1.18) saturate(1.1)', bg: '#E7E9EE' },
];

/**
 * ANIMATION 3 — MACBOOK AIR
 * Bright cinematic float with horizontal scrub, 3D banking, background shift
 * between white and soft silver, and interactive finish tone transitions.
 */
export function MacBookAirFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const [finishId, setFinishId] = useState(AIR_FINISHES[0].id);
  const activeFinish = AIR_FINISHES.find((f) => f.id === finishId) || AIR_FINISHES[0];

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.air-float-stage',
        { xPercent: -9, rotateY: -8, rotateZ: -1.2, scale: 0.94 },
        {
          xPercent: 5,
          rotateY: 6,
          rotateZ: 0.8,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.85,
          },
        }
      );

      gsap.fromTo(
        '.air-spec-band',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.air-spec-band',
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-air"
      ref={sectionRef}
      className="relative py-24 sm:py-32 text-[#1D1D1F] transition-colors duration-700 overflow-x-clip"
      style={{
        background: `linear-gradient(180deg, #FFFFFF 0%, ${activeFinish.bg} 55%, #E7E7EC 100%)`,
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-[700px] mx-auto">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#6E6E73] font-medium mb-3">
            MacBook Air
          </p>
          <h2 className="font-display text-[clamp(2.3rem,5.2vw,4.3rem)] font-semibold tracking-[-0.033em] leading-[1.03]">
            <WordReveal text="Lightness. Without Limits." />
          </h2>
          <p className="mt-4 text-[17px] text-[#6E6E73] leading-relaxed">
            Powerful performance in an impossibly thin, fanless aluminum silhouette made to float effortlessly through every day.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {AIR_FINISHES.map((f) => {
              const selected = f.id === finishId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinishId(f.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                      : 'bg-white/80 text-[#1D1D1F]/80 border-black/10 hover:border-black/30'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/15"
                    style={{ backgroundColor: f.hex }}
                  />
                  <span>{f.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 max-w-[1080px] mx-auto [perspective:1400px]">
          <motion.div
            key={activeFinish.id}
            initial={{ opacity: 0.78 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
            className="air-float-stage aspect-[16/9] rounded-2xl overflow-hidden shadow-[0_38px_80px_rgba(0,0,0,0.09)] will-change-transform"
          >
            <MediaFrame
              src={MEDIA_ASSETS.macbookAirLight}
              alt={`MacBook Air floating in ${activeFinish.name} finish`}
              className="w-full h-full"
              filter={activeFinish.filter}
              theme="light"
              fallbackTitle="MacBook Air"
            />
          </motion.div>
          <p className="text-center text-[11px] text-[#6E6E73] mt-3">
            Finish preview tint applied to studio photography ({activeFinish.name}).
          </p>
        </div>

        <div className="air-spec-band mt-12 max-w-[880px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center border-t border-black/10 pt-8">
          <div>
            <div className="font-display text-[26px] font-semibold tabular-nums">1.13 cm</div>
            <div className="text-[12px] text-[#6E6E73] mt-0.5">Silent fanless profile</div>
          </div>
          <div>
            <div className="font-display text-[26px] font-semibold tabular-nums">1.24 kg</div>
            <div className="text-[12px] text-[#6E6E73] mt-0.5">13-inch everyday weight</div>
          </div>
          <div>
            <div className="font-display text-[26px] font-semibold tabular-nums">Up to 18h</div>
            <div className="text-[12px] text-[#6E6E73] mt-0.5">Rated battery playback</div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <Link
            to="/macbook-air"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#323236] text-white text-[13px] font-medium transition-colors"
          >
            <span>Explore MacBook Air</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
          <Link
            to="/products/macbook-air-13-m4"
            className="text-[13px] text-[#0071E3] hover:underline font-medium"
          >
            Configure 13"
          </Link>
        </div>
      </div>
    </section>
  );
}

const IMAC_COLORS = [
  { id: 'blue', name: 'Cobalt Blue', hex: '#4F77B8', bg: '#E7EEF9', filter: 'none' },
  { id: 'silver', name: 'Silver', hex: '#C8CBD0', bg: '#F2F2F5', filter: 'saturate(0.14) brightness(1.03)' },
  { id: 'green', name: 'Sage Green', hex: '#5D8C73', bg: '#E5F0EA', filter: 'hue-rotate(-58deg) saturate(0.75)' },
  { id: 'pink', name: 'Soft Rose', hex: '#C76D7E', bg: '#F7EAEE', filter: 'hue-rotate(115deg) saturate(0.78)' },
  { id: 'purple', name: 'Iris Purple', hex: '#7768AE', bg: '#ECEAF6', filter: 'hue-rotate(42deg) saturate(0.84)' },
];

/**
 * ANIMATION 4 — IMAC
 * Side entrance glide into center frame, dynamic zoom toward the 4.5K display,
 * synchronized background color transition across curated finishes.
 */
export function IMacColorFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedId, setSelectedId] = useState(IMAC_COLORS[0].id);
  const active = IMAC_COLORS.find((c) => c.id === selectedId) || IMAC_COLORS[0];

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.imac-entrance-stage',
        { xPercent: -10, scale: 0.9, rotate: -1.4 },
        {
          xPercent: 0,
          scale: 1.04,
          rotate: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            end: 'center center',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        '.imac-floating-detail',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.imac-details-group',
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-imac"
      ref={sectionRef}
      className="relative py-24 sm:py-32 text-[#1D1D1F] transition-colors duration-700 ease-out overflow-x-clip"
      style={{ backgroundColor: active.bg }}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="imac-entrance-stage will-change-transform">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.72, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
              className="aspect-[16/10] rounded-2xl overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.12)]"
            >
              <MediaFrame
                src={MEDIA_ASSETS.imacStudioDisplay}
                alt={`iMac 24 inch desktop in ${active.name} finish preview`}
                className="w-full h-full"
                filter={active.filter}
                theme="light"
                fallbackTitle="iMac 24"
              />
            </motion.div>
          </div>
          <div className="imac-details-group mt-6 grid grid-cols-3 gap-4">
            {[
              { value: '4.5K', label: '24" Retina display' },
              { value: '11.5 mm', label: 'All-in-one profile' },
              { value: '1 Cable', label: 'Minimal desk setup' },
            ].map((stat) => (
              <div key={stat.label} className="imac-floating-detail pt-3 border-t border-black/12">
                <div className="font-display text-[19px] font-semibold tabular-nums">{stat.value}</div>
                <div className="text-[12px] text-[#424245]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#6E6E73] font-medium mb-3">
            iMac 24"
          </p>
          <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.7rem)] font-semibold tracking-[-0.03em] leading-[1.06]">
            Your Workspace. Reimagined.
          </h2>
          <p className="mt-4 text-[16px] text-[#424245] leading-relaxed">
            Expressive anodized tones wrapped around a crisp 4.5K canvas, studio mics, six-speaker audio, and color-matched peripherals.
          </p>

          <div className="mt-8">
            <p className="text-[12px] text-[#6E6E73] mb-3">
              Selected finish preview: <span className="text-[#1D1D1F] font-medium">{active.name}</span>
            </p>
            <div className="flex items-center gap-3">
              {IMAC_COLORS.map((c) => {
                const selected = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    aria-label={`Select ${c.name} finish`}
                    aria-pressed={selected}
                    className={`w-9 h-9 rounded-full transition-all duration-200 cursor-pointer ${
                      selected ? 'ring-2 ring-offset-2 ring-[#1D1D1F] scale-110' : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-9">
            <Link
              to="/imac"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#1D1D1F] hover:bg-[#323236] text-white text-[13px] font-medium transition-colors"
            >
              <span>Explore iMac</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ANIMATION 5 — MAC MINI
 * Dark dramatic emergence with clip-path aperture mask, diagonal specular
 * metallic light sweep tied to scroll, and progressive performance highlights.
 */
export function MacMiniFilm() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.mini-mask-stage',
        { clipPath: 'inset(16% 12% 16% 12% round 24px)', scale: 0.84, opacity: 0.4 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 20px)',
          scale: 1.04,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end: 'center center',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        '.mini-metallic-sweep',
        { xPercent: -90 },
        {
          xPercent: 120,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-mini"
      ref={sectionRef}
      className="relative bg-[#070709] text-white py-24 sm:py-32 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-[680px] mx-auto">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#2997FF] font-medium mb-3">
            Mac mini
          </p>
          <h2 className="font-display text-[clamp(2.2rem,4.7vw,4rem)] font-semibold tracking-[-0.032em] leading-[1.04]">
            Small Design. Big Possibilities.
          </h2>
          <p className="mt-4 text-[16px] sm:text-[17px] text-white/70 leading-relaxed">
            Engineered to disappear gracefully on your desk while driving multi-display creative, coding, and studio setups.
          </p>
        </div>

        <div className="mt-14 max-w-[960px] mx-auto relative">
          <div className="mini-mask-stage relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#0B0B0E] will-change-transform">
            <MediaFrame
              src={MEDIA_ASSETS.macMiniM4}
              alt="Apple Mac mini (M4, 2024) compact silver aluminum desktop with two front USB-C ports and 3.5mm headphone jack"
              className="w-full h-full"
              filter="saturate(0.68) contrast(1.06)"
              theme="dark"
              fallbackTitle="Mac mini"
            />
            {/* Specular sheen traveling diagonally on scroll */}
            <div
              className="mini-metallic-sweep pointer-events-none absolute inset-y-0 w-1/3 will-change-transform"
              style={{
                background:
                  'linear-gradient(105deg, rgba(255,255,255,0) 0%, rgba(160,210,255,0.18) 50%, rgba(255,255,255,0) 100%)',
              }}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="mt-12 max-w-[780px] mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center border-t border-white/12 pt-8">
          <div>
            <div className="font-display text-[22px] font-semibold tabular-nums">12.7 × 12.7 cm</div>
            <div className="text-[12px] text-white/55 mt-0.5">Ultra-compact footprint</div>
          </div>
          <div>
            <div className="font-display text-[22px] font-semibold">Up to 3 displays</div>
            <div className="text-[12px] text-white/55 mt-0.5">Flexible studio monitors</div>
          </div>
          <div>
            <div className="font-display text-[22px] font-semibold">M4 / M4 Pro</div>
            <div className="text-[12px] text-white/55 mt-0.5">Configurable unified memory</div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/mac-mini"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full border border-white/25 hover:bg-white/10 text-white text-[13px] font-medium transition-colors"
          >
            <span>Explore Mac mini</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/**
 * ANIMATION 6 — MAC STUDIO
 * Depth-layered parallax workstation scene with differential plane motion.
 */
export function MacStudioFilm() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.studio-plane-back',
        { yPercent: 10, scale: 1.08 },
        {
          yPercent: -8,
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        '.studio-plane-front',
        { yPercent: 18 },
        {
          yPercent: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-studio"
      ref={sectionRef}
      className="relative bg-[#111114] text-white py-24 sm:py-32 border-t border-white/8 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <LineReveal>
            <p className="text-[12px] tracking-[0.2em] uppercase text-white/55 font-medium mb-3">
              Mac Studio
            </p>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.7rem)] font-semibold tracking-[-0.03em] leading-[1.06]">
              Power for the Extraordinary.
            </h2>
            <p className="mt-4 text-[16px] text-white/70 leading-relaxed">
              A whisper-quiet desktop workstation engineered for grading suites, 3D rendering, audio mastering, and demanding developer builds.
            </p>
            <div className="mt-7 space-y-2.5 text-[14px] text-white/75 border-t border-white/12 pt-5">
              <p>M2 Max & M2 Ultra unified memory options</p>
              <p>10Gb Ethernet, HDMI, SDXC, and Thunderbolt 4</p>
              <p>Precision micro-perforated dual-blower cooling</p>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/mac-studio"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[13px] font-medium transition-colors"
              >
                <span>Explore Mac Studio</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link to="/mac-pro" className="text-[13px] text-white/65 hover:text-white">
                Explore Mac Pro
              </Link>
            </div>
          </LineReveal>
        </div>

        <div className="lg:col-span-7 relative pb-8">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#0A0A0D] border border-white/10">
            <div className="studio-plane-back w-full h-full will-change-transform">
              <MediaFrame
                src={MEDIA_ASSETS.macStudioPro}
                alt="Brushed anodized aluminum desktop workstation beside dark pro monitor"
                className="w-full h-full"
                theme="dark"
                fallbackTitle="Mac Studio"
              />
            </div>
          </div>

          {/* Floating differential parallax spec panel */}
          <div className="studio-plane-front hidden sm:flex absolute bottom-0 left-6 right-auto bg-[#0B0B0E]/92 backdrop-blur-xl border border-white/14 rounded-xl px-6 py-4 gap-8 shadow-2xl will-change-transform">
            <div>
              <div className="font-mono text-[11px] text-white/50">Network</div>
              <div className="font-display text-[17px] font-semibold mt-0.5">10Gb Ethernet</div>
            </div>
            <div className="border-l border-white/12 pl-6">
              <div className="font-mono text-[11px] text-white/50">Memory Pool</div>
              <div className="font-display text-[17px] font-semibold mt-0.5">Up to 64GB</div>
            </div>
            <div className="border-l border-white/12 pl-6">
              <div className="font-mono text-[11px] text-white/50">Displays</div>
              <div className="font-display text-[17px] font-semibold mt-0.5">5–8 Screens</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
