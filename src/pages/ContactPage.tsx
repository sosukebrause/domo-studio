import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { CONTACT_INFO, EXPERT_DESTINATIONS, IMAGES } from '../data/siteContent';

const INQUIRY_TYPES = [
  'Custom Japan Journey',
  'Pre-Planned Multi-Day Journey',
  'Artisan & Brand Communications',
  'Education Abroad Program',
  'Ground Partner / Media',
] as const;

const TRAVEL_WINDOWS = [
  'Spring (Mar – May)',
  'Summer (Jun – Aug)',
  'Autumn (Sep – Nov)',
  'Winter Snow & Onsen (Dec – Feb)',
  'Flexible / Undecided',
] as const;

const PARTY_SIZES = [
  '1–2 Travelers',
  '3–4 Travelers',
  '5–8 Private Group',
  '9+ Educational / Corporate',
] as const;

interface ContactPageProps {
  prefilledJourney?: string | null;
  prefilledDestination?: string | null;
  onClearPrefill?: () => void;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactPage({
  prefilledJourney,
  prefilledDestination,
  onClearPrefill,
}: ContactPageProps) {
  const [inquiryType, setInquiryType] = useState<string>(
    prefilledJourney ? 'Pre-Planned Multi-Day Journey' : 'Custom Japan Journey'
  );
  const [selectedJourney, setSelectedJourney] = useState<string>(prefilledJourney || '');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [travelWindow, setTravelWindow] = useState<string>('Autumn (Sep – Nov)');
  const [partySize, setPartySize] = useState<string>('1–2 Travelers');
  const [selectedRegions, setSelectedRegions] = useState<string[]>(
    prefilledDestination ? [prefilledDestination] : []
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    inquiryType: string;
    regions: string[];
    journey: string;
  } | null>(null);

  useEffect(() => {
    if (prefilledJourney) {
      setInquiryType('Pre-Planned Multi-Day Journey');
      setSelectedJourney(prefilledJourney);
    }
    if (prefilledDestination) {
      setSelectedRegions((prev) =>
        prev.includes(prefilledDestination) ? prev : [...prev, prefilledDestination]
      );
    }
  }, [prefilledJourney, prefilledDestination]);

  const toggleRegion = (regionName: string) => {
    setSelectedRegions((prev) =>
      prev.includes(regionName)
        ? prev.filter((item) => item !== regionName)
        : [...prev, regionName]
    );
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your full name.';
    }
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message =
        'Please share a brief note about your travel dates, interests, or project (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedSummary({
      name: name.trim(),
      email: email.trim(),
      inquiryType,
      regions: selectedRegions,
      journey: selectedJourney,
    });
    onClearPrefill?.();
  };

  const resetForm = () => {
    setSubmittedSummary(null);
    setName('');
    setEmail('');
    setPhone('');
    setSelectedJourney('');
    setSelectedRegions([]);
    setMessage('');
    setErrors({});
  };

  const regionOptions = [
    ...EXPERT_DESTINATIONS.map((d) => d.name),
    'Oita / Kyushu',
    'Other Regions',
  ];

  return (
    <div>
      {/* Visual Hero Header */}
      <PageHeroBanner
        kicker="Contact Us"
        title="Good Things Start With Simple Conversations"
        description="Planning a trip to Japan, inquiring about a multi-day journey, or looking for a ground partner for your guests or creative enterprise? Tell us a little about what you have in mind."
        image={IMAGES.tokyoJimbocho}
        imageAlt="Muted twilight view of a quiet historic street in Jimbocho, Tokyo"
        pattern="shippo"
        tone="indigo"
      />

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Details & Offices */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52]">
                  Direct Reach
                </p>
                <p className="text-sm text-[#2E2C28] mt-1.5 leading-relaxed">
                  {CONTACT_INFO.responsePledge}
                </p>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#EAE4D9]">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-[#1D3557] hover:text-[#A63A2B] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="flex items-center gap-3 text-sm font-medium text-[#1D3557] hover:text-[#A63A2B] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="space-y-5">
              <h2 className="font-serif text-2xl font-medium text-[#1A1917]">
                Our Studios
              </h2>
              <div className="space-y-4">
                {CONTACT_INFO.offices.map((office) => (
                  <div
                    key={office.city}
                    className="border-b border-[#E4DED3] pb-4 last:border-b-0 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1A1917]">
                      <MapPin className="w-4 h-4 text-[#A63A2B]" />
                      <span>{office.city}</span>
                    </div>
                    <p className="text-xs font-medium text-[#1D3557]">{office.role}</p>
                    <p className="text-xs text-[#5E5A52] leading-relaxed">
                      {office.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Updated Interactive Inquiry Form */}
          <div className="lg:col-span-8">
            {submittedSummary ? (
              <div className="bg-white border border-[#DED8CC] rounded-xl p-8 sm:p-10 space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#1D3557] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#1D3557]">
                      Inquiry Received
                    </p>
                    <h2 className="font-serif text-3xl font-medium text-[#1A1917]">
                      Thank you, {submittedSummary.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#2E2C28] leading-relaxed">
                  Your message has been logged for our Tokyo and Los Angeles team. We
                  will follow up at{' '}
                  <span className="font-medium text-[#1A1917]">
                    {submittedSummary.email}
                  </span>{' '}
                  within two business days.
                </p>

                <dl className="bg-[#F7F4EE] border border-[#E4DED3] rounded-lg p-5 space-y-2.5 text-xs">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="text-[#5E5A52]">Inquiry Focus</dt>
                    <dd className="font-medium text-[#1A1917]">
                      {submittedSummary.inquiryType}
                    </dd>
                  </div>
                  {submittedSummary.journey && (
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#5E5A52]">Selected Journey</dt>
                      <dd className="font-medium text-[#1A1917]">
                        {submittedSummary.journey}
                      </dd>
                    </div>
                  )}
                  {submittedSummary.regions.length > 0 && (
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#5E5A52]">Regions of Interest</dt>
                      <dd className="font-medium text-[#1A1917]">
                        {submittedSummary.regions.join(', ')}
                      </dd>
                    </div>
                  )}
                </dl>

                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-[#1D3557] bg-[#F2EFE9] hover:bg-[#E4DED3] rounded-md transition-colors cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-10 space-y-7"
              >
                <div>
                  <h2 className="font-serif text-3xl font-medium text-[#1A1917]">
                    Tell Us About Your Plans
                  </h2>
                  <p className="text-xs text-[#5E5A52] mt-1">
                    Fields marked with * are required.
                  </p>
                </div>

                {selectedJourney && (
                  <div className="bg-[#F2EFE9] border border-[#DED8CC] rounded-lg px-4 py-3 flex items-center justify-between gap-3">
                    <div className="text-xs">
                      <span className="text-[#5E5A52]">Selected journey: </span>
                      <span className="font-semibold text-[#1D3557]">
                        {selectedJourney}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedJourney('')}
                      className="text-xs text-[#5E5A52] hover:text-[#1A1917] underline cursor-pointer shrink-0"
                    >
                      Clear
                    </button>
                  </div>
                )}

                {/* Inquiry Type */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5A52]">
                    How Can We Help?
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setInquiryType(type)}
                          className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1D3557] text-white'
                              : 'bg-[#F5F2EB] text-[#5E5A52] hover:bg-[#E4DED3] hover:text-[#1A1917]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#1A1917]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                    />
                    {errors.name && (
                      <p className="text-xs font-medium text-[#A63A2B]">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1A1917]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                    />
                    {errors.email && (
                      <p className="text-xs font-medium text-[#A63A2B]">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#1A1917]"
                    >
                      Telephone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-season"
                        className="block text-xs font-semibold text-[#1A1917]"
                      >
                        Target Season
                      </label>
                      <select
                        id="contact-season"
                        value={travelWindow}
                        onChange={(e) => setTravelWindow(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                      >
                        {TRAVEL_WINDOWS.map((win) => (
                          <option key={win} value={win}>
                            {win}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-party"
                        className="block text-xs font-semibold text-[#1A1917]"
                      >
                        Party Size
                      </label>
                      <select
                        id="contact-party"
                        value={partySize}
                        onChange={(e) => setPartySize(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                      >
                        {PARTY_SIZES.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Regions of Interest */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5E5A52]">
                    Regions of Interest (Optional)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {regionOptions.map((region) => {
                      const active = selectedRegions.includes(region);
                      return (
                        <button
                          key={region}
                          type="button"
                          onClick={() => toggleRegion(region)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#1D3557] border-[#1D3557] text-white'
                              : 'bg-white border-[#DED8CC] text-[#5E5A52] hover:border-[#1D3557] hover:text-[#1A1917]'
                          }`}
                        >
                          {region}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#1A1917]"
                  >
                    Tell Us About Your Interests or Project *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share preferred pace (slow travel, onsen, skiing, hiking, artisan studio visits), tentative dates, or questions..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-3.5 py-3 text-sm bg-[#FDFCF9] border border-[#DED8CC] rounded-md text-[#1A1917] focus:outline-none focus:border-[#1D3557]"
                  />
                  {errors.message && (
                    <p className="text-xs font-medium text-[#A63A2B]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#5E5A52]">
                    Direct consultations available with our Tokyo &amp; Los Angeles offices.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#A63A2B] hover:bg-[#8E2F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
