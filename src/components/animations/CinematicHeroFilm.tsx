import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { MEDIA_ASSETS, OPTIONAL_VIDEO_ASSETS } from '../../data/assets';
import { useRouter } from '../../hooks/useRouter';
import { smoothScrollTo } from '../../hooks/useSmoothScroll';
import { getGsap } from '../../utils/gsap';
import { MediaFrame } from '../ui/MediaFrame';
import { MagneticButton } from '../ui/MagneticButton';

/**
 * ANIMATION 1 — MACBOOK CINEMATIC INTRO
 * Full-screen pinned GSAP film with scrubbed 3D camera push-in, emerging rim
 * light, metallic sheen sweep, 3 sequential headline beats, and optional
 * licensed MP4 video backdrop slot.
 */
export function CinematicHeroFilm() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [videoError, setVideoError] = useState(false);

  const showVideo = Boolean(OPTIONAL_VIDEO_ASSETS.heroLoopMp4) && !videoError;

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop pinned multi-beat opening film (tightened to +=140%)
      mm.add('(min-width: 1024px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
          },
        });

        tl.fromTo(
          '.hero-device-stage',
          { scale: 0.84, rotateX: 14, rotateY: -4, yPercent: 5, opacity: 0.6 },
          { scale: 1.04, rotateX: 2, rotateY: 0, yPercent: 0, opacity: 1, duration: 0.36, ease: 'power2.out' },
          0
        )
          .fromTo(
            '.hero-veil',
            { opacity: 0.65 },
            { opacity: 0.14, duration: 0.36, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.hero-light-sweep',
            { xPercent: -60, opacity: 0 },
            { xPercent: 85, opacity: 0.5, duration: 0.5, ease: 'power1.inOut' },
            0.1
          )
          .fromTo(
            '.hero-beat-1',
            { opacity: 1, yPercent: 0 },
            { opacity: 0, yPercent: -24, duration: 0.22, ease: 'power2.in' },
            0.14
          )
          .fromTo(
            '.hero-beat-2',
            { opacity: 0, yPercent: 24 },
            { opacity: 1, yPercent: 0, duration: 0.2, ease: 'power2.out' },
            0.34
          )
          .to(
            '.hero-beat-2',
            { opacity: 0, yPercent: -22, duration: 0.18, ease: 'power2.in' },
            0.6
          )
          .to(
            '.hero-device-stage',
            { scale: 1.22, rotateX: -5, rotateY: 2.5, yPercent: -3, duration: 0.42, ease: 'power2.inOut' },
            0.36
          )
          .fromTo(
            '.hero-ambient-ring',
            { scale: 0.65, opacity: 0.2 },
            { scale: 1.4, opacity: 0.52, duration: 0.48, ease: 'power1.out' },
            0.35
          )
          .fromTo(
            '.hero-beat-3',
            { opacity: 0, yPercent: 22, scale: 0.96 },
            { opacity: 1, yPercent: 0, scale: 1, duration: 0.2, ease: 'power2.out' },
            0.74
          )
          .to(
            '.hero-device-stage',
            { scale: 1.42, opacity: 0.35, duration: 0.22, ease: 'power2.in' },
            0.8
          )
          .to('.hero-progress-fill', { scaleX: 1, duration: 1, ease: 'none' }, 0);
      });

      // Tablet & Mobile adapted light parallax
      mm.add('(max-width: 1023px)', () => {
        gsap.set('.hero-beat-2, .hero-beat-3', { display: 'none' });
        gsap.to('.hero-device-stage', {
          scale: 1.08,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-intro"
      ref={sectionRef}
      className="relative h-[100svh] min-h-[600px] bg-[#070709] text-white overflow-hidden flex flex-col justify-between [perspective:1600px]"
    >
      {/* Dynamic studio ambient lighting */}
      <div
        className="hero-ambient-ring pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[78vw] max-w-[1100px] h-[52vh] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(41,151,255,0.18) 0%, rgba(160,175,205,0.08) 42%, rgba(7,7,9,0) 74%)',
        }}
        aria-hidden="true"
      />

      {/* Device stage */}
      <div className="hero-device-stage absolute inset-0 will-change-transform [transform-style:preserve-3d]">
        {showVideo ? (
          <video
            src={OPTIONAL_VIDEO_ASSETS.heroLoopMp4!}
            poster={OPTIONAL_VIDEO_ASSETS.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <MediaFrame
            src={MEDIA_ASSETS.heroMacbookDark}
            alt="MacBook floating in deep obsidian studio environment"
            className="w-full h-full"
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            theme="dark"
            fallbackTitle="CERTIFIED MAC"
          />
        )}
        <div className="hero-veil absolute inset-0 bg-[#070709]/45 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/85 via-transparent to-[#070709]/92 pointer-events-none" />

        {/* Metallic specular light sweep */}
        <div
          className="hero-light-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 opacity-0 will-change-transform"
          style={{
            background:
              'linear-gradient(108deg, rgba(255,255,255,0) 20%, rgba(215,230,255,0.16) 50%, rgba(255,255,255,0) 80%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Beat 1 — Opening Hero Headline */}
      <div className="hero-beat-1 relative z-10 max-w-[920px] mx-auto px-6 text-center pt-20 sm:pt-28 will-change-transform">
        <p className="text-[12px] tracking-[0.22em] uppercase text-white/65 font-medium mb-4">
          Certified Mac
        </p>
        <h1 className="font-display text-[clamp(2.4rem,6.4vw,5.4rem)] font-semibold tracking-[-0.036em] leading-[1.02] text-metallic">
          Meet Your Next Mac.
        </h1>
        <p className="mt-5 text-[15px] sm:text-[19px] text-white/75 max-w-[540px] mx-auto leading-relaxed">
          Powerful performance. Beautiful design. An experience beyond expectations.
        </p>
        <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <MagneticButton
            type="button"
            onClick={() => navigate('/mac')}
            className="px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-[14px] font-medium transition-colors"
          >
            Explore Mac
          </MagneticButton>
          <MagneticButton
            type="button"
            onClick={() => navigate('/store')}
            className="px-6 py-3 rounded-full border border-white/25 hover:border-white/55 hover:bg-white/10 text-white text-[14px] font-medium transition-colors"
          >
            Shop Now
          </MagneticButton>
        </div>
      </div>

      {/* Beat 2 — Mid-Scroll Emergence Copy (Desktop pinned only) */}
      <div className="hero-beat-2 pointer-events-none hidden lg:flex absolute inset-0 z-10 items-center justify-center text-center px-6 opacity-0 will-change-transform">
        <div className="max-w-[780px]">
          <p className="text-[12px] tracking-[0.2em] uppercase text-[#2997FF] mb-3">
            Unibody Craft
          </p>
          <h2 className="font-display text-[clamp(2.6rem,5.2vw,4.6rem)] font-semibold tracking-[-0.034em] leading-[1.04]">
            Precision milled. Quietly relentless.
          </h2>
          <p className="mt-4 text-[18px] text-white/70 max-w-[520px] mx-auto">
            Sculpted aluminum architecture engineered around cool efficiency and calm focus.
          </p>
        </div>
      </div>

      {/* Beat 3 — Exit Handoff Copy (Desktop pinned only) */}
      <div className="hero-beat-3 pointer-events-none hidden lg:flex absolute inset-0 z-10 items-center justify-center text-center px-6 opacity-0 will-change-transform">
        <div className="max-w-[720px]">
          <p className="text-[12px] tracking-[0.2em] uppercase text-white/55 mb-3">
            Next Chapter
          </p>
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.4rem)] font-semibold tracking-[-0.032em] leading-[1.05] text-metallic">
            Step into MacBook Pro.
          </h2>
        </div>
      </div>

      {/* Bottom cue & chapter progress rail */}
      <div className="relative z-10 pb-7 sm:pb-8 px-6 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={() => smoothScrollTo('#chapter-pro')}
          className="group inline-flex flex-col items-center gap-1.5 text-white/60 hover:text-white transition-colors cursor-pointer"
        >
          <span className="text-[11px] tracking-[0.16em] uppercase">Scroll to watch</span>
          <ChevronDown className="w-4 h-4 opacity-75 transition-transform duration-300 group-hover:translate-y-0.5" />
        </button>
        <div className="hidden lg:block w-48 h-[1.5px] bg-white/15 rounded-full overflow-hidden">
          <div className="hero-progress-fill w-full h-full bg-[#2997FF] origin-left scale-x-0" />
        </div>
      </div>
    </section>
  );
}
