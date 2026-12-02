/**
 * Central Brand & Business Configuration for Gokarna Realty.
 *
 * Replace `null` fields with verified business details as they are finalized.
 * Official logo asset: drop your logo file at `public/brand/gokarna-logo.png`
 * (or update `logoSrc` below to match your file name/format).
 */

export interface BrandConfig {
  brandName: string;
  tagline: string;
  footerTagline: string;
  /** Optional path to the official logo inside `/public` (or drop your logo in `src/assets/brand/`). */
  logoSrc: string | null;
  /** Optional alternate light-background logo if separate from primary logo. */
  logoLightSrc: string | null;
  heroMedia: {
    videoMp4: string;
    videoWebm: string | null;
    posterImage: string;
  };
  contact: {
    /** Display phone number e.g. "+91 98XXX XXXXX". Leave null until confirmed. */
    phoneDisplay: string | null;
    /** Raw E.164 or dialable string e.g. "+9198XXXXXXXX". Leave null until confirmed. */
    phoneHref: string | null;
    /** WhatsApp number without "+" or spaces e.g. "9198XXXXXXXX". Leave null until confirmed. */
    whatsappNumber: string | null;
    /** Default pre-filled WhatsApp enquiry message. */
    whatsappPrefill: string;
    /** Business email address. Leave null until confirmed. */
    email: string | null;
    /** Confirmed office or site visit desk address. Leave null until confirmed. */
    officeLocation: string | null;
  };
  social: {
    instagram: string | null;
    linkedin: string | null;
    youtube: string | null;
  };
  location: {
    regionLabel: string;
    /** Confirmed coordinates [lat, lng] when supplied. */
    coordinates: { lat: number; lng: number } | null;
    /** Optional Google Maps share URL once confirmed. */
    googleMapsUrl: string | null;
  };
}

export const BRAND_CONFIG: BrandConfig = {
  brandName: 'Gokarna Realty',
  tagline: 'Live Close to Nature. Stay Connected to Everything.',
  footerTagline: 'Bridging Greenery & Connectivity.',
  logoSrc: null,
  logoLightSrc: null,
  heroMedia: {
    videoMp4: '/videos/gokarna-hero.mp4',
    videoWebm: null,
    posterImage: '/images/gokarna-poster.webp',
  },
  contact: {
    phoneDisplay: null,
    phoneHref: null,
    whatsappNumber: null,
    whatsappPrefill:
      'Hello Gokarna Realty team, I would like to learn more about your land parcels near Pune and PCMC.',
    email: null,
    officeLocation: null,
  },
  social: {
    instagram: null,
    linkedin: null,
    youtube: null,
  },
  location: {
    regionLabel: 'Pune & PCMC Green Belt',
    coordinates: null,
    googleMapsUrl: null,
  },
};
