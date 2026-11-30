import { useCallback, useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { HomePage } from './pages/HomePage';
import { MultiDayJourney, PageId } from './types';

const MAPS_API_KEY: string =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY ||
  (typeof process !== 'undefined' ? process.env?.GOOGLE_MAPS_API_KEY : '') ||
  '';

function parseHashRoute(): { page: PageId; blogSlug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home', blogSlug: null };
  if (raw.startsWith('blog/')) {
    return { page: 'blog', blogSlug: raw.slice('blog/'.length) || null };
  }
  if (raw === 'about') return { page: 'about', blogSlug: null };
  if (raw === 'experiences') return { page: 'experiences', blogSlug: null };
  if (raw === 'blog') return { page: 'blog', blogSlug: null };
  if (raw === 'contact') return { page: 'contact', blogSlug: null };
  return { page: 'home', blogSlug: null };
}

export default function App() {
  const initial = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initial.page);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(
    initial.blogSlug
  );
  const [initialJourneyId, setInitialJourneyId] = useState<string | null>(null);
  const [prefilledJourneyTitle, setPrefilledJourneyTitle] = useState<string | null>(null);
  const [prefilledDestination, setPrefilledDestination] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Listen for Google Maps Platform demo key quota events
  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  // Sync browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setSelectedBlogSlug(parsed.blogSlug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId, slug: string | null = null) => {
    setCurrentPage(page);
    setSelectedBlogSlug(slug);
    const targetHash =
      page === 'home'
        ? '#/'
        : page === 'blog' && slug
          ? `#/blog/${slug}`
          : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectBlogPost = useCallback(
    (slug: string | null) => {
      navigate('blog', slug);
    },
    [navigate]
  );

  const handleInquireJourney = useCallback(
    (journey: MultiDayJourney) => {
      setPrefilledJourneyTitle(`${journey.title} (${journey.duration})`);
      setPrefilledDestination(journey.regions[0] || null);
      navigate('contact');
    },
    [navigate]
  );

  const handleInquireDestination = useCallback(
    (destinationName: string) => {
      setPrefilledDestination(destinationName);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      libraries={['places', 'marker', 'core']}
      language="en"
      region="JP"
    >
      <div className="min-h-screen flex flex-col bg-[#F9F7F3] text-[#1A1917]">
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar currentPage={currentPage} onNavigate={(page) => navigate(page)} />

        <main className="flex-1">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={(page) => navigate(page)}
              onSelectJourney={(journeyId) => setInitialJourneyId(journeyId)}
              onSelectBlogPost={handleSelectBlogPost}
              onInquireDestination={handleInquireDestination}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage onNavigate={(page) => navigate(page)} />
          )}

          {currentPage === 'experiences' && (
            <ExperiencesPage
              initialJourneyId={initialJourneyId}
              onClearInitialJourney={() => setInitialJourneyId(null)}
              onInquireJourney={handleInquireJourney}
              onInquireDestination={handleInquireDestination}
            />
          )}

          {currentPage === 'blog' && (
            <BlogPage
              selectedSlug={selectedBlogSlug}
              onSelectPost={handleSelectBlogPost}
            />
          )}

          {currentPage === 'contact' && (
            <ContactPage
              prefilledJourney={prefilledJourneyTitle}
              prefilledDestination={prefilledDestination}
              onClearPrefill={() => {
                setPrefilledJourneyTitle(null);
                setPrefilledDestination(null);
              }}
            />
          )}
        </main>

        <Footer onNavigate={(page) => navigate(page)} />
      </div>
    </APIProvider>
  );
}
