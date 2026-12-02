import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, ExternalLink, MapPin, Navigation, Route, TrainFront } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { CONNECTIVITY_HIGHLIGHTS, type ConnectivityNode } from '../data/propertyData';
import { scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<ConnectivityNode['id'], typeof MapPin> = {
  pune: Compass,
  pcmc: Navigation,
  metro: TrainFront,
  'ring-road': Route,
};

export function ConnectivitySection() {
  const [activeId, setActiveId] = useState<ConnectivityNode['id']>('pune');
  const sectionRef = useRef<HTMLElement>(null);
  const activeNode =
    CONNECTIVITY_HIGHLIGHTS.find((n) => n.id === activeId) ?? CONNECTIVITY_HIGHLIGHTS[0];

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.conn-reveal', {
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

  const hasConfirmedCoords = BRAND_CONFIG.location.coordinates !== null;

  return (
    <section
      id="connectivity"
      ref={sectionRef}
      className="relative bg-[#08291F] text-[#F8F5EA] py-24 sm:py-32 overflow-hidden"
    >
      {/* Subtle Topographic Radial Glow */}
      <div
        className="absolute -top-40 right-0 w-[540px] h-[540px] rounded-full bg-[#123D2C]/55 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          <p className="conn-reveal inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D4B577] mb-4">
            <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
            <span>Location & Connectivity</span>
          </p>
          <h2 className="conn-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-white mb-5">
            Surrounded by Nature. <br className="hidden sm:block" />
            <span className="italic font-normal text-[#D4B577]">Connected to Pune.</span>
          </h2>
          <p className="conn-reveal text-base sm:text-lg text-[#F8F5EA]/75 font-light leading-relaxed max-w-2xl">
            Enjoy the quiet rhythm of green countryside living while keeping Pune, Pimpri-Chinchwad,
            developing Metro corridors, and the Pune Ring Road network within practical reach.
          </p>
        </div>

        {/* Two-Column Interactive Map + Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Interactive Architectural Connectivity Map */}
          <div className="lg:col-span-6 conn-reveal flex flex-col">
            <div className="relative flex-1 min-h-[420px] sm:min-h-[480px] rounded-xl border border-[#B89552]/30 bg-[#123D2C]/55 backdrop-blur-md p-6 sm:p-8 flex flex-col justify-between overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.3)]">
              {/* Background Topographic Contour Rings */}
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="65"
                  fill="none"
                  stroke="#B89552"
                  strokeWidth="0.8"
                  strokeDasharray="3 4"
                />
                <circle cx="200" cy="200" r="120" fill="none" stroke="#8FA58B" strokeWidth="0.7" />
                <circle
                  cx="200"
                  cy="200"
                  r="175"
                  fill="none"
                  stroke="#B89552"
                  strokeWidth="0.6"
                  strokeDasharray="6 6"
                />
                <line x1="200" y1="15" x2="200" y2="385" stroke="#8FA58B" strokeWidth="0.4" />
                <line x1="15" y1="200" x2="385" y2="200" stroke="#8FA58B" strokeWidth="0.4" />
              </svg>

              {/* Top Map Status Bar */}
              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#D4B577]">
                  <span className="w-2 h-2 rounded-full bg-[#B89552] animate-pulse" />
                  <span>Interactive Corridor Map</span>
                </span>
                <span className="text-[11px] text-[#8FA58B] uppercase tracking-[0.16em]">
                  {BRAND_CONFIG.location.regionLabel}
                </span>
              </div>

              {/* Interactive SVG Connection Lines + Nodes */}
              <div className="relative z-10 flex-1 my-4">
                <svg
                  viewBox="0 0 100 100"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  {CONNECTIVITY_HIGHLIGHTS.map((node) => {
                    const isActive = node.id === activeId;
                    return (
                      <line
                        key={node.id}
                        x1="50"
                        y1="50"
                        x2={node.mapPosition.x}
                        y2={node.mapPosition.y}
                        stroke={isActive ? '#D4B577' : '#8FA58B'}
                        strokeOpacity={isActive ? 0.95 : 0.3}
                        strokeWidth={isActive ? 0.65 : 0.35}
                        strokeDasharray={isActive ? 'none' : '1.5 1.5'}
                      />
                    );
                  })}
                </svg>

                {/* Central Gokarna Realty Property Marker */}
                <div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center text-center"
                  title="Gokarna Realty Land Region"
                >
                  <div className="w-12 h-12 rounded-full bg-[#B89552] text-[#08291F] flex items-center justify-center shadow-[0_0_0_8px_rgba(184,149,82,0.18)]">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="mt-2 rounded-md bg-[#08291F]/90 border border-[#B89552]/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8F5EA] whitespace-nowrap">
                    Gokarna Realty
                  </span>
                </div>

                {/* Four Regional Connectivity Markers */}
                {CONNECTIVITY_HIGHLIGHTS.map((node) => {
                  const Icon = ICON_MAP[node.id];
                  const isActive = node.id === activeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setActiveId(node.id)}
                      style={{
                        left: `${node.mapPosition.x}%`,
                        top: `${node.mapPosition.y}%`,
                      }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 group flex flex-col items-center cursor-pointer focus:outline-none`}
                      aria-label={`Inspect ${node.title} connectivity`}
                      aria-pressed={isActive}
                    >
                      <span
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? 'bg-[#F8F5EA] text-[#08291F] border-[#B89552] scale-110 shadow-lg'
                            : 'bg-[#08291F]/85 text-[#D4B577] border-[#B89552]/40 hover:border-[#B89552]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span
                        className={`mt-1.5 rounded px-2 py-0.5 text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap transition-colors ${
                          isActive
                            ? 'bg-[#B89552] text-[#08291F] font-semibold'
                            : 'bg-[#08291F]/80 text-[#F8F5EA]/85'
                        }`}
                      >
                        {node.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Node Readout Footer */}
              <div className="relative z-10 border-t border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#D4B577]">
                    {activeNode.title} · {activeNode.tag}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F8F5EA]/80 mt-0.5">
                    {activeNode.verifiedDistance
                      ? activeNode.verifiedDistance
                      : 'Illustrative regional orientation · Confirmed coordinates & route shared on site visit'}
                  </p>
                </div>

                {hasConfirmedCoords && BRAND_CONFIG.location.googleMapsUrl ? (
                  <a
                    href={BRAND_CONFIG.location.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#B89552]/50 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#D4B577] hover:bg-[#B89552] hover:text-[#08291F] transition-colors shrink-0"
                  >
                    <span>Open Map</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#B89552]/40 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#D4B577] hover:bg-[#B89552] hover:text-[#08291F] transition-colors shrink-0 self-start sm:self-auto"
                  >
                    <span>Request Site Pin</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right: Four Connectivity Highlights */}
          <div className="lg:col-span-6 conn-reveal grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CONNECTIVITY_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICON_MAP[item.id];
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`text-left rounded-xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#123D2C] border-[#B89552] shadow-[0_14px_35px_rgba(0,0,0,0.22)]'
                      : 'bg-[#123D2C]/40 border-white/10 hover:border-[#B89552]/45 hover:bg-[#123D2C]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="w-10 h-10 rounded-lg bg-[#08291F] border border-[#B89552]/35 flex items-center justify-center text-[#D4B577]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-lg text-[#B89552]/70">0{idx + 1}</span>
                    </div>

                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#8FA58B] mb-1">
                      {item.tag}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm font-medium text-[#D4B577] mb-2.5">{item.summary}</p>
                    <p className="text-xs sm:text-[13px] text-[#F8F5EA]/75 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>

                  {item.verifiedDistance && (
                    <p className="mt-4 pt-3 border-t border-white/10 text-xs font-medium text-[#D4B577]">
                      {item.verifiedDistance}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
