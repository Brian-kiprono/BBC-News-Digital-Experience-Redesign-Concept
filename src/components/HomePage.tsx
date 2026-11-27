import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Camera,
  Headphones,
  Play,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import {
  AUDIO_EPISODES,
  GALLERY_PHOTOS,
  MARKET_METRICS,
  SPORT_FIXTURES,
  VERIFY_CASES,
  VIDEOS,
} from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId } from '../types/news';
import { EditorialMedia } from './BrandMark';
import {
  AnalysisFeatureCard,
  BreakingNewsStrip,
  CompactStoryRow,
  DataVisualizationChart,
  ImageLedCard,
  LeadStoryHero,
} from './EditorialCards';

const FEED_FILTERS: { id: 'all' | CategoryId; label: string }[] = [
  { id: 'all', label: 'All Dispatches' },
  { id: 'africa', label: 'Africa' },
  { id: 'uk', label: 'UK' },
  { id: 'business', label: 'Business' },
  { id: 'innovation', label: 'Innovation' },
  { id: 'earth', label: 'Earth' },
  { id: 'culture', label: 'Culture' },
];

export const HomePage: React.FC = () => {
  const {
    articles,
    liveStreams,
    navigate,
    navigateToCategory,
    navigateToArticle,
    breakingDismissed,
    setBreakingDismissed,
    preferences,
  } = useNews();

  const [feedFilter, setFeedFilter] = useState<'all' | CategoryId>('all');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const breakingArticle = articles.find((a) => a.isBreaking) || articles[0];
  const leadArticle = articles[0];
  const secondaryHighlights = [articles[1], articles[2], articles[3]];
  const primaryLive = liveStreams[0];

  const filteredFeed = useMemo(() => {
    if (feedFilter === 'all') return articles.slice(1, 9);
    return articles.filter(
      (a) => a.category === feedFilter || a.secondaryCategories?.includes(feedFilter)
    );
  }, [articles, feedFilter]);

  const africaStories = articles.filter(
    (a) => a.region === 'africa' || a.category === 'africa'
  );
  const inDepthStories = articles.filter(
    (a) => a.format === 'indepth' || a.format === 'analysis'
  ).slice(0, 3);
  const marketChartArticle = articles.find((a) => a.id === 'frankfurt-rate-outlook');

  return (
    <div ref={rootRef} className="pb-16">
      {!breakingDismissed && breakingArticle && (
        <BreakingNewsStrip
          article={breakingArticle}
          onDismiss={() => setBreakingDismissed(true)}
        />
      )}

      {/* Subtle Demonstration Context Strip */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#121215]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-neutral-900 dark:text-neutral-200">
              Edition Concept
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Focus Region:{' '}
              <strong className="font-semibold text-neutral-800 dark:text-neutral-200 capitalize">
                {preferences.preferredRegion === 'global' ? 'Global' : preferences.preferredRegion}
              </strong>
            </span>
          </div>
          <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
            Independent Redesign Prototype · Curated Demonstration Journalism
          </span>
        </div>
      </div>

      {/* SECTION 1: Dominant Lead Story + Live & Secondary Rail */}
      <section aria-label="Top Stories" className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-5 pb-9 border-b border-neutral-200 dark:border-neutral-800">
        <div className="hero-stagger">
          <LeadStoryHero article={leadArticle} />
        </div>

        {/* Secondary Trio + Live Dispatch Card */}
        <div className="hero-stagger mt-7 pt-6 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {secondaryHighlights.map((item) => (
            <ImageLedCard key={item.id} article={item} />
          ))}

          {/* Live Coverage Dispatch Block */}
          <aside className="flex flex-col justify-between p-4 bg-[#F6F6F4] dark:bg-[#17171B] border border-neutral-200 dark:border-neutral-800">
            <div>
              <div className="mb-3">
                <EditorialMedia
                  imageUrl={primaryLive.imageUrl}
                  visualPlate={primaryLive.visualPlate}
                  alt={primaryLive.title}
                  aspectClass="aspect-[16/9]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 bg-[#BB1919] text-white px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  <Radio className="h-3 w-3" aria-hidden="true" />
                  Live · Demo
                </span>
                <span className="font-mono-tabular text-[11px] text-neutral-500 dark:text-neutral-400">
                  {primaryLive.updates[0]?.timestamp}
                </span>
              </div>

              <h3
                onClick={() => navigate({ type: 'live', streamId: primaryLive.id })}
                className="font-sans-ui text-base font-bold leading-snug text-neutral-950 dark:text-white hover:text-[#BB1919] dark:hover:text-[#E52D2D] cursor-pointer"
              >
                {primaryLive.title}
              </h3>

              <div className="mt-4 space-y-3 border-t border-neutral-200 dark:border-neutral-800 pt-3">
                {primaryLive.updates.slice(0, 3).map((upd) => (
                  <div key={upd.id} className="text-xs">
                    <div className="flex items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                      <span className="font-mono-tabular font-semibold text-neutral-800 dark:text-neutral-200">
                        {upd.timestamp}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                        {upd.status}
                      </span>
                    </div>
                    <p className="mt-0.5 font-medium text-neutral-800 dark:text-neutral-200 line-clamp-2">
                      {upd.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate({ type: 'live', streamId: primaryLive.id })}
              className="mt-5 w-full py-2 px-3 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Open Live Timeline</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </aside>
        </div>
      </section>

      {/* SECTION 2: Latest News Interactive Feed */}
      <section aria-labelledby="latest-feed-heading" className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
              Continuous Reporting
            </p>
            <h2
              id="latest-feed-heading"
              className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
            >
              Latest Global Dispatches
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter latest news by category"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1"
          >
            {FEED_FILTERS.map((f) => {
              const active = feedFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFeedFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white'
                      : 'bg-transparent text-neutral-600 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700 hover:border-neutral-900 dark:hover:border-neutral-400'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {filteredFeed.slice(0, 4).map((article) => (
              <ImageLedCard key={article.id} article={article} showSummary />
            ))}
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-neutral-200 dark:lg:border-neutral-800 lg:pl-8">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
                Most Read & Wire Briefs
              </h3>
              <button
                type="button"
                onClick={() => navigateToCategory('news')}
                className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D] hover:underline cursor-pointer"
              >
                All News
              </button>
            </div>
            <div>
              {articles.slice(4, 10).map((item, i) => (
                <CompactStoryRow key={item.id} article={item} index={i + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Global Perspective — Africa & World Regions */}
      <section aria-labelledby="global-perspective-heading" className="mx-auto max-w-[1320px] px-4 sm:px-6 py-10 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
              Global Perspective
            </p>
            <h2
              id="global-perspective-heading"
              className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
            >
              Reporting Across Every Continent
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            {(
              [
                ['africa', 'Africa'],
                ['asia', 'Asia'],
                ['europe', 'Europe'],
                ['middle-east', 'Middle East'],
                ['us-canada', 'US & Canada'],
                ['latin-america', 'Latin America'],
                ['australia', 'Australia'],
              ] as [CategoryId, string][]
            ).map(([cat, label]) => (
              <button
                key={cat}
                type="button"
                onClick={() => navigateToCategory(cat)}
                className="text-neutral-600 dark:text-neutral-300 hover:text-[#BB1919] dark:hover:text-[#E52D2D] underline-offset-4 hover:underline cursor-pointer whitespace-nowrap"
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Africa Editorial Feature Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pb-8 border-b border-neutral-200 dark:border-neutral-800">
          {africaStories[0] && (
            <div
              onClick={() => navigateToArticle(africaStories[0].id)}
              className="lg:col-span-7 group grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch cursor-pointer"
            >
              <EditorialMedia
                imageUrl={africaStories[0].imageUrl}
                visualPlate={africaStories[0].visualPlate}
                alt={africaStories[0].imageCaption}
                aspectClass="aspect-[4/3] sm:h-full"
              />
              <div className="flex flex-col justify-between py-1">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#E52D2D]">
                    Africa Focus · {africaStories[0].locationLabel}
                  </span>
                  <h3 className="mt-2 font-serif-editorial text-2xl font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D] transition-colors">
                    {africaStories[0].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {africaStories[0].summary}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-500">
                  <span>{africaStories[0].relativeTime}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateToCategory('africa');
                    }}
                    className="font-bold text-neutral-900 dark:text-white hover:text-[#BB1919] cursor-pointer"
                  >
                    Explore BBC Africa →
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:border-neutral-200 dark:lg:border-neutral-800 lg:pl-8">
            {africaStories.slice(1, 3).map((story) => (
              <ImageLedCard key={story.id} article={story} showSummary={false} />
            ))}
          </div>
        </div>

        {/* Wider World Snapshot Strip */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles
            .filter((a) =>
              ['atacama-radio-array', 'red-sea-desalination-corridor', 'us-lunar-relay-launch', 'great-barrier-thermal-survey'].includes(
                a.id
              )
            )
            .map((article) => (
              <ImageLedCard key={article.id} article={article} showSummary={false} />
            ))}
        </div>
      </section>

      {/* SECTION 4: InDepth, Analysis & BBC Verify Spread */}
      <section aria-labelledby="indepth-heading" className="bg-[#F6F6F4] dark:bg-[#131316] border-b border-neutral-200 dark:border-neutral-800 py-12">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
                Long-Form & Transparency
              </p>
              <h2
                id="indepth-heading"
                className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
              >
                InDepth, Analysis & BBC Verify
              </h2>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
              <button
                type="button"
                onClick={() => navigateToCategory('indepth')}
                className="text-neutral-900 dark:text-white hover:text-[#BB1919] cursor-pointer"
              >
                All InDepth →
              </button>
              <button
                type="button"
                onClick={() => navigate({ type: 'verify' })}
                className="text-[#BB1919] dark:text-[#E52D2D] hover:underline cursor-pointer"
              >
                Open BBC Verify →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {inDepthStories.map((story) => (
                <AnalysisFeatureCard key={story.id} article={story} />
              ))}
            </div>

            {/* BBC Verify Spotlight Card */}
            <aside className="lg:col-span-4 bg-neutral-950 text-white dark:bg-[#1C1C21] border border-neutral-800 flex flex-col justify-between">
              <div>
                <EditorialMedia
                  visualPlate={VERIFY_CASES[0].visualPlate}
                  alt={VERIFY_CASES[0].title}
                  aspectClass="aspect-[16/9]"
                />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#FF6B6B]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      BBC Verify · Demo
                    </span>
                    <span className="font-mono-tabular text-[11px] text-neutral-400">
                      {VERIFY_CASES[0].method}
                    </span>
                  </div>

                  <h3
                    onClick={() => navigate({ type: 'verify', caseId: VERIFY_CASES[0].id })}
                    className="font-serif-editorial text-lg sm:text-xl font-bold leading-snug hover:text-[#FF6B6B] transition-colors cursor-pointer"
                  >
                    {VERIFY_CASES[0].title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-300 line-clamp-3">
                    {VERIFY_CASES[0].summary}
                  </p>

                  <div className="mt-3 pt-3 border-t border-neutral-800 font-mono-tabular text-xs text-neutral-400 space-y-1">
                    <div>Coords: {VERIFY_CASES[0].coordinates}</div>
                    <div>Azimuth: {VERIFY_CASES[0].sunAzimuth}</div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => navigate({ type: 'verify' })}
                  className="w-full py-2.5 px-4 bg-[#BB1919] hover:bg-[#991111] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Inspect Verification Evidence
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 5: Multimedia — Video, In Pictures & Audio */}
      <section aria-labelledby="multimedia-heading" className="mx-auto max-w-[1320px] px-4 sm:px-6 py-12 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
              Watch, Listen & Explore
            </p>
            <h2
              id="multimedia-heading"
              className="mt-1 font-serif-editorial text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white"
            >
              Video Reports, In Pictures & Audio
            </h2>
          </div>

          <div className="flex items-center gap-5 text-xs font-bold uppercase tracking-wider">
            <button
              type="button"
              onClick={() => navigate({ type: 'video' })}
              className="text-neutral-900 dark:text-white hover:text-[#BB1919] cursor-pointer"
            >
              Video & Audio Hub →
            </button>
            <button
              type="button"
              onClick={() => navigateToCategory('pictures')}
              className="text-neutral-600 dark:text-neutral-400 hover:text-[#BB1919] cursor-pointer"
            >
              In Pictures Gallery →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Featured Video Card */}
          <div className="lg:col-span-6">
            <div
              onClick={() => navigate({ type: 'video', videoId: VIDEOS[0].id })}
              className="group relative cursor-pointer"
            >
              <EditorialMedia
                imageUrl={VIDEOS[0].imageUrl}
                visualPlate={VIDEOS[0].visualPlate}
                alt={VIDEOS[0].title}
                aspectClass="aspect-video"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center gap-2 text-xs text-white/85 mb-2">
                  <span className="inline-flex items-center gap-1.5 bg-[#BB1919] px-2 py-0.5 font-bold uppercase tracking-wider text-white">
                    <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    {VIDEOS[0].durationLabel}
                  </span>
                  <span>{VIDEOS[0].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{VIDEOS[0].location}</span>
                </div>
                <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-white group-hover:underline">
                  {VIDEOS[0].title}
                </h3>
              </div>
            </div>
          </div>

          {/* Secondary Video + In Pictures + Audio List */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {VIDEOS.slice(1, 3).map((vid) => (
                <div
                  key={vid.id}
                  onClick={() => navigate({ type: 'video', videoId: vid.id })}
                  className="group cursor-pointer"
                >
                  <div className="relative mb-2.5">
                    <EditorialMedia
                      imageUrl={vid.imageUrl}
                      visualPlate={vid.visualPlate}
                      alt={vid.title}
                      aspectClass="aspect-video"
                    />
                    <span className="absolute bottom-2 left-2 bg-neutral-950/85 text-white font-mono-tabular text-[11px] font-semibold px-2 py-0.5 inline-flex items-center gap-1">
                      <Play className="h-2.5 w-2.5 fill-current" aria-hidden="true" />
                      {vid.durationLabel}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                    {vid.category} · {vid.location}
                  </p>
                  <h4 className="mt-1 text-sm font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D]">
                    {vid.title}
                  </h4>
                </div>
              ))}
            </div>

            {/* Audio & Pictures Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-neutral-200 dark:border-neutral-800">
              <div
                onClick={() => navigate({ type: 'video' })}
                className="group p-4 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 cursor-pointer flex gap-3 items-start"
              >
                <div className="w-16 shrink-0">
                  <EditorialMedia
                    visualPlate="plate-symphony"
                    alt="Audio briefing studio"
                    aspectClass="aspect-square"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#E52D2D]">
                    <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Audio Briefing</span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-neutral-950 dark:text-white line-clamp-2">
                    {AUDIO_EPISODES[0].title}
                  </h4>
                  <p className="mt-1 text-xs text-neutral-500 font-mono-tabular">
                    {AUDIO_EPISODES[0].durationLabel}
                  </p>
                </div>
              </div>

              <div
                onClick={() => navigateToCategory('pictures')}
                className="group p-4 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 cursor-pointer flex gap-3 items-start"
              >
                <div className="w-16 shrink-0">
                  <EditorialMedia
                    imageUrl={GALLERY_PHOTOS[2].imageUrl}
                    visualPlate={GALLERY_PHOTOS[2].visualPlate}
                    alt={GALLERY_PHOTOS[2].title}
                    aspectClass="aspect-square"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>In Pictures</span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-neutral-950 dark:text-white line-clamp-2">
                    {GALLERY_PHOTOS.length} curated documentary frames from around the world
                  </h4>
                  <p className="mt-1 text-xs text-neutral-500">
                    Open viewer →
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: Business, Sport & Culture Editorial Pillars */}
      <section aria-label="Business, Sport and Culture" className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-12">
        {/* Market Ticker Row */}
        <div className="mb-10 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418] p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
              Global Markets Snapshot (Demonstration Figures)
            </span>
            <button
              type="button"
              onClick={() => navigateToCategory('business')}
              className="text-xs font-bold text-[#BB1919] dark:text-[#E52D2D] hover:underline cursor-pointer"
            >
              Business & Markets →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {MARKET_METRICS.map((m) => (
              <div key={m.symbol} className="border-t border-neutral-200 dark:border-neutral-800 pt-2">
                <div className="text-[11px] font-bold text-neutral-500 dark:text-neutral-400">
                  {m.symbol} · {m.name}
                </div>
                <div className="mt-0.5 flex items-baseline justify-between font-mono-tabular">
                  <span className="text-sm font-bold text-neutral-950 dark:text-white">
                    {m.value}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      m.isPositive
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[#BB1919] dark:text-[#FF6B6B]'
                    }`}
                  >
                    {m.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Business + Interactive Data Chart */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-neutral-900 dark:border-neutral-200 pb-2 mb-5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-950 dark:text-white">
                Business & Economy
              </h2>
              <button
                type="button"
                onClick={() => navigateToCategory('business')}
                className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D] cursor-pointer"
              >
                Explore
              </button>
            </div>

            {marketChartArticle && (
              <div className="group">
                <div
                  onClick={() => navigateToArticle(marketChartArticle.id)}
                  className="mb-3 cursor-pointer"
                >
                  <EditorialMedia
                    imageUrl={marketChartArticle.imageUrl}
                    visualPlate={marketChartArticle.visualPlate}
                    alt={marketChartArticle.imageCaption}
                    aspectClass="aspect-[16/9]"
                  />
                </div>
                <h3
                  onClick={() => navigateToArticle(marketChartArticle.id)}
                  className="font-serif-editorial text-xl font-bold leading-snug text-neutral-950 dark:text-white hover:text-[#BB1919] cursor-pointer"
                >
                  {marketChartArticle.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                  {marketChartArticle.summary}
                </p>
                {marketChartArticle.chartData && (
                  <DataVisualizationChart
                    title={marketChartArticle.chartData.title}
                    unit={marketChartArticle.chartData.unit}
                    source={marketChartArticle.chartData.source}
                    points={marketChartArticle.chartData.points}
                    primaryLabel="Core Goods (%)"
                    secondaryLabel="Services (%)"
                  />
                )}
              </div>
            )}
          </div>

          {/* Sport Results & Feature */}
          <div className="lg:col-span-4">
            <div className="flex items-center justify-between border-b border-neutral-900 dark:border-neutral-200 pb-2 mb-5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-950 dark:text-white">
                Sport
              </h2>
              <button
                type="button"
                onClick={() => navigateToCategory('sport')}
                className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D] cursor-pointer"
              >
                All Sport
              </button>
            </div>

            {articles.find((a) => a.category === 'sport') && (
              <ImageLedCard
                article={articles.find((a) => a.category === 'sport')!}
                showSummary={false}
              />
            )}

            <div className="mt-6 border-t border-neutral-200 dark:border-neutral-800 pt-4 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500">
                Latest Results (Demo)
              </h3>
              {SPORT_FIXTURES.map((fx) => (
                <div
                  key={fx.id}
                  className="flex items-center justify-between gap-3 text-xs border-b border-neutral-100 dark:border-neutral-800/80 pb-2"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                      {fx.homeOrEvent}
                    </div>
                    <div className="text-neutral-500 truncate">{fx.awayOrDetail}</div>
                  </div>
                  <div className="text-right shrink-0 font-mono-tabular">
                    <div className="font-bold text-neutral-950 dark:text-white">
                      {fx.scoreOrResult}
                    </div>
                    <div className="text-[11px] text-neutral-500">{fx.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Culture Feature */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between border-b border-neutral-900 dark:border-neutral-200 pb-2 mb-5">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-neutral-950 dark:text-white">
                Culture
              </h2>
              <button
                type="button"
                onClick={() => navigateToCategory('culture')}
                className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D] cursor-pointer"
              >
                Arts & Film
              </button>
            </div>

            {articles.find((a) => a.category === 'culture') && (
              <ImageLedCard
                article={articles.find((a) => a.category === 'culture')!}
                showSummary
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
