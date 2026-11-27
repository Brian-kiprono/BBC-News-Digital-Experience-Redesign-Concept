import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Search,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import {
  AUTHORS,
  CATEGORY_META,
  VERIFY_CASES,
  VIDEOS,
} from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId } from '../types/news';
import { EditorialMedia } from './BrandMark';

const SUGGESTED_TOPICS = [
  'North Sea',
  'Nairobi solar',
  'Westminster',
  'Semiconductors',
  'Atacama',
  'BBC Verify',
  'Africa',
  'Inflation',
];

export const SearchOverlay: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    articles,
    recentSearches,
    addSearchTerm,
    clearRecentSearches,
    navigate,
    navigateToArticle,
  } = useNews();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  const quickResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return articles
      .filter((a) => {
        const author = AUTHORS[a.authorId]?.name.toLowerCase() || '';
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.kicker.toLowerCase().includes(q) ||
          a.locationLabel.toLowerCase().includes(q) ||
          author.includes(q)
        );
      })
      .slice(0, 5);
  }, [articles, query]);

  if (!searchOpen) return null;

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    if (!clean) return;
    addSearchTerm(clean);
    navigate({ type: 'search', query: clean });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search BBC News"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-start justify-center pt-12 sm:pt-20 px-4"
      onClick={() => setSearchOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white dark:bg-[#141418] border border-neutral-300 dark:border-neutral-700 shadow-2xl overflow-hidden"
      >
        <form onSubmit={submitSearch} className="flex items-center border-b border-neutral-200 dark:border-neutral-800 px-4">
          <Search className="h-5 w-5 text-neutral-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headlines, topics, regions, journalists..."
            aria-label="Search headlines, topics, regions, journalists"
            className="w-full px-3 py-4 text-base bg-transparent text-neutral-950 dark:text-white placeholder:text-neutral-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="p-1.5 text-neutral-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="ml-2 px-2.5 py-1 text-xs font-semibold text-neutral-500 border border-neutral-300 dark:border-neutral-700 cursor-pointer"
          >
            Esc
          </button>
        </form>

        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6">
          {query.trim() ? (
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                  Instant Matches ({quickResults.length})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    addSearchTerm(query);
                    navigate({ type: 'search', query });
                  }}
                  className="text-xs font-bold text-[#BB1919] dark:text-[#E52D2D] hover:underline cursor-pointer"
                >
                  View all results for “{query}” →
                </button>
              </div>

              {quickResults.length > 0 ? (
                <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  {quickResults.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        addSearchTerm(query);
                        navigateToArticle(item.id);
                      }}
                      className="w-full text-left py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 px-2 -mx-2 transition-colors cursor-pointer"
                    >
                      <div className="text-[11px] font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                        {item.kicker} · {item.locationLabel}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-neutral-950 dark:text-white">
                        {item.title}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  No instant headline matches. Press Enter to search full article bodies, videos, and BBC Verify case files.
                </p>
              )}
            </div>
          ) : (
            <>
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                      Recent Searches
                    </span>
                    <button
                      type="button"
                      onClick={clearRecentSearches}
                      className="text-xs text-neutral-500 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          addSearchTerm(term);
                          navigate({ type: 'search', query: term });
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:border-neutral-900 cursor-pointer"
                      >
                        <Clock className="h-3 w-3 text-neutral-400" aria-hidden="true" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2.5">
                  Suggested Topics
                </h3>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        addSearchTerm(topic);
                        navigate({ type: 'search', query: topic });
                      }}
                      className="px-3 py-1.5 text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-[#BB1919] hover:text-white transition-colors cursor-pointer"
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const SearchPage: React.FC<{ initialQuery: string }> = ({ initialQuery }) => {
  const {
    articles,
    liveStreams,
    navigate,
    navigateToArticle,
    addSearchTerm,
    recentSearches,
  } = useNews();

  const [query, setQuery] = useState(initialQuery);
  const [contentType, setContentType] = useState<'all' | 'articles' | 'video' | 'verify' | 'live'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | CategoryId>('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'newest'>('relevance');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const q = query.trim().toLowerCase();

  const matchedArticles = useMemo(() => {
    let list = articles.filter((a) => {
      if (categoryFilter !== 'all') {
        const matchesCat =
          a.category === categoryFilter || a.secondaryCategories?.includes(categoryFilter);
        if (!matchesCat) return false;
      }
      if (!q) return true;
      const authorName = AUTHORS[a.authorId]?.name.toLowerCase() || '';
      const fullBody = a.sections.map((s) => s.paragraphs.join(' ')).join(' ').toLowerCase();
      return (
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.kicker.toLowerCase().includes(q) ||
        a.locationLabel.toLowerCase().includes(q) ||
        authorName.includes(q) ||
        fullBody.includes(q)
      );
    });
    if (sortBy === 'newest') {
      list = [...list].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
    return list;
  }, [articles, categoryFilter, q, sortBy]);

  const matchedVideos = useMemo(() => {
    if (!q) return VIDEOS;
    return VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedVerify = useMemo(() => {
    if (!q) return VERIFY_CASES;
    return VERIFY_CASES.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q) ||
        v.method.toLowerCase().includes(q)
    );
  }, [q]);

  const matchedLive = useMemo(() => {
    if (!q) return liveStreams;
    return liveStreams.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.summary.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q)
    );
  }, [liveStreams, q]);

  const showArticles = contentType === 'all' || contentType === 'articles';
  const showVideos = contentType === 'all' || contentType === 'video';
  const showVerify = contentType === 'all' || contentType === 'verify';
  const showLive = contentType === 'all' || contentType === 'live';

  const totalCount =
    (showArticles ? matchedArticles.length : 0) +
    (showVideos ? matchedVideos.length : 0) +
    (showVerify ? matchedVerify.length : 0) +
    (showLive ? matchedLive.length : 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) addSearchTerm(query.trim());
    navigate({ type: 'search', query: query.trim() });
  };

  return (
    <div className="pb-20">
      <section className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="font-serif-editorial text-3xl font-bold text-neutral-950 dark:text-white mb-4">
            Search & Discovery
          </h1>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, journalists, regions, videos, BBC Verify..."
                aria-label="Search BBC News content"
                className="w-full pl-10 pr-4 py-3 bg-white dark:bg-[#1C1C21] border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-950 dark:text-white focus:outline-2 focus:outline-[#BB1919]"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-[#BB1919] hover:bg-[#991111] text-white text-xs font-bold uppercase tracking-wider cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* Filters Row */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'All Results'],
                  ['articles', 'Articles'],
                  ['video', 'Video'],
                  ['verify', 'BBC Verify'],
                  ['live', 'Live'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setContentType(id)}
                  className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    contentType === id
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                      : 'bg-white dark:bg-[#1C1C21] border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <label className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                <span>Section:</span>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value as 'all' | CategoryId)}
                  className="bg-white dark:bg-[#1C1C21] border border-neutral-300 dark:border-neutral-700 px-2.5 py-1.5 text-xs text-neutral-900 dark:text-white"
                >
                  <option value="all">All Sections</option>
                  {(
                    ['uk', 'africa', 'asia', 'europe', 'middle-east', 'us-canada', 'business', 'innovation', 'earth', 'culture', 'sport'] as CategoryId[]
                  ).map((c) => (
                    <option key={c} value={c}>
                      {CATEGORY_META[c].title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'relevance' | 'newest')}
                  className="bg-white dark:bg-[#1C1C21] border border-neutral-300 dark:border-neutral-700 px-2.5 py-1.5 text-xs text-neutral-900 dark:text-white"
                >
                  <option value="relevance">Relevance</option>
                  <option value="newest">Newest First</option>
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-8">
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-6 tabular-nums">
          Showing {totalCount} demonstration result{totalCount === 1 ? '' : 's'}
          {q ? ` for “${query}”` : ' across the full editorial catalog'}
        </p>

        {totalCount === 0 ? (
          <div className="p-8 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
            <h2 className="font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white">
              No matching demonstration stories found
            </h2>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
              Try broadening your search terms, clearing the section filter, or exploring one of the suggested topics below.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {(recentSearches.length > 0 ? recentSearches : SUGGESTED_TOPICS).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setCategoryFilter('all');
                    setContentType('all');
                    setQuery(t);
                    navigate({ type: 'search', query: t });
                  }}
                  className="px-3 py-1.5 text-xs font-semibold border border-neutral-300 dark:border-neutral-700 hover:border-[#BB1919] cursor-pointer"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            {showArticles && matchedArticles.length > 0 && (
              <div className="space-y-6">
                {matchedArticles.map((art) => (
                  <article
                    key={art.id}
                    onClick={() => navigateToArticle(art.id)}
                    className="group grid grid-cols-1 sm:grid-cols-12 gap-5 pb-6 border-b border-neutral-200 dark:border-neutral-800 cursor-pointer"
                  >
                    <div className="sm:col-span-4">
                      <EditorialMedia
                        imageUrl={art.imageUrl}
                        visualPlate={art.visualPlate}
                        alt={art.imageCaption}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                    <div className="sm:col-span-8 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                          {art.kicker} · {art.locationLabel}
                        </div>
                        <h2 className="mt-1 font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D]">
                          {art.title}
                        </h2>
                        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                          {art.summary}
                        </p>
                      </div>
                      <div className="mt-3 text-xs text-neutral-500 tabular-nums">
                        By {AUTHORS[art.authorId]?.name} · {art.relativeTime} · {art.readingTimeMin} min read
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {showVideos && matchedVideos.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 inline-flex items-center gap-1.5">
                  <Video className="h-3.5 w-3.5 text-[#BB1919]" /> Video Reports
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {matchedVideos.map((vid) => (
                    <div
                      key={vid.id}
                      onClick={() => navigate({ type: 'video', videoId: vid.id })}
                      className="group border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 cursor-pointer flex gap-4 p-3"
                    >
                      <div className="w-32 shrink-0">
                        <EditorialMedia
                          imageUrl={vid.imageUrl}
                          visualPlate={vid.visualPlate}
                          alt={vid.title}
                          aspectClass="aspect-video"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#BB1919]">
                          {vid.category} · {vid.durationLabel}
                        </div>
                        <h3 className="mt-1 font-bold text-sm text-neutral-950 dark:text-white group-hover:underline">
                          {vid.title}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                          {vid.summary}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showVerify && matchedVerify.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4 inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#BB1919]" /> BBC Verify Demonstrations
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {matchedVerify.map((vc) => (
                    <div
                      key={vc.id}
                      onClick={() => navigate({ type: 'verify', caseId: vc.id })}
                      className="group border border-neutral-200 dark:border-neutral-800 hover:border-neutral-900 cursor-pointer flex gap-4 p-3"
                    >
                      <div className="w-32 shrink-0">
                        <EditorialMedia
                          imageUrl={
                            vc.visualPlate === 'photo-north-sea'
                              ? '/src/assets/images/lead_north_sea_energy_1795795981208.jpg'
                              : vc.visualPlate === 'photo-nairobi'
                              ? '/src/assets/images/africa_nairobi_innovation_1795795983372.jpg'
                              : undefined
                          }
                          visualPlate={vc.visualPlate}
                          alt={vc.title}
                          aspectClass="aspect-video"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#BB1919]">
                          {vc.verdict} · {vc.method}
                        </div>
                        <h3 className="mt-1 font-bold text-sm text-neutral-950 dark:text-white group-hover:underline">
                          {vc.title}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {showLive && matchedLive.length > 0 && (
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-4">
                  Live Desks
                </h2>
                <div className="space-y-3">
                  {matchedLive.map((ls) => (
                    <div
                      key={ls.id}
                      onClick={() => navigate({ type: 'live', streamId: ls.id })}
                      className="p-4 border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4 hover:border-[#BB1919] cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-bold text-[#BB1919]">{ls.kicker}</span>
                        <h3 className="font-bold text-neutral-950 dark:text-white">{ls.title}</h3>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
