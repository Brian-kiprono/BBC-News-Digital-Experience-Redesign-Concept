import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Share2,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AUTHORS, CATEGORY_META } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { EditorialMedia } from './BrandMark';
import {
  DataVisualizationChart,
  ImageLedCard,
  JournalistProfileCard,
  QuotePanel,
} from './EditorialCards';

export const ArticleView: React.FC<{ articleId: string }> = ({ articleId }) => {
  const {
    articles,
    navigate,
    navigateToCategory,
    navigateToArticle,
    isSaved,
    toggleSave,
    preferences,
    updatePreferences,
    showToast,
  } = useNews();

  const article = articles.find((a) => a.id === articleId) || articles[0];
  const author = AUTHORS[article.authorId];
  const saved = isSaved(article.id);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Reading progress tracker
  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setScrollProgress(pct);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [articleId]);

  // Stop speech synthesis when leaving article
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [articleId]);

  const handleCopyLink = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      showToast('Article link copied to clipboard');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast('Link ready: ' + url);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: window.location.href,
        });
        return;
      } catch {
        /* fallback to copy */
      }
    }
    handleCopyLink();
  };

  const toggleListen = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Audio narration unavailable in this browser');
      return;
    }
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const text = `${article.title}. ${article.summary}. ${article.sections
      .map((s) => `${s.heading ? s.heading + '. ' : ''}${s.paragraphs.join(' ')}`)
      .join(' ')}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
    showToast('Reading article aloud (browser voice)');
  };

  const cycleFontSize = (nextSize: 'sm' | 'md' | 'lg') => {
    updatePreferences({ fontSize: nextSize });
  };

  const proseSizeClass =
    preferences.fontSize === 'sm'
      ? 'text-[16px] leading-[1.7]'
      : preferences.fontSize === 'lg'
      ? 'text-[20px] leading-[1.8]'
      : 'text-[18px] leading-[1.75]';

  const relatedArticles = article.relatedIds
    .map((id) => articles.find((a) => a.id === id))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="pb-20">
      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[#BB1919] dark:bg-[#E52D2D] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Article Header Container */}
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-6">
          <button
            type="button"
            onClick={() => navigate({ type: 'home' })}
            className="inline-flex items-center gap-1 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </button>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <button
            type="button"
            onClick={() => navigateToCategory(article.category)}
            className="font-semibold text-[#BB1919] dark:text-[#E52D2D] hover:underline cursor-pointer"
          >
            {CATEGORY_META[article.category]?.title || article.kicker}
          </button>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="truncate">{article.locationLabel}</span>
        </nav>

        {/* Headline & Deck */}
        <header className="max-w-[840px]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#E52D2D] mb-3">
            <span>{article.kicker}</span>
            <span aria-hidden="true" className="text-neutral-400">·</span>
            <span className="text-neutral-600 dark:text-neutral-400 font-semibold normal-case tracking-normal">
              Demonstration Journalism Concept
            </span>
          </div>

          <h1 className="font-serif-editorial text-3xl sm:text-4xl lg:text-[3rem] font-bold leading-[1.12] tracking-tight text-neutral-950 dark:text-white">
            {article.title}
          </h1>

          <p className="mt-5 text-lg sm:text-xl leading-relaxed text-neutral-700 dark:text-neutral-300">
            {article.summary}
          </p>

          {/* Byline & Timestamps + Reading Toolbar */}
          <div className="mt-7 py-4 border-y border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
              <span className="font-bold text-neutral-950 dark:text-white">
                By {author?.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{author?.role}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{article.updatedAt || article.relativeTime}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTimeMin} min read
              </span>
            </div>

            {/* Functional Reader Controls */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="group"
                aria-label="Adjust article text size"
                className="inline-flex items-center border border-neutral-200 dark:border-neutral-700"
              >
                <span className="px-2 text-neutral-400" aria-hidden="true">
                  <Type className="h-3.5 w-3.5" />
                </span>
                {(['sm', 'md', 'lg'] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => cycleFontSize(sz)}
                    aria-label={`Set text size ${sz}`}
                    aria-pressed={preferences.fontSize === sz}
                    className={`px-2 py-1 text-xs font-bold uppercase cursor-pointer transition-colors ${
                      preferences.fontSize === sz
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950'
                        : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={toggleListen}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  isSpeaking
                    ? 'bg-[#BB1919] text-white border-[#BB1919]'
                    : 'border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                <span>{isSpeaking ? 'Stop Audio' : 'Listen'}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleSave(article.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                  saved
                    ? 'border-[#BB1919] text-[#BB1919] dark:border-[#E52D2D] dark:text-[#E52D2D]'
                    : 'border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>

              <button
                type="button"
                onClick={handleNativeShare}
                aria-label="Share article"
                className="inline-flex items-center justify-center p-1.5 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* Full-Width Hero Image with Caption & Credit */}
        <figure className="mt-8">
          <EditorialMedia
            imageUrl={article.imageUrl}
            visualPlate={article.visualPlate}
            alt={article.imageCaption}
            aspectClass="aspect-[16/9]"
            priority
          />
          <figcaption className="mt-2.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800 pb-3">
            <span className="font-serif-editorial italic">{article.imageCaption}</span>
            <span className="shrink-0 font-medium">Credit: {article.imageCredit}</span>
          </figcaption>
        </figure>

        {/* Asymmetric Reading Body (70% Prose / 30% Context Rail) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="max-w-[68ch]">
              {article.sections.map((section, sIdx) => (
                <section key={sIdx} className={sIdx > 0 ? 'mt-8' : ''}>
                  {section.heading && (
                    <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white mb-4">
                      {section.heading}
                    </h2>
                  )}
                  <div className={`space-y-5 font-serif-editorial text-neutral-800 dark:text-neutral-200 ${proseSizeClass}`}>
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className={sIdx === 0 && pIdx === 0 ? 'editorial-dropcap' : undefined}
                      >
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Insert Pull Quote after first section */}
                  {sIdx === 0 && article.pullQuote && (
                    <QuotePanel
                      quote={article.pullQuote.quote}
                      attribution={article.pullQuote.attribution}
                    />
                  )}
                </section>
              ))}

              {/* Embedded Data Visualization when relevant */}
              {article.chartData && (
                <DataVisualizationChart
                  title={article.chartData.title}
                  unit={article.chartData.unit}
                  source={article.chartData.source}
                  points={article.chartData.points}
                />
              )}

              {/* Embedded Interactive Chronology Timeline when relevant */}
              {article.timeline && article.timeline.length > 0 && (
                <div className="my-10 p-6 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-5">
                    Key Chronology
                  </h3>
                  <ol className="space-y-4">
                    {article.timeline.map((step, i) => (
                      <li
                        key={i}
                        className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 border-b border-neutral-200 dark:border-neutral-800 last:border-b-0 pb-4 last:pb-0"
                      >
                        <span className="sm:col-span-3 font-mono-tabular text-xs font-bold text-neutral-900 dark:text-white">
                          {step.year}
                        </span>
                        <div className="sm:col-span-9">
                          <div className="text-sm font-bold text-neutral-950 dark:text-white">
                            {step.title}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>

          {/* Margin Context Rail */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Key Points Summary */}
            <div className="p-5 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#151518]">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-4">
                At a Glance
              </h3>
              <ul className="space-y-3 text-sm text-neutral-800 dark:text-neutral-200">
                {article.keyPoints.map((kp, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="font-mono-tabular text-xs font-bold text-[#BB1919] dark:text-[#E52D2D] mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{kp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {author && <JournalistProfileCard author={author} />}

            {/* Related Coverage List */}
            {relatedArticles.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 pb-3 border-b border-neutral-200 dark:border-neutral-800 mb-4">
                  Related Coverage
                </h3>
                <div className="space-y-5">
                  {relatedArticles.map((rel) => (
                    <div
                      key={rel.id}
                      onClick={() => navigateToArticle(rel.id)}
                      className="group cursor-pointer pb-4 border-b border-neutral-200 dark:border-neutral-800 last:border-b-0"
                    >
                      <div className="text-[11px] font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                        {rel.kicker} · {rel.relativeTime}
                      </div>
                      <h4 className="mt-1 text-sm font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-[#BB1919] dark:group-hover:text-[#E52D2D]">
                        {rel.title}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Continue Reading Grid */}
        {relatedArticles.length > 0 && (
          <section aria-label="More on this topic" className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
            <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white mb-6">
              Continue Reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map((rel) => (
                <ImageLedCard key={rel.id} article={rel} showSummary />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
};
