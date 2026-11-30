import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Check, Compass, MapPin, X } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { JapanExpertiseMap } from '../components/JapanExpertiseMap';
import { PageHeroBanner } from '../components/PageHeroBanner';
import {
  EXPERIENCE_SERVICES,
  IMAGES,
  MULTI_DAY_JOURNEYS,
} from '../data/siteContent';
import { MultiDayJourney } from '../types';

interface ExperiencesPageProps {
  initialJourneyId?: string | null;
  onClearInitialJourney?: () => void;
  onInquireJourney: (journey: MultiDayJourney) => void;
  onInquireDestination: (destinationName: string) => void;
}

export function ExperiencesPage({
  initialJourneyId,
  onClearInitialJourney,
  onInquireJourney,
  onInquireDestination,
}: ExperiencesPageProps) {
  const [activeJourney, setActiveJourney] = useState<MultiDayJourney | null>(null);

  useEffect(() => {
    if (initialJourneyId) {
      const found = MULTI_DAY_JOURNEYS.find((j) => j.id === initialJourneyId);
      if (found) {
        setActiveJourney(found);
      }
      onClearInitialJourney?.();
    }
  }, [initialJourneyId, onClearInitialJourney]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveJourney(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div>
      {/* Visual Hero Header */}
      <PageHeroBanner
        kicker="Experiences & Travel Services"
        title="Journeys Crafted for Depth, Hospitality, and Quiet Wonder"
        description="Whether you choose one of our pre-planned multi-day itineraries as a foundation or build a fully custom route from scratch, every Domo Communications journey is rooted in decades of firsthand Japanese fieldwork."
        image={IMAGES.alpineHakuba}
        imageAlt="Muted alpine winter vista and birch groves in Hakuba, Japan"
        pattern="seigaiha"
        tone="indigo"
        rightSlot={
          <a
            href="#services-directory"
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide text-[#1A1917] bg-[#F9F7F3] hover:bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Read All 7 Core Services</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        }
      />

      {/* Pre-Planned Multi-Day Journey Cards */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
            Pre-Planned Multi-Day Journeys
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2">
            Curated Routes Across Our Expert Regions
          </h2>
          <p className="text-sm sm:text-base text-[#5E5A52] mt-2 leading-relaxed">
            Each itinerary below can be reserved as designed or adapted to your travel
            dates, group size, and personal interests.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MULTI_DAY_JOURNEYS.map((journey) => (
            <article
              key={journey.id}
              className="bg-white border border-[#DED8CC] rounded-xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#B9B1A2]"
            >
              <div>
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAE4D9]">
                  <EditorialImage
                    src={journey.image}
                    alt={journey.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52] tabular-nums">
                    <span className="font-semibold text-[#1D3557]">
                      {journey.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{journey.regions.join(' & ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{journey.season}</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1A1917] leading-snug">
                    {journey.title}
                  </h3>

                  <p className="text-sm text-[#5E5A52] leading-relaxed">
                    {journey.excerpt}
                  </p>

                  <ul className="pt-2 space-y-1.5 border-t border-[#F0EBE1]">
                    {journey.highlights.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#2E2C28] leading-relaxed"
                      >
                        <Check className="w-3.5 h-3.5 text-[#1D3557] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EBE1]">
                <button
                  type="button"
                  onClick={() => setActiveJourney(journey)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1D3557] hover:bg-[#142640] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>View Itinerary</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onInquireJourney(journey)}
                  className="text-xs font-semibold text-[#A63A2B] hover:text-[#7A271B] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Customize &amp; Inquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Deep Dive: All 7 Services We Offer */}
      <section
        id="services-directory"
        className="bg-[#F2EFE9] border-y border-[#E4DED3] py-16 md:py-20"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
                Our Services in Detail
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] leading-tight [text-wrap:balance]">
                Seven Ways We Open Japan to Thoughtful Travelers
              </h2>
              <p className="text-sm sm:text-base text-[#2E2C28] leading-relaxed">
                From winter powder expeditions in Hakuba and Shiga Kogen to mossy stone
                pilgrimages in Oita and intimate studio visits with culinary and craft
                masters, our services cover every detail of logistics, interpretation, and
                local hosting.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DED8CC] bg-[#EAE4D9]">
                <EditorialImage
                  src={IMAGES.alpineHakuba}
                  alt="Powder snow and birch trees in the Japanese Alps near Hakuba"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#DED8CC] bg-[#EAE4D9]">
                <EditorialImage
                  src={IMAGES.oitaBuddha}
                  alt="Ancient stone Buddhist reliefs in forested Oita valley"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="divide-y divide-[#DED8CC] border-y border-[#DED8CC] bg-white rounded-xl overflow-hidden">
            {EXPERIENCE_SERVICES.map((service) => (
              <div
                key={service.index}
                className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 space-y-1.5">
                  <span className="font-mono text-xs text-[#A63A2B] tabular-nums">
                    {service.index}.
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#1A1917] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs font-medium text-[#5E5A52]">{service.subtitle}</p>
                  <p className="pt-2 text-xs text-[#1D3557]">
                    Primary regions: {service.featuredIn}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-base text-[#2E2C28] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="lg:col-span-3 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52]">
                    What’s Included
                  </p>
                  <ul className="space-y-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-xs text-[#2E2C28] leading-relaxed"
                      >
                        <Compass className="w-3.5 h-3.5 text-[#1D3557] mt-0.5 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Regional Map Section on Experiences */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
            Explore by Region
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2">
            Our Regional Field Network
          </h2>
          <p className="text-sm text-[#5E5A52] mt-2 leading-relaxed">
            Pin any of our six core regions—Tokyo, Kusatsu, Hakuba, Shiga Kogen, Beppu,
            or Aizu Fukushima—to connect your interests with a tailored route.
          </p>
        </div>

        <JapanExpertiseMap
          onExploreJourney={(journeyId) => {
            const found = MULTI_DAY_JOURNEYS.find((j) => j.id === journeyId);
            if (found) setActiveJourney(found);
          }}
          onInquireDestination={onInquireDestination}
        />
      </section>

      {/* Day-by-Day Itinerary Modal */}
      {activeJourney && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A1917]/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="journey-modal-title"
          onClick={() => setActiveJourney(null)}
        >
          <div
            className="bg-[#F9F7F3] border border-[#DED8CC] rounded-xl max-w-3xl w-full max-h-[88vh] overflow-y-auto shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#F9F7F3]/95 backdrop-blur-xs border-b border-[#E4DED3] px-6 sm:px-8 py-5 flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52] tabular-nums">
                  <span className="font-semibold text-[#1D3557]">
                    {activeJourney.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeJourney.regions.join(' & ')}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeJourney.pace}</span>
                </div>
                <h3
                  id="journey-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1917] mt-1"
                >
                  {activeJourney.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveJourney(null)}
                aria-label="Close itinerary details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#5E5A52] hover:text-[#1A1917] hover:bg-[#EBE6DC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-[#DED8CC]">
                <EditorialImage
                  src={activeJourney.image}
                  alt={activeJourney.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-white border border-[#E4DED3] rounded-lg p-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52] mb-2">
                    Best Seasons
                  </p>
                  <p className="text-sm text-[#1A1917] flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#A63A2B] shrink-0" />
                    <span>{activeJourney.season}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52] mb-2">
                    Inclusions
                  </p>
                  <ul className="space-y-1 text-xs text-[#2E2C28]">
                    {activeJourney.inclusions.map((inc) => (
                      <li key={inc}>• {inc}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-2xl font-medium text-[#1A1917]">
                  Day-by-Day Outline
                </h4>
                <div className="divide-y divide-[#E4DED3] border-y border-[#E4DED3]">
                  {activeJourney.itinerary.map((day) => (
                    <div key={day.day} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                      <div className="sm:col-span-3">
                        <span className="font-mono text-xs font-semibold text-[#A63A2B] tabular-nums">
                          DAY {String(day.day).padStart(2, '0')}
                        </span>
                        <p className="text-xs text-[#5E5A52] flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span>{day.location}</span>
                        </p>
                      </div>
                      <div className="sm:col-span-9 space-y-1">
                        <h5 className="font-serif text-lg font-semibold text-[#1A1917]">
                          {day.title}
                        </h5>
                        <p className="text-sm text-[#5E5A52] leading-relaxed">
                          {day.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#5E5A52]">
                  Every itinerary can be adjusted for private groups, seasonal interests,
                  or extensions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const chosen = activeJourney;
                    setActiveJourney(null);
                    onInquireJourney(chosen);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#A63A2B] hover:bg-[#8E2F22] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Inquire About This Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
