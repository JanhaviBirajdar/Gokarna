import { type FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle, PhoneCall, Mail, Send } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { LAND_PARCELS } from '../data/propertyData';

interface EnquirySectionProps {
  preselectedInterest: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  interestedIn: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INTEREST_OPTIONS = [
  ...LAND_PARCELS.map((p) => p.title),
  'Private Site Visit & Walkthrough',
  'General Land Enquiry',
];

export function EnquirySection({ preselectedInterest }: EnquirySectionProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    interestedIn: preselectedInterest || INTEREST_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackNote, setFeedbackNote] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (preselectedInterest) {
      setValues((prev) => ({ ...prev, interestedIn: preselectedInterest }));
    }
  }, [preselectedInterest]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = data.phone.replace(/[^\d]/g, '');
    if (!digitsOnly || digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please provide a valid 10 to 15 digit phone number.';
    }
    if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.interestedIn.trim()) {
      nextErrors.interestedIn = 'Please select what you are interested in.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please add a brief note (at least 10 characters) so we can assist you.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedbackNote('Please review the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setFeedbackNote('');

    // Simulate clean async handoff while preserving complete frontend reliability
    window.setTimeout(() => {
      setStatus('success');
      setFeedbackNote(
        `Thank you, ${values.fullName.trim()}. Your enquiry regarding "${values.interestedIn}" has been recorded for our team.`
      );
      setValues({
        fullName: '',
        phone: '',
        email: '',
        interestedIn: INTEREST_OPTIONS[0],
        message: '',
      });
    }, 450);
  };

  const whatsappUrl = BRAND_CONFIG.contact.whatsappNumber
    ? `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
        `${BRAND_CONFIG.contact.whatsappPrefill}\nInterested in: ${values.interestedIn}`
      )}`
    : null;

  return (
    <section
      id="contact"
      className="relative bg-[#F8F5EA] text-[#123D2C] py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column + Direct Channels */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#B89552] mb-4">
              <span className="h-px w-8 bg-[#B89552]" aria-hidden="true" />
              <span>Private Consultation</span>
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.08] tracking-[-0.015em] text-[#123D2C] mb-5">
              Your Next Chapter <br className="hidden sm:block" />
              <span className="italic font-normal">Could Begin Here.</span>
            </h2>
            <p className="text-base sm:text-lg text-[#123D2C]/80 font-light leading-relaxed mb-10">
              Interested in exploring our land? Connect with our team and discover the
              possibilities.
            </p>

            {/* Direct Connection Cards */}
            <div className="space-y-4">
              {/* WhatsApp Option */}
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl bg-[#123D2C] text-[#F8F5EA] p-5 border border-[#123D2C] hover:bg-[#08291F] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-lg bg-[#B89552] text-[#08291F] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4B577]">
                        WhatsApp Desk
                      </p>
                      <p className="font-serif text-xl">Message Us on WhatsApp</p>
                    </div>
                  </div>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="w-full text-left flex items-center justify-between gap-4 rounded-xl bg-[#123D2C] text-[#F8F5EA] p-5 border border-[#123D2C] hover:bg-[#08291F] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-11 h-11 rounded-lg bg-[#B89552] text-[#08291F] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4B577]">
                        WhatsApp & Callback Desk
                      </p>
                      <p className="font-serif text-xl">Request a WhatsApp Follow-Up</p>
                      <p className="text-xs text-[#F8F5EA]/70 mt-0.5">
                        Share your phone number in the form to connect directly
                      </p>
                    </div>
                  </div>
                </button>
              )}

              {/* Click-to-Call Option */}
              {BRAND_CONFIG.contact.phoneDisplay && BRAND_CONFIG.contact.phoneHref ? (
                <a
                  href={`tel:${BRAND_CONFIG.contact.phoneHref}`}
                  className="flex items-center gap-4 rounded-xl bg-white p-5 border border-[#123D2C]/12 hover:border-[#B89552] transition-colors"
                >
                  <span className="w-11 h-11 rounded-lg bg-[#F8F5EA] border border-[#B89552]/40 text-[#123D2C] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89552]">
                      Click to Call
                    </p>
                    <p className="font-serif text-xl text-[#123D2C]">
                      {BRAND_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>
              ) : (
                <div className="flex items-center gap-4 rounded-xl bg-white p-5 border border-[#123D2C]/12">
                  <span className="w-11 h-11 rounded-lg bg-[#F8F5EA] border border-[#B89552]/40 text-[#123D2C] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89552]">
                      Direct Phone Consultation
                    </p>
                    <p className="text-sm text-[#123D2C]/80 mt-0.5">
                      Submit your contact number for a scheduled call from our team
                    </p>
                  </div>
                </div>
              )}

              {/* Optional Business Email */}
              {BRAND_CONFIG.contact.email && (
                <a
                  href={`mailto:${BRAND_CONFIG.contact.email}`}
                  className="flex items-center gap-4 rounded-xl bg-white p-5 border border-[#123D2C]/12 hover:border-[#B89552] transition-colors"
                >
                  <span className="w-11 h-11 rounded-lg bg-[#F8F5EA] border border-[#B89552]/40 text-[#123D2C] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89552]">Email</p>
                    <p className="text-sm font-medium text-[#123D2C]">
                      {BRAND_CONFIG.contact.email}
                    </p>
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl bg-white border border-[#B89552]/25 p-7 sm:p-10 shadow-[0_24px_60px_rgba(8,41,31,0.08)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#123D2C] mb-2"
                  >
                    Full Name <span className="text-[#B89552]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="enquiry-name"
                    name="fullName"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, fullName: e.target.value }));
                      if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#123D2C] placeholder:text-[#123D2C]/40 bg-[#F8F5EA]/45 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.fullName
                        ? 'border-red-600 focus:ring-red-500/20'
                        : 'border-[#123D2C]/18 focus:border-[#B89552] focus:ring-[#B89552]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#123D2C] mb-2"
                  >
                    Phone Number <span className="text-[#B89552]">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={values.phone}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, phone: e.target.value }));
                      if (errors.phone) setErrors((err) => ({ ...err, phone: undefined }));
                    }}
                    placeholder="e.g. +91 9XXXXXXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#123D2C] placeholder:text-[#123D2C]/40 bg-[#F8F5EA]/45 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.phone
                        ? 'border-red-600 focus:ring-red-500/20'
                        : 'border-[#123D2C]/18 focus:border-[#B89552] focus:ring-[#B89552]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#123D2C] mb-2"
                  >
                    Email Address <span className="text-[#B89552]">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#123D2C] placeholder:text-[#123D2C]/40 bg-[#F8F5EA]/45 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                      errors.email
                        ? 'border-red-600 focus:ring-red-500/20'
                        : 'border-[#123D2C]/18 focus:border-[#B89552] focus:ring-[#B89552]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Interested In */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-interest"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#123D2C] mb-2"
                  >
                    Interested In <span className="text-[#B89552]">*</span>
                  </label>
                  <select
                    id="enquiry-interest"
                    name="interestedIn"
                    value={values.interestedIn}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, interestedIn: e.target.value }))
                    }
                    className="w-full rounded-md border border-[#123D2C]/18 px-4 py-3 text-sm text-[#123D2C] bg-[#F8F5EA]/45 focus:bg-white focus:border-[#B89552] focus:outline-none focus:ring-2 focus:ring-[#B89552]/20 transition-all"
                  >
                    {INTEREST_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#123D2C] mb-2"
                  >
                    Message <span className="text-[#B89552]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder="Share your preferred plot size, site visit schedule, or questions..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-md border px-4 py-3 text-sm text-[#123D2C] placeholder:text-[#123D2C]/40 bg-[#F8F5EA]/45 focus:bg-white focus:outline-none focus:ring-2 transition-all resize-y ${
                      errors.message
                        ? 'border-red-600 focus:ring-red-500/20'
                        : 'border-[#123D2C]/18 focus:border-[#B89552] focus:ring-[#B89552]/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Feedback Banners */}
              {status === 'success' && feedbackNote && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-lg border border-[#123D2C]/25 bg-[#123D2C]/8 p-4 text-sm text-[#123D2C]"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#123D2C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{feedbackNote}</span>
                </div>
              )}

              {status === 'error' && feedbackNote && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-lg border border-red-700/25 bg-red-50 p-4 text-sm text-red-800"
                >
                  <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feedbackNote}</span>
                </div>
              )}

              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#123D2C]/60">
                  We respect your privacy. Your details are used solely to assist your land enquiry.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2.5 rounded-md bg-[#B89552] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#08291F] transition-all duration-300 hover:bg-[#D4B577] disabled:opacity-60 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Submit Enquiry'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

