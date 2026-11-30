import { ArrowRight, GraduationCap, MapPin } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { PageHeroBanner } from '../components/PageHeroBanner';
import {
  ARTISAN_SPOTLIGHTS,
  CLIENTS_AND_FRIENDS,
  CONTACT_INFO,
  EDUCATION_ABROAD_FIELDS,
  IMAGES,
} from '../data/siteContent';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Visual Hero Header */}
      <PageHeroBanner
        kicker="About Domo Communications"
        title="Communicating the Stories of Japanese Creators and Places"
        description="Operating between Tokyo and Los Angeles, we bridge travelers, international audiences, and Japan’s enduring craft enterprises through patient research, personal relationships, and cultural hospitality."
        image={IMAGES.nambuIronware}
        imageAlt="Muted view of a traditional Japanese Nambu Tekki cast iron workshop"
        pattern="asanoha"
        tone="sumi"
      />

      {/* Core Mission & Artisan Feature Split */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <h2 className="font-serif text-3xl font-medium text-[#1A1917]">
                Our Mission
              </h2>
              <p className="text-base text-[#2E2C28] leading-relaxed">
                Domo Communications supports creative enterprises and artisans in Japan and
                abroad by communicating their stories and introducing their products to
                like-minded and appreciative people around the world.
              </p>
              <p className="text-base text-[#2E2C28] leading-relaxed">
                Our efforts begin with research into the work and aesthetics of these
                creators, continue with extended periods of listening and questioning, and
                eventually lead to the creation of new relationships and shared prosperity.
                That is the joy, and the mission, of Domo Communications.
              </p>
            </div>

            <div className="pt-6 border-t border-[#E4DED3] grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CONTACT_INFO.offices.map((office) => (
                <div key={office.city} className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1A1917]">
                    <MapPin className="w-4 h-4 text-[#A63A2B]" />
                    <span>{office.city} Office</span>
                  </div>
                  <p className="text-xs font-medium text-[#1D3557]">{office.role}</p>
                  <p className="text-xs text-[#5E5A52] leading-relaxed">
                    {office.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="h-full flex flex-col">
              <div className="flex-1 min-h-[320px] rounded-xl overflow-hidden border border-[#DED8CC] bg-[#EAE4D9]">
                <EditorialImage
                  src={IMAGES.nambuIronware}
                  alt="Handcrafted Nambu Tekki cast iron kettle inside a traditional Japanese artisan studio"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs font-serif italic text-[#5E5A52] mt-3">
                Fig. 1 — Traditional Nambu Tekki cast iron craftsmanship documented in our
                fieldwork across northern Japan.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Featured Artisanal Studios */}
      <section className="bg-[#F2EFE9] border-y border-[#E4DED3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
              Craft &amp; Studio Stewardship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2">
              Artisans We Champion
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARTISAN_SPOTLIGHTS.map((artisan) => (
              <div
                key={artisan.name}
                className="bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-8 space-y-2.5"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52]">
                  <span>{artisan.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{artisan.location}</span>
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#1A1917]">
                  {artisan.name}
                </h3>
                <p className="text-sm text-[#5E5A52] leading-relaxed">
                  {artisan.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients & Friends + Education Abroad */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Clients & Friends Directory */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
                Collaborations
              </p>
              <h2 className="font-serif text-3xl font-medium text-[#1A1917] mt-2">
                Clients &amp; Friends
              </h2>
              <p className="text-sm text-[#5E5A52] mt-2 leading-relaxed">
                Over the years we have been privileged to collaborate with Japanese craft
                houses, educators, food creators, and international enterprises.
              </p>
            </div>

            <dl className="divide-y divide-[#E4DED3] border-y border-[#E4DED3]">
              {CLIENTS_AND_FRIENDS.map((partner) => (
                <div
                  key={partner.name}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <dt className="font-medium text-sm text-[#1A1917]">{partner.name}</dt>
                  <dd className="text-xs text-[#5E5A52]">{partner.sector}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Education Abroad */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-8 space-y-5 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#1D3557]">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education Abroad</span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-[#1A1917]">
                  U.S. Study Tours for Japanese Students
                </h2>
                <p className="text-sm text-[#2E2C28] leading-relaxed">
                  Domo Communications builds innovative educational programs for Japanese
                  college students on short-term study tours in the United States.
                  Thousands of students from Japan have taken part in immersive workshops
                  paired with curated visits to national parks, museums, and cultural
                  venues.
                </p>
                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52] mb-2.5">
                    Core Academic &amp; Creative Tracks
                  </p>
                  <ul className="space-y-2 text-sm text-[#1A1917]">
                    {EDUCATION_ABROAD_FIELDS.map((field) => (
                      <li
                        key={field}
                        className="pb-2 border-b border-[#F0EBE1] last:border-b-0 last:pb-0"
                      >
                        {field}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors cursor-pointer"
                >
                  <span>Discuss a Partnership or Study Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
