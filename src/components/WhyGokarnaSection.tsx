import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Handshake, Sun, Trees } from 'lucide-react';
import { WHY_GOKARNA_FEATURES, type WhyFeature } from '../data/propertyData';

gsap.registerPlugin(ScrollTrigger);

const FEATURE_ICONS: Record<WhyFeature['iconName'], typeof Trees> = {
  trees: Trees,
  compass: Compass,
  sun: Sun,
  handshake: Handshake,
};

export function WhyGokarnaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.why-card', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="why-gokarna"
      ref={sectionRef}
      className="relative bg-white text-[#123D2C] py-24 sm:py-32 border-y border-[#123D2C]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89552] mb-4">
            <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
            <span>Why Gokarna Realty</span>
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#123D2C]">
            A Thoughtful Choice for Your{' '}
            <span className="italic font-normal">Next Chapter.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_GOKARNA_FEATURES.map((feature, idx) => {
            const Icon = FEATURE_ICONS[feature.iconName];
            return (
              <article
                key={feature.id}
                className="why-card group relative rounded-xl bg-[#F8F5EA]/70 border border-[#123D2C]/12 p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:bg-[#F8F5EA] hover:border-[#B89552]/60 hover:shadow-[0_18px_40px_rgba(8,41,31,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <span className="w-11 h-11 rounded-lg bg-[#123D2C] text-[#D4B577] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#08291F]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-serif text-xl text-[#B89552]/80">0{idx + 1}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-[#123D2C] leading-snug mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#123D2C]/75 leading-relaxed">{feature.description}</p>
                </div>

                <div
                  className="mt-8 h-px w-10 bg-[#B89552]/50 transition-all duration-300 group-hover:w-full group-hover:bg-[#B89552]"
                  aria-hidden="true"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

