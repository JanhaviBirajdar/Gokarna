import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, MapPin, Maximize2, Tag } from 'lucide-react';
import { LAND_PARCELS, type LandParcel } from '../data/propertyData';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

interface LandShowcaseSectionProps {
  onEnquireParcel: (parcelTitle: string) => void;
}

export function LandShowcaseSection({ onEnquireParcel }: LandShowcaseSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const activeParcel: LandParcel = LAND_PARCELS[activeIndex];

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.land-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleEnquiryClick = () => {
    onEnquireParcel(activeParcel.title);
    scrollToSection('#contact');
  };

  return (
    <section
      id="our-land"
      ref={sectionRef}
      className="relative bg-white text-[#123D2C] py-24 sm:py-32 border-y border-[#123D2C]/8"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div className="max-w-2xl">
            <p className="land-reveal inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89552] mb-4">
              <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
              <span>Explore the Property</span>
            </p>
            <h2 className="land-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#123D2C]">
              Find Your Space in <span className="italic font-normal">Nature.</span>
            </h2>
          </div>

          {/* Parcel Selector Tabs */}
          {LAND_PARCELS.length > 1 && (
            <div
              className="land-reveal inline-flex flex-wrap gap-2 bg-[#F8F5EA] p-1.5 rounded-lg border border-[#123D2C]/10 self-start md:self-auto"
              role="tablist"
              aria-label="Select land showcase view"
            >
              {LAND_PARCELS.map((parcel, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={parcel.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.12em] transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#123D2C] text-[#F8F5EA] shadow-sm'
                        : 'text-[#123D2C]/70 hover:text-[#123D2C]'
                    }`}
                  >
                    0{idx + 1} · {parcel.title.split(' ')[0]} {parcel.title.split(' ')[1]}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Asymmetric Editorial Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Asymmetric Imagery Pair */}
          <div className="lg:col-span-7 land-reveal">
            <div className="grid grid-cols-12 gap-4 sm:gap-6 items-end">
              {/* Primary Large Aerial Image */}
              <div className="col-span-12 sm:col-span-8 relative overflow-hidden rounded-xl bg-[#08291F] aspect-[4/3] shadow-[0_20px_50px_rgba(8,41,31,0.12)] group">
                <img
                  key={activeParcel.primaryImage}
                  src={activeParcel.primaryImage}
                  alt={activeParcel.primaryAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-md bg-[#08291F]/80 backdrop-blur-md border border-[#B89552]/35 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F8F5EA]">
                  <span>Aerial Perspective</span>
                </div>
                {activeParcel.availabilityStatus && (
                  <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-md bg-[#B89552] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#08291F]">
                    <span>{activeParcel.availabilityStatus}</span>
                  </div>
                )}
              </div>

              {/* Secondary Ground / Corridor Image */}
              <div className="col-span-12 sm:col-span-4 relative overflow-hidden rounded-xl bg-[#08291F] aspect-[4/3] sm:aspect-[3/4] shadow-[0_16px_40px_rgba(8,41,31,0.1)] group">
                <img
                  key={activeParcel.secondaryImage}
                  src={activeParcel.secondaryImage}
                  alt={activeParcel.secondaryAlt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08291F]/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 right-3 text-[11px] uppercase tracking-[0.18em] text-[#F8F5EA]/90">
                  Surrounding Landscape
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Specification & Enquiry Panel */}
          <div className="lg:col-span-5 land-reveal">
            <div className="bg-[#F8F5EA] border border-[#B89552]/25 rounded-xl p-7 sm:p-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89552] mb-2">
                {activeParcel.subtitle}
              </p>
              <h3 className="font-serif text-3xl sm:text-[2.1rem] font-medium text-[#123D2C] leading-tight mb-4">
                {activeParcel.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#123D2C]/80 leading-relaxed mb-7">
                {activeParcel.description}
              </p>

              {/* Editable Structured Property Specs */}
              <div className="space-y-3.5 border-y border-[#123D2C]/12 py-5 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B89552] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#123D2C]/55">
                      Location
                    </p>
                    <p className="text-sm font-medium text-[#123D2C]">{activeParcel.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Maximize2
                    className="w-4 h-4 text-[#B89552] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#123D2C]/55">
                      Plot Size & Parcel Dimensions
                    </p>
                    <p className="text-sm font-medium text-[#123D2C]">
                      {activeParcel.plotSize ?? 'Shared on private consultation & site walkthrough'}
                    </p>
                  </div>
                </div>

                {activeParcel.pricing && (
                  <div className="flex items-start gap-3">
                    <Tag className="w-4 h-4 text-[#B89552] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#123D2C]/55">
                        Pricing
                      </p>
                      <p className="text-sm font-medium text-[#123D2C]">{activeParcel.pricing}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Key Highlights */}
              <ul className="space-y-2.5 mb-8">
                {activeParcel.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#123D2C]/85">
                    <Check
                      className="w-4 h-4 text-[#B89552] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-md bg-[#123D2C] px-6 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#F8F5EA] transition-all duration-300 hover:bg-[#08291F] border border-[#123D2C] shadow-md shadow-[#08291F]/10 cursor-pointer"
              >
                <span>Interested in This Land?</span>
                <ArrowUpRight className="w-4 h-4 text-[#D4B577]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
