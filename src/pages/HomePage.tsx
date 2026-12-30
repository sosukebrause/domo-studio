import { ArrowRight } from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { JapanExpertiseMap } from '../components/JapanExpertiseMap';
import { BLOG_POSTS } from '../data/blogPosts';
import { IMAGES, MULTI_DAY_JOURNEYS } from '../data/siteContent';
import { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectJourney: (journeyId: string) => void;
  onSelectBlogPost: (slug: string) => void;
  onInquireDestination: (destinationName: string) => void;
}

export function HomePage({
  onNavigate,
  onSelectJourney,
  onSelectBlogPost,
  onInquireDestination,
}: HomePageProps) {
  const featuredJourneys = MULTI_DAY_JOURNEYS.slice(0, 2);
  const recentPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[540px] lg:min-h-[640px] flex items-end bg-[#1A1917] overflow-hidden">
        <EditorialImage
          src={IMAGES.heroRyokan}
          alt="Traditional Japanese cedar ryokan overlooking steaming natural onsen hot spring waters and misty mountains"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1A1917]/90 via-[#1A1917]/45 to-[#1A1917]/20"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-5 sm:px-8 py-14 sm:py-20">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E4DED3]">
              Tokyo &amp; Los Angeles · Japan Travel &amp; Cultural Hospitality
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              Visit Japan with Unhurried Depth and Local Grace
            </h1>
            <p className="text-base sm:text-lg text-[#EBE6DC] leading-relaxed max-w-xl">
              Custom tours, hidden mineral hot springs, alpine expeditions, and intimate
              introductions to master artisans—crafted for travelers who prefer genuine
              connection over crowded circuits.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('experiences')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#A63A2B] hover:bg-[#8E2F22] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Experiences</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-medium text-[#F2EFE9] hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                About Domo Communications
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Distinction Strip: Separating Home (Travel Invitation) from About (Artisan Mission) */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20 border-b border-[#E4DED3]">
        <div className="space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
              The Domo Way of Traveling
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2 leading-tight [text-wrap:balance]">
              Designed Around Curiosity, Season, and Stillness
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative overflow-hidden bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-7">
              <img
                src="/assets/wagara-karakusa.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none select-none"
              />
              <div className="relative z-10 space-y-2.5">
                <img
                  src="/assets/kamon-aoi.png"
                  alt=""
                  aria-hidden="true"
                  className="w-10 h-10 object-contain mb-3"
                />
                <h3 className="font-serif text-xl font-medium text-[#1A1917]">
                  Bespoke Slow Travel
                </h3>
                <p className="text-sm text-[#4A463F] leading-relaxed">
                  Fewer hotel changes and deeper regional stays—leaving space for quiet walks,
                  unhurried baths, and unplanned discoveries.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-7">
              <img
                src="/assets/wagara-shippo.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none select-none"
              />
              <div className="relative z-10 space-y-2.5">
                <img
                  src="/assets/kamon-fuji.png"
                  alt=""
                  aria-hidden="true"
                  className="w-10 h-10 object-contain mb-3"
                />
                <h3 className="font-serif text-xl font-medium text-[#1A1917]">
                  Artisan &amp; Chef Access
                </h3>
                <p className="text-sm text-[#4A463F] leading-relaxed">
                  Doors opened through decades of relationships with family-run iron foundries,
                  dyers, stone-relief scholars, and coastal cooks.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden bg-white border border-[#DED8CC] rounded-xl p-6 sm:p-7">
              <img
                src="/assets/wagara-kumo.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-[0.09] pointer-events-none select-none"
              />
              <div className="relative z-10 space-y-2.5">
                <img
                  src="/assets/kamon-rindo.png"
                  alt=""
                  aria-hidden="true"
                  className="w-10 h-10 object-contain mb-3"
                />
                <h3 className="font-serif text-xl font-medium text-[#1A1917]">
                  Tokyo &amp; Los Angeles
                </h3>
                <p className="text-sm text-[#4A463F] leading-relaxed">
                  Seamless planning in your time zone paired with attentive bilingual support on
                  the ground across Japan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Expert Destinations Map */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
              Geographic Expertise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2 [text-wrap:balance]">
              Six Regions We Know Intimately
            </h2>
            <p className="text-sm sm:text-base text-[#5E5A52] mt-3 leading-relaxed">
              From Tokyo’s historic book quarters and Kusatsu’s volcanic springs to deep
              alpine powder in Hakuba and Shiga Kogen, Beppu’s steaming coastline, and Aizu
              Fukushima’s samurai valleys—select any pin to inspect our local focus.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request Custom Route</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <JapanExpertiseMap
          onExploreJourney={(journeyId) => {
            onSelectJourney(journeyId);
            onNavigate('experiences');
          }}
          onInquireDestination={onInquireDestination}
        />
      </section>

      {/* Curated Multi-Day Journeys Preview */}
      <section className="bg-[#F2EFE9] border-y border-[#E4DED3]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
                Pre-Planned Multi-Day Journeys
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2">
                Signature Starting Points
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('experiences')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View All Experiences &amp; Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredJourneys.map((journey) => (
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
                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52] tabular-nums">
                      <span>{journey.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{journey.regions.join(' & ')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{journey.pace}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-[#1A1917]">
                      {journey.title}
                    </h3>
                    <p className="text-sm text-[#5E5A52] leading-relaxed">
                      {journey.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectJourney(journey.id);
                      onNavigate('experiences');
                    }}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors cursor-pointer"
                  >
                    <span>Inspect Day-by-Day Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Dispatches from the Japan Blog */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
              Japan Blog
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] mt-2">
              Recent Field Notes &amp; Essays
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('blog')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Browse Full Archive (21 Dispatches)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectBlogPost(post.slug)}
              className="group cursor-pointer flex flex-col justify-between border border-[#E4DED3] bg-white rounded-xl overflow-hidden hover:border-[#B9B1A2] transition-colors"
            >
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE4D9]">
                  <EditorialImage
                    src={post.image}
                    alt={post.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52]">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.displayDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#1A1917] group-hover:text-[#1D3557] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#5E5A52] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] group-hover:text-[#A63A2B] transition-colors">
                  <span>Read Essay</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
