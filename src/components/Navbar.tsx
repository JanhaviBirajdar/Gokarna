import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { scrollToSection } from '../utils/scroll';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Land', href: '#our-land' },
  { label: 'Location & Connectivity', href: '#connectivity' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F8F5EA]/95 backdrop-blur-md text-[#123D2C] border-b border-[#B89552]/25 shadow-[0_8px_30px_rgba(8,41,31,0.06)] py-3.5'
            : 'bg-gradient-to-b from-[#08291F]/70 via-[#08291F]/30 to-transparent text-white py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B89552] rounded-sm"
            aria-label="Gokarna Realty Home"
          >
            <BrandLogo variant={scrolled ? 'dark' : 'light'} />
          </a>

          <nav className="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`editorial-link text-[13px] font-medium tracking-[0.06em] uppercase transition-colors duration-300 ${
                  scrolled
                    ? 'text-[#123D2C]/85 hover:text-[#123D2C]'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#contact');
              }}
              className={`hidden sm:inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-300 ${
                scrolled
                  ? 'bg-[#123D2C] text-[#F8F5EA] hover:bg-[#08291F] border border-[#123D2C]'
                  : 'bg-[#B89552] text-[#08291F] hover:bg-[#D4B577] border border-[#B89552]'
              }`}
            >
              <span>Enquire Now</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border transition-colors ${
                scrolled
                  ? 'border-[#123D2C]/20 text-[#123D2C] hover:bg-[#123D2C]/5'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#08291F] text-[#F8F5EA] flex flex-col justify-between px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <nav className="flex flex-col gap-5" aria-label="Mobile Primary">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="group flex items-baseline justify-between border-b border-white/10 pb-4 font-serif text-3xl text-[#F8F5EA] hover:text-[#B89552] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-[#B89552]/70">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-4">
              <p className="text-xs uppercase tracking-[0.24em] text-[#8FA58B]">
                Live Close to Nature. Stay Connected to Everything.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#contact');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#B89552] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#08291F]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
