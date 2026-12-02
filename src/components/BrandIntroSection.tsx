import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_PILLARS } from '../data/propertyData';

gsap.registerPlugin(ScrollTrigger);

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.intro-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current.querySelector('img'),
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#F8F5EA] text-[#123D2C] py-24 sm:py-32 lg:py-36 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Narrative */}
          <div className="lg:col-span-6">
            <p className="intro-reveal inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89552] mb-5">
              <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
              <span>A Different Way of Living</span>
            </p>

            <h2 className="intro-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#123D2C] mb-7">
              More Than Land. <br className="hidden sm:block" />
              <span className="italic font-normal text-[#08291F]">A Better Way of Life.</span>
            </h2>

            <p className="intro-reveal text-base sm:text-lg text-[#123D2C]/80 leading-relaxed font-light mb-10 max-w-xl">
              Imagine waking up surrounded by greenery, enjoying the calm of nature, and still being
              connected to the city’s everyday conveniences. Gokarna Realty brings together the
              beauty of natural surroundings and the possibilities of growing infrastructure.
            </p>

            {/* Three Editorial Pillars */}
            <div className="intro-reveal border-t border-[#123D2C]/12 divide-y divide-[#123D2C]/12">
              {BRAND_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 sm:py-6 grid grid-cols-12 gap-4 items-baseline group"
                >
                  <span className="col-span-2 sm:col-span-2 font-serif text-xl sm:text-2xl text-[#B89552] font-medium">
                    {pillar.number}
                  </span>
                  <div className="col-span-10 sm:col-span-10">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#123D2C] mb-1 group-hover:text-[#08291F] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#123D2C]/75 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Large Landscape Composition */}
          <div className="lg:col-span-6 intro-reveal">
            <div className="relative">
              {/* Subtle Gold Architectural Frame Accent */}
              <div
                className="hidden sm:block absolute -top-5 -right-5 w-2/3 h-2/3 border border-[#B89552]/35 rounded-xl pointer-events-none"
                aria-hidden="true"
              />

              <div
                ref={imageWrapRef}
                className="relative overflow-hidden rounded-xl shadow-[0_24px_60px_rgba(8,41,31,0.14)] aspect-[4/3] sm:aspect-[5/4] bg-[#08291F]"
              >
                <img
                  src="/media/home.jpg"
                  alt="Countryside sanctuary surrounded by lush green slopes and mature orchard trees"
                  loading="lazy"
                  className="w-full h-full object-cover will-change-transform"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#08291F]/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
                  <div className="bg-[#08291F]/75 backdrop-blur-md border border-[#B89552]/30 rounded-lg px-4 py-3 text-[#F8F5EA]">
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#D4B577] mb-0.5">
                      Brand Philosophy
                    </p>
                    <p className="font-serif text-base sm:text-lg italic">
                      Live Close to Nature. Stay Connected to Everything.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

