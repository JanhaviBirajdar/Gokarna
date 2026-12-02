import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/propertyData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'Aerial Views', 'Greenery & Farms', 'Connectivity'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.gallery-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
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

  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        setLightboxItem(visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (direction: -1 | 1) => {
    if (!lightboxItem) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx = (idx + direction + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#F8F5EA] text-[#123D2C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <p className="gallery-reveal inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89552] mb-4">
              <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
              <span>Nature & Lifestyle Gallery</span>
            </p>
            <h2 className="gallery-reveal font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08] tracking-[-0.015em] text-[#123D2C]">
              Experience the <span className="italic font-normal">Green Side of Life.</span>
            </h2>
          </div>

          <div
            className="gallery-reveal flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter gallery images"
          >
            {CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`px-4 py-2 rounded-md text-xs font-semibold uppercase tracking-[0.12em] border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#123D2C] text-[#F8F5EA] border-[#123D2C]'
                      : 'bg-white/70 text-[#123D2C]/75 border-[#123D2C]/15 hover:border-[#B89552] hover:text-[#123D2C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="gallery-reveal grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {visibleItems.map((item, idx) => {
            const colSpanClass =
              item.aspect === 'wide'
                ? 'md:col-span-7 aspect-[16/10]'
                : item.aspect === 'tall'
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-[5/4]'
                  : idx % 2 === 0
                    ? 'md:col-span-5 aspect-[4/3]'
                    : 'md:col-span-7 aspect-[16/10]';

            return (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden rounded-xl bg-[#08291F] text-left shadow-[0_14px_40px_rgba(8,41,31,0.1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89552] ${colSpanClass}`}
                aria-label={`Open ${item.title} in gallery viewer`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#08291F]/80 via-[#08291F]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-md bg-[#08291F]/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4B577] mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F8F5EA]/80 mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#08291F]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative w-full max-w-5xl flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between text-[#F8F5EA]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4B577]">
                    {lightboxItem.category}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="w-10 h-10 rounded-md border border-white/20 flex items-center justify-center text-white hover:border-[#B89552] hover:text-[#D4B577] transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative rounded-xl overflow-hidden bg-black/40 border border-white/10 aspect-[16/9]">
                <img
                  src={lightboxItem.src}
                  alt={lightboxItem.alt}
                  className="w-full h-full object-contain"
                />

                {visibleItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#08291F]/80 border border-white/20 text-white flex items-center justify-center hover:border-[#B89552] transition-colors cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#08291F]/80 border border-white/20 text-white flex items-center justify-center hover:border-[#B89552] transition-colors cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <p className="text-sm text-[#F8F5EA]/80">{lightboxItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

