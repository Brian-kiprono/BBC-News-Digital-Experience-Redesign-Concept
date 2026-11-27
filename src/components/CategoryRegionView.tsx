import React, { useMemo, useState } from 'react';
import {
  CATEGORY_META,
  MARKET_METRICS,
  SPORT_FIXTURES,
} from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId } from '../types/news';
import {
  AnalysisFeatureCard,
  CompactStoryRow,
  DataVisualizationChart,
  ImageLedCard,
  LeadStoryHero,
} from './EditorialCards';

const WORLD_REGIONS: { id: CategoryId; label: string }[] = [
  { id: 'world', label: 'All World' },
  { id: 'africa', label: 'Africa' },
  { id: 'asia', label: 'Asia' },
  { id: 'europe', label: 'Europe' },
  { id: 'middle-east', label: 'Middle East' },
  { id: 'us-canada', label: 'US & Canada' },
  { id: 'latin-america', label: 'Latin America' },
  { id: 'australia', label: 'Australia' },
];

const BUSINESS_SUBTABS = ['All Business', 'Global Markets', 'Economy', 'Tech & Energy'] as const;

export const CategoryRegionView: React.FC<{ category: CategoryId }> = ({ category }) => {
  const { articles, navigateToCategory } = useNews();
  const [businessSubtab, setBusinessSubtab] = useState<(typeof BUSINESS_SUBTABS)[number]>('All Business');

  const meta = CATEGORY_META[category] || CATEGORY_META.news;
  const isWorldOrRegion = WORLD_REGIONS.some((r) => r.id === category);

  const matchingArticles = useMemo(() => {
    if (category === 'news' || category === 'world') return articles;
    const direct = articles.filter(
      (a) => a.category === category || a.secondaryCategories?.includes(category)
    );
    return direct.length > 0 ? direct : articles.slice(0, 4);
  }, [articles, category]);

  const leadStory = matchingArticles[0];
  const secondaryStories = matchingArticles.slice(1, 5);
  const additionalStories = articles
    .filter((a) => !matchingArticles.some((m) => m.id === a.id))
    .slice(0, 4);

  const marketChartArticle = articles.find((a) => a.id === 'frankfurt-rate-outlook');

  return (
    <div className="pb-20">
      {/* Contextual Regional Sub-Navigation when viewing World or any Region */}
      {isWorldOrRegion && (
        <div className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mr-2 shrink-0">
              Regions:
            </span>
            {WORLD_REGIONS.map((reg) => {
              const active = reg.id === category;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => navigateToCategory(reg.id)}
                  className={`px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                      : 'border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-neutral-900'
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Header */}
      <section className="border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0E0E10]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-8 sm:py-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
                {meta.subtitle}
              </p>
              <h1 className="mt-1 font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 dark:text-white">
                {meta.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                {meta.description}
              </p>
            </div>

            {category === 'africa' && (
              <div className="p-4 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418] text-xs max-w-xs">
                <div className="font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#E52D2D]">
                  Regional Desks
                </div>
                <div className="mt-1 text-neutral-700 dark:text-neutral-300">
                  Nairobi · Lagos · Cape Town · Addis Ababa · Abidjan
                </div>
              </div>
            )}
          </div>

          {category === 'business' && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {BUSINESS_SUBTABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setBusinessSubtab(tab)}
                  className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                    businessSubtab === tab
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                      : 'border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Special Category Widgets: Business Markets or Sport Scoreboard */}
      {category === 'business' && (
        <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 p-4 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
            {MARKET_METRICS.map((m) => (
              <div key={m.symbol}>
                <div className="text-[11px] font-bold text-neutral-500">
                  {m.symbol} · {m.name}
                </div>
                <div className="mt-1 flex items-baseline justify-between font-mono-tabular">
                  <span className="text-sm font-bold text-neutral-950 dark:text-white">{m.value}</span>
                  <span
                    className={`text-xs font-semibold ${
                      m.isPositive ? 'text-emerald-700 dark:text-emerald-400' : 'text-[#BB1919] dark:text-[#FF6B6B]'
                    }`}
                  >
                    {m.change}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {category === 'sport' && (
        <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-8">
          <div className="p-5 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-4">
              Competition Scoreboard & Results (Demonstration)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {SPORT_FIXTURES.map((fx) => (
                <div
                  key={fx.id}
                  className="p-3.5 bg-white dark:bg-[#1B1B20] border border-neutral-200 dark:border-neutral-800"
                >
                  <div className="text-[11px] font-semibold text-neutral-500">{fx.competition}</div>
                  <div className="mt-1 font-bold text-sm text-neutral-950 dark:text-white">
                    {fx.homeOrEvent}
                  </div>
                  <div className="text-xs text-neutral-600 dark:text-neutral-400">{fx.awayOrDetail}</div>
                  <div className="mt-2 pt-2 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between font-mono-tabular text-xs">
                    <span className="font-bold text-[#BB1919] dark:text-[#E52D2D]">{fx.scoreOrResult}</span>
                    <span className="text-neutral-500">{fx.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Category Lead + Stories */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-10">
        {leadStory && (
          <div className="pb-10 border-b border-neutral-200 dark:border-neutral-800">
            <LeadStoryHero article={leadStory} />
          </div>
        )}

        {/* Secondary Grid + Sidebar */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6">
              Latest in {meta.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {secondaryStories.map((story) => (
                <ImageLedCard key={story.id} article={story} />
              ))}
            </div>

            {category === 'business' && marketChartArticle?.chartData && (
              <div className="mt-8">
                <DataVisualizationChart
                  title={marketChartArticle.chartData.title}
                  unit={marketChartArticle.chartData.unit}
                  source={marketChartArticle.chartData.source}
                  points={marketChartArticle.chartData.points}
                  primaryLabel="Core Goods (%)"
                  secondaryLabel="Services (%)"
                />
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-8 lg:border-l lg:border-neutral-200 dark:lg:border-neutral-800 lg:pl-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] pb-3 border-b border-neutral-200 dark:border-neutral-800 mb-4">
                Analysis & Global Context
              </h3>
              {matchingArticles[0] && <AnalysisFeatureCard article={matchingArticles[0]} />}
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 pb-3 border-b border-neutral-200 dark:border-neutral-800 mb-2">
                Related Global Coverage
              </h3>
              {additionalStories.map((item, i) => (
                <CompactStoryRow key={item.id} article={item} index={i + 1} />
              ))}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
