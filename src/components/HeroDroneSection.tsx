import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, PhoneCall } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

export function HeroDroneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateMode = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsMobileOrReduced(mobileQuery.matches || motionQuery.matches);
    };

    evaluateMode();
    mobileQuery.addEventListener('change', evaluateMode);
    motionQuery.addEventListener('change', evaluateMode);
    return () => {
      mobileQuery.removeEventListener('change', evaluateMode);
      motionQuery.removeEventListener('change', evaluateMode);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    if (!section || !video) return;

    // On mobile or reduced motion, skip GSAP scroll-scrub pinning for smooth native UX.
    if (isMobileOrReduced) {
      if (!prefersReducedMotion) {
        video.play().catch(() => {
          // Autoplay may be deferred on low-power mode; poster remains cleanly visible.
        });
      }
      return;
    }

    let targetTime = 0;
    let currentSmoothTime = 0;
    let rafId: number | null = null;
    let videoDuration = 0;
    let isCleanedUp = false;

    const primeVideoForScrub = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        videoDuration = video.duration;
        setVideoReady(true);
      }
      // Pause after priming so ScrollTrigger exclusively controls currentTime
      if (!video.paused) {
        video.pause();
      }
    };

    if (video.readyState >= 1) {
      primeVideoForScrub();
    }

    const onLoadedMetadata = () => {
      primeVideoForScrub();
    };

    const onCanPlay = () => {
      setVideoReady(true);
      if (video.duration && Number.isFinite(video.duration)) {
        videoDuration = video.duration;
      }
    };

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('canplay', onCanPlay);

    // Smooth rAF loop interpolates video.currentTime toward scroll target without stalling seeks
    const tick = () => {
      if (isCleanedUp) return;
      if (videoDuration > 0 && !video.seeking) {
        const diff = targetTime - currentSmoothTime;
        if (Math.abs(diff) > 0.008) {
          currentSmoothTime += diff * 0.22;
          const clamped = Math.max(0, Math.min(videoDuration - 0.05, currentSmoothTime));
          if (Math.abs(video.currentTime - clamped) > 0.01) {
            video.currentTime = clamped;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;
            setScrubProgress(progress);
            const dur = videoDuration || video.duration || 0;
            if (dur > 0 && Number.isFinite(dur)) {
              targetTime = progress * Math.max(0.1, dur - 0.08);
            }
          },
        },
      });

      if (content) {
        tl.to(
          content,
          {
            y: -28,
            opacity: 0.92,
            ease: 'none',
            duration: 1,
          },
          0
        );
      }
    }, sectionRef);

    return () => {
      isCleanedUp = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('canplay', onCanPlay);
      ctx.revert();
    };
  }, [isMobileOrReduced, prefersReducedMotion]);

  const flightStageLabel =
    scrubProgress < 0.34
      ? '01 · Vast Green Fields'
      : scrubProgress < 0.68
        ? '02 · Groves & Approach Roads'
        : '03 · Connected Countryside';

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-[#08291F] text-white"
      aria-label="Gokarna Realty Aerial Hero"
    >
      {/* Poster Fallback Layer */}
      <img
        src={BRAND_CONFIG.heroMedia.posterImage}
        alt="Aerial view of green agricultural fields and natural trees surrounding Gokarna Realty land"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
          videoReady && !prefersReducedMotion ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Scroll-Scrubbed / Looping Drone Video Layer */}
      {!prefersReducedMotion && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
          poster={BRAND_CONFIG.heroMedia.posterImage}
          muted
          playsInline
          preload="auto"
          loop={isMobileOrReduced}
          autoPlay={isMobileOrReduced}
          aria-hidden="true"
        >
          {BRAND_CONFIG.heroMedia.videoWebm && (
            <source src={BRAND_CONFIG.heroMedia.videoWebm} type="video/webm" />
          )}
          <source src={BRAND_CONFIG.heroMedia.videoMp4} type="video/mp4" />
        </video>
      )}

      {/* Editorial Multi-Stop Gradient Overlay for Typography Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#08291F]/65 via-[#08291F]/30 to-[#08291F]/80 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#08291F]/65 via-[#08291F]/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero Foreground Content */}
      <div
        ref={contentRef}
        className="relative z-10 h-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-20 sm:pb-24 lg:pb-28 pt-28"
      >
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B577] mb-4 sm:mb-5">
            <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
            <span>Gokarna Realty Presents</span>
          </p>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-white mb-5 sm:mb-6">
            Where Nature Meets{' '}
            <span className="italic font-normal text-[#F8F5EA]">Connectivity.</span>
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#F8F5EA]/90 font-light leading-relaxed max-w-2xl mb-8 sm:mb-10">
            Discover a peaceful piece of land surrounded by greenery, thoughtfully located to keep
            you connected to the opportunities of Pune and PCMC.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('#our-land')}
              className="group inline-flex items-center gap-3 rounded-md bg-[#B89552] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#08291F] shadow-lg shadow-[#08291F]/30 transition-all duration-300 hover:bg-[#D4B577] cursor-pointer"
            >
              <span>Explore Our Land</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center gap-2.5 rounded-md border border-[#F8F5EA]/40 bg-[#08291F]/35 backdrop-blur-md px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#B89552] hover:bg-[#08291F]/65 cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#D4B577]" aria-hidden="true" />
              <span>Talk to Our Team</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Aerial Scrub Indicator */}
      {!isMobileOrReduced && (
        <div
          className="hidden md:flex absolute right-8 lg:right-12 bottom-24 z-10 flex-col items-end gap-3 text-right"
          aria-hidden="true"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#F8F5EA]/75">
            {flightStageLabel}
          </span>
          <div className="w-32 h-[2px] bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#B89552] transition-[width] duration-75"
              style={{ width: `${Math.max(8, Math.round(scrubProgress * 100))}%` }}
            />
          </div>
          <span className="text-[10px] tracking-[0.2em] text-[#D4B577]/80 uppercase">
            Live Close to Nature
          </span>
        </div>
      )}

      {/* Bottom Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/80 hover:text-[#D4B577] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89552] rounded-sm px-2 py-1"
        aria-label="Scroll down to discover Gokarna Realty"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">
          {isMobileOrReduced ? 'Explore Below' : 'Scroll to Explore'}
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#B89552]" aria-hidden="true" />
      </button>
    </section>
  );
}
