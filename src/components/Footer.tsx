import { MessageCircle, ArrowUpRight, Instagram, Linkedin, Youtube } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { scrollToSection } from '../utils/scroll';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Land', href: '#our-land' },
  { label: 'Location & Connectivity', href: '#connectivity' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = BRAND_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        BRAND_CONFIG.contact.whatsappPrefill
      )}`
    : null;

  const scrollTo = (href: string) => {
    scrollToSection(href);
  };

  return (
    <footer className="bg-[#08291F] text-[#F8F5EA] border-t border-[#B89552]/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="inline-block mb-5"
              aria-label="Gokarna Realty Home"
            >
              <BrandLogo variant="light" />
            </a>
            <p className="font-serif text-xl italic text-[#D4B577] mb-3">
              {BRAND_CONFIG.footerTagline}
            </p>
            <p className="text-sm text-[#F8F5EA]/70 leading-relaxed max-w-sm">
              Gokarna Realty offers thoughtfully situated land parcels surrounded by natural
              greenery and farmland while maintaining access to Pune, PCMC, Metro infrastructure,
              and the expanding Ring Road network.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B89552] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm text-[#F8F5EA]/75 hover:text-[#D4B577] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B89552] mb-5">
              Connect With Us
            </h3>
            <div className="space-y-3 text-sm text-[#F8F5EA]/75 mb-6">
              <p>{BRAND_CONFIG.location.regionLabel}</p>
              {BRAND_CONFIG.contact.officeLocation && <p>{BRAND_CONFIG.contact.officeLocation}</p>}
              {BRAND_CONFIG.contact.phoneDisplay && BRAND_CONFIG.contact.phoneHref && (
                <p>
                  <a
                    href={`tel:${BRAND_CONFIG.contact.phoneHref}`}
                    className="hover:text-[#D4B577] transition-colors"
                  >
                    {BRAND_CONFIG.contact.phoneDisplay}
                  </a>
                </p>
              )}
              {BRAND_CONFIG.contact.email && (
                <p>
                  <a
                    href={`mailto:${BRAND_CONFIG.contact.email}`}
                    className="hover:text-[#D4B577] transition-colors"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#B89552] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#08291F] hover:bg-[#D4B577] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="inline-flex items-center gap-2 rounded-md border border-[#B89552]/50 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#D4B577] hover:bg-[#B89552] hover:text-[#08291F] transition-colors"
                >
                  <span>Enquire Online</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}

              {/* Social Links */}
              <div className="flex items-center gap-2">
                {BRAND_CONFIG.social.instagram && (
                  <a
                    href={BRAND_CONFIG.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Gokarna Realty on Instagram"
                    className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-[#F8F5EA]/75 hover:border-[#B89552] hover:text-[#D4B577] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {BRAND_CONFIG.social.linkedin && (
                  <a
                    href={BRAND_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Gokarna Realty on LinkedIn"
                    className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-[#F8F5EA]/75 hover:border-[#B89552] hover:text-[#D4B577] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {BRAND_CONFIG.social.youtube && (
                  <a
                    href={BRAND_CONFIG.social.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Gokarna Realty on YouTube"
                    className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-[#F8F5EA]/75 hover:border-[#B89552] hover:text-[#D4B577] transition-colors"
                  >
                    <Youtube className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8FA58B]">
          <p>© {year} Gokarna Realty. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#B89552]/80">
            Live Close to Nature · Stay Connected to Everything
          </p>
        </div>
      </div>
    </footer>
  );
}
