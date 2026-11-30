import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from 'lucide-react';
import { EditorialImage } from '../components/EditorialImage';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { BlogPost } from '../types';

const POSTS_PER_PAGE = 6;

interface BlogPageProps {
  selectedSlug: string | null;
  onSelectPost: (slug: string | null) => void;
}

export function BlogPage({ selectedSlug, onSelectPost }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const selectedPost = useMemo<BlogPost | null>(
    () => (selectedSlug ? BLOG_POSTS.find((p) => p.slug === selectedSlug) || null : null),
    [selectedSlug]
  );

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        activeCategory === 'All' || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  // Featured lead story is the first post when viewing All without search on page 1
  const showFeaturedBanner =
    activeCategory === 'All' && searchQuery.trim() === '' && currentPage === 1;

  const gridSource = showFeaturedBanner ? filteredPosts.slice(1) : filteredPosts;
  const totalPages = Math.max(1, Math.ceil(gridSource.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = gridSource.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  // Dedicated Single-Article Reader View
  if (selectedPost) {
    const related = BLOG_POSTS.filter(
      (p) => p.slug !== selectedPost.slug && p.category === selectedPost.category
    ).slice(0, 2);
    const fallbackRelated =
      related.length >= 2
        ? related
        : BLOG_POSTS.filter((p) => p.slug !== selectedPost.slug).slice(0, 2);

    return (
      <article className="pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-8 border-b border-[#E4DED3]">
          <button
            type="button"
            onClick={() => {
              onSelectPost(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors cursor-pointer mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Japan Blog</span>
          </button>

          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52]">
              <span className="font-semibold text-[#A63A2B]">{selectedPost.category}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.displayDate}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedPost.readTime}</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1917] leading-[1.1] [text-wrap:balance]">
              {selectedPost.title}
            </h1>
          </div>
        </div>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <figure className="mb-10">
                <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#DED8CC] bg-[#EAE4D9]">
                  <EditorialImage
                    src={selectedPost.image}
                    alt={selectedPost.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs font-serif italic text-[#5E5A52] mt-2.5">
                  {selectedPost.imageAlt}
                </figcaption>
              </figure>

              <div className="max-w-[68ch] space-y-6 text-base sm:text-[17px] leading-[1.78] text-[#2E2C28]">
                {selectedPost.paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'editorial-dropcap' : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-8">
              <div className="bg-white border border-[#DED8CC] rounded-xl p-6 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5E5A52]">
                  About This Dispatch
                </p>
                <p className="text-sm text-[#2E2C28] leading-relaxed">
                  Published in the Domo Communications Japan Blog, documenting regional
                  architecture, hot springs, artisans, and lesser-known cultural landscapes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPost(null);
                    handleCategoryChange(selectedPost.category);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] hover:text-[#A63A2B] transition-colors cursor-pointer"
                >
                  <span>More in {selectedPost.category}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-medium text-[#1A1917] pb-2 border-b border-[#E4DED3]">
                  Continue Reading
                </h2>
                <div className="space-y-4">
                  {fallbackRelated.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => {
                        onSelectPost(rel.slug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left group block bg-white border border-[#E4DED3] hover:border-[#B9B1A2] rounded-lg p-4 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-[11px] text-[#5E5A52]">
                        <span>{rel.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{rel.readTime}</span>
                      </div>
                      <h3 className="font-serif text-lg font-medium text-[#1A1917] group-hover:text-[#1D3557] mt-1">
                        {rel.title}
                      </h3>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  const featuredLead = filteredPosts[0];

  return (
    <div>
      {/* Header */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-10 md:pt-20 md:pb-12 border-b border-[#E4DED3]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-widest uppercase text-[#5E5A52]">
              The Japan Blog · {BLOG_POSTS.length} Dispatches
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1917] leading-[1.1]">
              Notes on Craft, Stone, Onsen &amp; Backstreets
            </h1>
            <p className="text-sm sm:text-base text-[#5E5A52] leading-relaxed">
              Browse essays by theme, search by region or subject, and open any dispatch
              in its dedicated reading view.
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#78736A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search articles..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#DED8CC] rounded-md text-[#1A1917] placeholder:text-[#8D877C] focus:outline-none focus:border-[#1D3557]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78736A] hover:text-[#1A1917] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-1">
          {BLOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1D3557] text-white'
                    : 'bg-[#F2EFE9] text-[#5E5A52] hover:bg-[#E4DED3] hover:text-[#1A1917]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 md:py-16 space-y-12">
        {/* Tier 1: Featured Lead Story */}
        {showFeaturedBanner && featuredLead && (
          <article
            onClick={() => {
              onSelectPost(featuredLead.slug);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#DED8CC] rounded-xl overflow-hidden hover:border-[#B9B1A2] transition-colors items-stretch"
          >
            <div className="lg:col-span-7 min-h-[260px] lg:min-h-[380px] bg-[#EAE4D9] overflow-hidden">
              <EditorialImage
                src={featuredLead.image}
                alt={featuredLead.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E5A52]">
                  <span className="font-semibold text-[#A63A2B]">
                    Featured Dispatch
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredLead.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredLead.displayDate}</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1917] group-hover:text-[#1D3557] transition-colors leading-tight">
                  {featuredLead.title}
                </h2>
                <p className="text-sm sm:text-base text-[#5E5A52] leading-relaxed">
                  {featuredLead.excerpt}
                </p>
              </div>
              <div className="pt-2 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 font-semibold text-[#1D3557] group-hover:text-[#A63A2B] transition-colors">
                  <span>Read Full Dispatch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[#78736A]">{featuredLead.readTime}</span>
              </div>
            </div>
          </article>
        )}

        {/* Tier 2: Paginated Article Grid */}
        {paginatedPosts.length === 0 ? (
          <div className="bg-white border border-[#DED8CC] rounded-xl p-12 text-center space-y-3">
            <h2 className="font-serif text-2xl font-medium text-[#1A1917]">
              No matching articles found
            </h2>
            <p className="text-sm text-[#5E5A52]">
              Try clearing your search query or switching to another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
                setCurrentPage(1);
              }}
              className="mt-2 inline-flex items-center px-4 py-2 text-xs font-semibold text-white bg-[#1D3557] rounded-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedPosts.map((post) => (
              <article
                key={post.id}
                onClick={() => {
                  onSelectPost(post.slug);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="group cursor-pointer bg-white border border-[#DED8CC] hover:border-[#B9B1A2] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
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
                    <h3 className="font-serif text-2xl font-medium text-[#1A1917] group-hover:text-[#1D3557] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#5E5A52] leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D3557] group-hover:text-[#A63A2B] transition-colors">
                    <span>Read Dispatch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="pt-4 border-t border-[#E4DED3] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#5E5A52] tabular-nums">
              Page {safePage} of {totalPages} · {filteredPosts.length} total articles
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-md border border-[#DED8CC] bg-white text-[#1A1917] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F2EFE9] cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Previous</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => {
                    setCurrentPage(pageNum);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  aria-current={pageNum === safePage ? 'page' : undefined}
                  className={`w-9 h-9 text-xs font-semibold rounded-md tabular-nums transition-colors cursor-pointer ${
                    pageNum === safePage
                      ? 'bg-[#1D3557] text-white'
                      : 'bg-white border border-[#DED8CC] text-[#5E5A52] hover:bg-[#F2EFE9] hover:text-[#1A1917]'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-md border border-[#DED8CC] bg-white text-[#1A1917] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#F2EFE9] cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
