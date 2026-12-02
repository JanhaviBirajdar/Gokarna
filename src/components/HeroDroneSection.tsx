import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

interface NetworkInfo {
  saveData?: boolean;
}

export function HeroDroneSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLButtonElement>(null);

  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [saveDataMode, setSaveDataMode] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;

    const evaluateMode = () => {
      setIsMobile(mobileQuery.matches);
      setPrefersReducedMotion(motionQuery.matches);
      setSaveDataMode(Boolean(conn?.saveData));
    };

    evaluateMode();
    mobileQuery.addEventListener('change', evaluateMode);
    motionQuery.addEventListener('change', evaluateMode);
    return () => {
      mobileQuery.removeEventListener('change', evaluateMode);
      motionQuery.removeEventListener('change', evaluateMode);
    };
  }, []);

  const showStaticPosterOnly = prefersReducedMotion || saveDataMode || videoFailed;
  const useScrollScrub = !isMobile && !showStaticPosterOnly;

  // Initial subtle entrance animation for headline & CTA buttons
  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-entrance', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, contentRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  // Desktop GSAP ScrollTrigger video scrubbing + editorial copy choreography
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    const caption = captionRef.current;
    const scrollCue = scrollCueRef.current;

    if (!section) return;

    if (!useScrollScrub) {
      if (video && isMobile && !showStaticPosterOnly) {
        video.play().catch(() => {
          // Poster remains cleanly visible if mobile browser defers playback
        });
      }
      return;
    }

    if (!video) return;

    let videoDuration = 0;
    let targetTime = 0;
    let smoothedTime = 0;

    const syncMetadata = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        videoDuration = video.duration;
        // Hold cleanly on the opening frame until scroll begins
        if (window.scrollY < 10 && Math.abs(video.currentTime) > 0.05) {
          video.currentTime = 0;
        }
        setVideoReady(true);
      }
      if (!video.paused) {
        video.pause();
      }
    };

    if (video.readyState >= 1) {
      syncMetadata();
    }

    const onLoadedMetadata = () => syncMetadata();
    const onLoadedData = () => setVideoReady(true);
    const onVideoError = () => setVideoFailed(true);

    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('loadeddata', onLoadedData);
    video.addEventListener('error', onVideoError);

    // GSAP ticker smoothly interpolates video.currentTime without spamming seeks
    const onTick = () => {
      if (videoDuration <= 0 || video.seeking) return;
      const delta = targetTime - smoothedTime;
      if (Math.abs(delta) < 0.006) return;

      smoothedTime += delta * 0.2;
      const clamped = Math.max(0, Math.min(videoDuration - 0.05, smoothedTime));

      if (Math.abs(video.currentTime - clamped) > 0.016) {
        video.currentTime = clamped;
      }
    };

    gsap.ticker.add(onTick);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=160%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const dur = videoDuration || (Number.isFinite(video.duration) ? video.duration : 0);
            if (dur > 0) {
              targetTime = self.progress * Math.max(0.1, dur - 0.06);
            }
          },
        },
      });

      // Keep headline & CTAs visible initially (0 -> 0.25), then fade out smoothly (0.25 -> 0.68)
      if (content) {
        tl.to(
          content,
          {
            opacity: 0,
            y: -18,
            ease: 'power1.inOut',
            duration: 0.43,
          },
          0.25
        );
      }

      if (scrollCue) {
        tl.to(
          scrollCue,
          {
            opacity: 0,
            ease: 'power1.out',
            duration: 0.2,
          },
          0.12
        );
      }

      // Introduce subtle bottom caption ("A little closer to nature.") as headline fades
      if (caption) {
        tl.fromTo(
          caption,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            ease: 'power2.out',
            duration: 0.24,
          },
          0.48
        );
      }
    }, sectionRef);

    return () => {
      gsap.ticker.remove(onTick);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('loadeddata', onLoadedData);
      video.removeEventListener('error', onVideoError);
      ctx.revert();
    };
  }, [useScrollScrub, isMobile, showStaticPosterOnly]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative w-full h-screen min-h-[620px] max-h-[1080px] overflow-hidden bg-[#08291F] text-white"
      aria-label="Gokarna Realty Aerial Hero"
    >
      {/* Poster Image Layer (always present underneath; primary fallback on mobile/slow/error) */}
      <img
        src={BRAND_CONFIG.heroMedia.posterImage}
        alt="Aerial view of lush green farmland and trees surrounding Gokarna Realty"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          videoReady && !showStaticPosterOnly ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Video Layer — strictly object-cover with zero artificial CSS camera motion */}
      {!showStaticPosterOnly && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          poster={BRAND_CONFIG.heroMedia.posterImage}
          muted
          playsInline
          preload="metadata"
          loop={isMobile}
          autoPlay={isMobile}
          onError={() => setVideoFailed(true)}
          aria-hidden="true"
        >
          {BRAND_CONFIG.heroMedia.videoWebm && (
            <source src={BRAND_CONFIG.heroMedia.videoWebm} type="video/webm" />
          )}
          <source src={BRAND_CONFIG.heroMedia.videoMp4} type="video/mp4" />
        </video>
      )}

      {/* Dark Transparent Overlay for Typography Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#08291F]/65 via-[#08291F]/30 to-[#08291F]/80 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#08291F]/65 via-[#08291F]/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Initial Headline & CTAs */}
      <div
        ref={contentRef}
        className="relative z-10 h-full mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col justify-end pb-20 sm:pb-24 lg:pb-28 pt-28"
      >
        <div className="max-w-3xl">
          <p className="hero-entrance inline-flex items-center gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#D4B577] mb-4 sm:mb-5">
            <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
            <span>Gokarna Realty Presents</span>
          </p>

          <h1 className="hero-entrance font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-white mb-5 sm:mb-6">
            Where Nature Meets{' '}
            <span className="italic font-normal text-[#F8F5EA]">Connectivity.</span>
          </h1>

          <p className="hero-entrance text-base sm:text-lg lg:text-xl text-[#F8F5EA]/90 font-light leading-relaxed max-w-2xl mb-8 sm:mb-10">
            Discover a peaceful space surrounded by greenery, with connectivity to Pune and PCMC.
          </p>

          <div className="hero-entrance flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('#our-land')}
              className="group inline-flex items-center gap-3 rounded-md bg-[#B89552] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#08291F] shadow-lg shadow-[#08291F]/30 transition-colors duration-300 hover:bg-[#D4B577] cursor-pointer"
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
              className="inline-flex items-center gap-2.5 rounded-md border border-[#F8F5EA]/45 bg-[#08291F]/35 backdrop-blur-md px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:border-[#B89552] hover:bg-[#08291F]/65 cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4B577]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll-Revealed Bottom Caption (Desktop Scroll Sequence) */}
      {useScrollScrub && (
        <div
          ref={captionRef}
          className="pointer-events-none opacity-0 absolute bottom-14 sm:bottom-16 inset-x-0 z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center gap-4"
        >
          <span className="h-px w-10 bg-[#B89552]" aria-hidden="true" />
          <p className="font-serif italic text-xl sm:text-2xl lg:text-3xl tracking-[0.02em] text-[#F8F5EA]/95">
            A little closer to nature.
          </p>
        </div>
      )}

      {/* Bottom Scroll Indicator */}
      <button
        ref={scrollCueRef}
        type="button"
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/80 hover:text-[#D4B577] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89552] rounded-sm px-2 py-1"
        aria-label="Scroll down to discover Gokarna Realty"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">
          {useScrollScrub ? 'Scroll to Explore' : 'Explore Below'}
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-[#B89552]" aria-hidden="true" />
      </button>
    </section>
  );
}
