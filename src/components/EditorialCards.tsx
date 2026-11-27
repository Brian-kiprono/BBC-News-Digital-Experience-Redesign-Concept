import React, { useState } from 'react';
import { ArrowRight, Bookmark, Clock, X } from 'lucide-react';
import { AUTHORS } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { Article, Author, DataPoint } from '../types/news';
import { EditorialMedia } from './BrandMark';

/**
 * Breaking News Strip: Selective BBC Red, explicit BREAKING / DEMO label, direct coverage link.
 */
export const BreakingNewsStrip: React.FC<{
  article: Article;
  onDismiss: () => void;
}> = ({ article, onDismiss }) => {
  const { navigate, navigateToArticle } = useNews();

  return (
    <section
      aria-label="Breaking News Demonstration"
      className="bg-[#BB1919] dark:bg-[#9E1414] text-white border-b border-black/15"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-2 flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
          <span className="inline-flex items-center gap-2 self-start shrink-0 bg-white text-[#BB1919] px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider">
            Breaking · Demo
          </span>
          <button
            type="button"
            onClick={() => navigateToArticle(article.id)}
            className="text-left font-sans-ui text-sm sm:text-[15px] font-bold leading-snug hover:underline cursor-pointer"
          >
            {article.title}
          </button>
          <span className="hidden xl:inline text-xs text-white/80 whitespace-nowrap shrink-0">
            {article.locationLabel} · {article.relativeTime}
          </span>
        </div>

        <div className="flex items-center gap-4 shrink-0 self-end md:self-center">
          <button
            type="button"
            onClick={() => navigate({ type: 'live', streamId: 'north-sea-summit-live' })}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-white hover:text-white/80 whitespace-nowrap cursor-pointer"
          >
            <span>Follow Live</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss breaking news banner"
            className="p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

/**
 * Dominant Asymmetric Editorial Hero Story
 */
export const LeadStoryHero: React.FC<{ article: Article }> = ({ article }) => {
  const { navigateToArticle, isSaved, toggleSave } = useNews();
  const saved = isSaved(article.id);
  const author = AUTHORS[article.authorId];

  return (
    <article className="group grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      <div className="lg:col-span-5 flex flex-col justify-between py-0.5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D] mb-2">
            <span>{article.kicker}</span>
            <span aria-hidden="true" className="text-neutral-400">·</span>
            <span className="text-neutral-600 dark:text-neutral-400 font-medium">
              {article.locationLabel}
            </span>
          </div>

          <h1
            onClick={() => navigateToArticle(article.id)}
            className="font-serif-editorial text-2xl sm:text-3xl lg:text-[2.15rem] font-bold leading-[1.14] tracking-tight text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D] transition-colors cursor-pointer"
          >
            {article.title}
          </h1>

          <p className="mt-3 text-sm sm:text-[15.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
            {article.summary}
          </p>

          {article.keyPoints.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-neutral-200 dark:border-neutral-800 pt-3 text-[13px] text-neutral-700 dark:text-neutral-300">
              {article.keyPoints.slice(0, 2).map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 bg-[#BB1919] dark:bg-[#E52D2D] shrink-0" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 min-w-0">
            <span className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
              {author?.name}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums whitespace-nowrap">{article.updatedAt || article.relativeTime}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleSave(article.id)}
              aria-label={saved ? 'Remove bookmark' : 'Save story'}
              className={`p-1.5 transition-colors cursor-pointer ${
                saved
                  ? 'text-[#BB1919] dark:text-[#E52D2D]'
                  : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => navigateToArticle(article.id)}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-950 dark:text-white hover:text-[#BB1919] dark:hover:text-[#E52D2D] whitespace-nowrap cursor-pointer"
            >
              <span>Read Report</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        onClick={() => navigateToArticle(article.id)}
        className="lg:col-span-7 cursor-pointer"
      >
        <EditorialMedia
          imageUrl={article.imageUrl}
          visualPlate={article.visualPlate}
          alt={article.imageCaption}
          aspectClass="aspect-[16/10] lg:h-full lg:max-h-[400px]"
          priority
        />
      </div>
    </article>
  );
};

/**
 * Image-Led Story Card (Clean unboxed metadata, zero badge sandwiches)
 */
export const ImageLedCard: React.FC<{
  article: Article;
  aspectClass?: string;
  showSummary?: boolean;
}> = ({ article, aspectClass = 'aspect-[4/3]', showSummary = true }) => {
  const { navigateToArticle, isSaved, toggleSave } = useNews();
  const saved = isSaved(article.id);

  return (
    <article className="group flex flex-col justify-between h-full">
      <div>
        <div
          onClick={() => navigateToArticle(article.id)}
          className="cursor-pointer mb-3.5"
        >
          <EditorialMedia
            imageUrl={article.imageUrl}
            visualPlate={article.visualPlate}
            alt={article.imageCaption}
            aspectClass={aspectClass}
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-1.5">
          <span className="font-semibold text-[#BB1919] dark:text-[#E52D2D]">
            {article.kicker}
          </span>
          <span aria-hidden="true">·</span>
          <span>{article.locationLabel}</span>
        </div>

        <h3
          onClick={() => navigateToArticle(article.id)}
          className="font-sans-ui text-lg font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D] transition-colors cursor-pointer"
        >
          {article.title}
        </h3>

        {showSummary && (
          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-3">
            {article.summary}
          </p>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-neutral-200/80 dark:border-neutral-800/80 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <div className="flex items-center gap-2 tabular-nums">
          <span>{article.relativeTime}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readingTimeMin} min</span>
        </div>
        <button
          type="button"
          onClick={() => toggleSave(article.id)}
          aria-label={saved ? 'Remove from saved' : 'Save story'}
          className={`p-1 transition-colors cursor-pointer ${
            saved
              ? 'text-[#BB1919] dark:text-[#E52D2D]'
              : 'text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
        </button>
      </div>
    </article>
  );
};

/**
 * Compact Headline Row (Text-led editorial density)
 */
export const CompactStoryRow: React.FC<{ article: Article; index?: number }> = ({
  article,
  index,
}) => {
  const { navigateToArticle } = useNews();

  return (
    <article
      onClick={() => navigateToArticle(article.id)}
      className="group py-3 border-b border-neutral-200 dark:border-neutral-800 last:border-b-0 cursor-pointer"
    >
      <div className="flex items-start gap-3">
        {typeof index === 'number' && (
          <span className="font-serif-editorial text-lg font-bold text-neutral-300 dark:text-neutral-700 tabular-nums leading-none pt-0.5 shrink-0">
            {String(index).padStart(2, '0')}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 dark:text-neutral-400 mb-1">
            <span className="font-semibold text-[#BB1919] dark:text-[#E52D2D] truncate">
              {article.kicker}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{article.relativeTime}</span>
          </div>
          <h4 className="font-sans-ui text-[14px] font-semibold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D] transition-colors">
            {article.title}
          </h4>
        </div>
        <div className="w-20 shrink-0">
          <EditorialMedia
            imageUrl={article.imageUrl}
            visualPlate={article.visualPlate}
            alt={article.imageCaption}
            aspectClass="aspect-[4/3]"
          />
        </div>
      </div>
    </article>
  );
};

/**
 * Analysis / InDepth Feature Card (Serif editorial distinction + story visual)
 */
export const AnalysisFeatureCard: React.FC<{ article: Article }> = ({ article }) => {
  const { navigateToArticle } = useNews();
  const author = AUTHORS[article.authorId];

  return (
    <article
      onClick={() => navigateToArticle(article.id)}
      className="group flex flex-col justify-between bg-white dark:bg-[#17171B] border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition-colors cursor-pointer h-full"
    >
      <div>
        <EditorialMedia
          imageUrl={article.imageUrl}
          visualPlate={article.visualPlate}
          alt={article.imageCaption}
          aspectClass="aspect-[16/9]"
        />
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span className="font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#E52D2D]">
              {article.format === 'indepth' ? 'InDepth' : 'Analysis'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.locationLabel}</span>
          </div>

          <h3 className="font-serif-editorial text-lg sm:text-xl font-semibold leading-snug text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D] transition-colors">
            {article.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-3">
            {article.summary}
          </p>
        </div>
      </div>

      <div className="mx-5 mb-5 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-600 dark:text-neutral-400">
        <span className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
          {author?.name}
        </span>
        <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {article.readingTimeMin} min
        </span>
      </div>
    </article>
  );
};

/**
 * Editorial Pull-Quote Panel (Hairline top/bottom borders, no thick left bar)
 */
export const QuotePanel: React.FC<{ quote: string; attribution: string }> = ({
  quote,
  attribution,
}) => (
  <figure className="my-8 py-6 border-y border-neutral-300 dark:border-neutral-700">
    <blockquote className="font-serif-editorial italic text-xl sm:text-2xl leading-relaxed text-neutral-900 dark:text-neutral-100">
      “{quote}”
    </blockquote>
    <figcaption className="mt-3 text-xs font-medium tracking-wide text-neutral-500 dark:text-neutral-400">
      — {attribution}
    </figcaption>
  </figure>
);

/**
 * Journalist Profile Card
 */
export const JournalistProfileCard: React.FC<{ author: Author }> = ({ author }) => (
  <div className="p-5 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#151518]">
    <div className="flex items-center gap-3.5">
      <div className="flex h-11 w-11 items-center justify-center bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-serif-editorial font-bold text-sm shrink-0">
        {author.initials}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-neutral-950 dark:text-white truncate">
          {author.name}
        </p>
        <p className="text-xs text-neutral-600 dark:text-neutral-400 truncate">
          {author.role}
        </p>
      </div>
    </div>
    <p className="mt-3 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
      {author.bio}
    </p>
    <p className="mt-2 text-[11px] font-medium text-neutral-500 dark:text-neutral-500">
      Desk Location: {author.location}
    </p>
  </div>
);

/**
 * Interactive SVG Editorial Data Visualization with Hover Readout & Tabular Numerals
 */
export const DataVisualizationChart: React.FC<{
  title: string;
  unit: string;
  source: string;
  points: DataPoint[];
  primaryLabel?: string;
  secondaryLabel?: string;
}> = ({
  title,
  unit,
  source,
  points,
  primaryLabel = 'Primary Series',
  secondaryLabel = 'Baseline / Comparison',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxVal = Math.max(...points.map((p) => Math.max(p.value, p.secondary ?? 0))) * 1.15;

  const width = 620;
  const height = 220;
  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const xPos = (i: number) =>
    points.length === 1 ? padL + innerW / 2 : padL + (i / (points.length - 1)) * innerW;
  const yPos = (val: number) => padT + innerH - (val / maxVal) * innerH;

  const primaryPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(i)},${yPos(p.value)}`)
    .join(' ');
  const hasSecondary = points.some((p) => typeof p.secondary === 'number');
  const secondaryPath = hasSecondary
    ? points
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(i)},${yPos(p.secondary ?? 0)}`)
        .join(' ')
    : '';

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : points[points.length - 1];

  return (
    <div className="my-7 p-5 sm:p-6 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
        <div>
          <h4 className="font-sans-ui text-sm font-bold text-neutral-950 dark:text-white">
            {title}
          </h4>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">{source}</p>
        </div>
        <div className="font-mono-tabular text-xs font-semibold text-neutral-900 dark:text-neutral-100">
          {activePoint.label}: {activePoint.value}
          {unit}
          {typeof activePoint.secondary === 'number' && (
            <span className="text-neutral-500 dark:text-neutral-400 ml-2">
              (Ref: {activePoint.secondary}
              {unit})
            </span>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={title}
      >
        {[0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padT + innerH * (1 - ratio);
          const tickVal = Math.round(maxVal * ratio);
          return (
            <g key={ratio}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                className="stroke-neutral-200 dark:stroke-neutral-800"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-neutral-400 text-[10px] font-mono-tabular"
              >
                {tickVal}
              </text>
            </g>
          );
        })}

        {hasSecondary && (
          <path
            d={secondaryPath}
            fill="none"
            className="stroke-neutral-400 dark:stroke-neutral-600"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
        )}
        <path
          d={primaryPath}
          fill="none"
          className="stroke-[#BB1919] dark:stroke-[#E52D2D]"
          strokeWidth="2.75"
        />

        {points.map((p, i) => {
          const cx = xPos(i);
          const cy = yPos(p.value);
          const isHovered = hoveredIdx === i;
          return (
            <g
              key={p.label}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              className="cursor-pointer"
            >
              <rect
                x={cx - 24}
                y={padT}
                width={48}
                height={innerH + padB}
                fill="transparent"
              />
              {typeof p.secondary === 'number' && (
                <circle
                  cx={cx}
                  cy={yPos(p.secondary)}
                  r={isHovered ? 4.5 : 3}
                  className="fill-neutral-500 dark:fill-neutral-400"
                />
              )}
              <circle
                cx={cx}
                cy={cy}
                r={isHovered ? 6 : 4}
                className="fill-[#BB1919] dark:fill-[#E52D2D] stroke-white dark:stroke-[#141418]"
                strokeWidth="2"
              />
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-mono-tabular"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-3 flex flex-wrap items-center gap-5 text-[11px] text-neutral-600 dark:text-neutral-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 bg-[#BB1919] dark:bg-[#E52D2D]" />
          {primaryLabel}
        </span>
        {hasSecondary && (
          <span className="inline-flex items-center gap-2">
            <span className="h-0.5 w-4 border-t-2 border-dashed border-neutral-500" />
            {secondaryLabel}
          </span>
        )}
      </div>
    </div>
  );
};
