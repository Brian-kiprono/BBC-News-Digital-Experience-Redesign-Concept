import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Pause,
  Play,
  Plus,
  Radio,
} from 'lucide-react';
import { useNews } from '../context/NewsContext';
import { LiveUpdateStatus } from '../types/news';
import { EditorialMedia } from './BrandMark';
import { ImageLedCard } from './EditorialCards';

export const LiveCoverageView: React.FC<{ streamId?: string }> = ({ streamId }) => {
  const {
    liveStreams,
    articles,
    autoLiveEnabled,
    setAutoLiveEnabled,
    injectSimulatedUpdate,
    navigate,
  } = useNews();

  const activeStream =
    liveStreams.find((s) => s.id === streamId) || liveStreams[0];

  const [statusFilter, setStatusFilter] = useState<'All' | LiveUpdateStatus>('All');

  const filteredUpdates = useMemo(() => {
    if (statusFilter === 'All') return activeStream.updates;
    return activeStream.updates.filter((u) => u.status === statusFilter);
  }, [activeStream.updates, statusFilter]);

  const relatedStories = articles
    .filter((a) => a.category === activeStream.category || a.secondaryCategories?.includes(activeStream.category))
    .slice(0, 3);

  const renderStatusBadge = (status: LiveUpdateStatus) => {
    switch (status) {
      case 'Confirmed':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            Confirmed
          </span>
        );
      case 'Developing':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#BB1919] dark:text-[#FF6B6B]">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Developing
          </span>
        );
      case 'Analysis':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Analysis
          </span>
        );
    }
  };

  return (
    <div className="pb-20">
      {/* Live Stream Switcher Bar */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mr-2">
              Live Desks (Demo):
            </span>
            {liveStreams.map((stream) => {
              const isSelected = stream.id === activeStream.id;
              return (
                <button
                  key={stream.id}
                  type="button"
                  onClick={() => navigate({ type: 'live', streamId: stream.id })}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white'
                      : 'bg-white dark:bg-[#1C1C21] text-neutral-700 dark:text-neutral-300 border-neutral-300 dark:border-neutral-700'
                  }`}
                >
                  {stream.location}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoLiveEnabled(!autoLiveEnabled)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer transition-colors ${
                autoLiveEnabled
                  ? 'border-[#BB1919] bg-[#BB1919] text-white'
                  : 'border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 bg-white dark:bg-[#1C1C21]'
              }`}
            >
              {autoLiveEnabled ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{autoLiveEnabled ? 'Auto-Updates On' : 'Enable Auto-Updates'}</span>
            </button>

            <button
              type="button"
              onClick={() => injectSimulatedUpdate(activeStream.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 hover:bg-neutral-700 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Simulate New Update</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Header Masthead */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-8 pb-8 border-b border-neutral-200 dark:border-neutral-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 bg-[#BB1919] text-white px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider">
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  Live · Demonstration Feed
                </span>
                <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                  {activeStream.location}
                </span>
              </div>

              <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold leading-[1.15] text-neutral-950 dark:text-white">
                {activeStream.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">
                {activeStream.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
              Editorial Note: Simulated live timeline created for this redesign demonstration. Updates clearly separate confirmed facts, developing reports, and correspondent analysis.
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialMedia
              imageUrl={activeStream.imageUrl}
              visualPlate={activeStream.visualPlate}
              alt={activeStream.title}
              aspectClass="aspect-[16/10] lg:h-full"
              priority
            />
          </div>
        </div>
      </section>

      {/* Main Live Timeline & Key Developments */}
      <section className="mx-auto max-w-[1320px] px-4 sm:px-6 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Key Developments Sticky Summary */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-4">
                Key Developments
              </h2>
              <ul className="space-y-3.5 text-sm text-neutral-800 dark:text-neutral-200">
                {activeStream.keyDevelopments.map((kd, i) => (
                  <li key={i} className="flex items-start gap-3 leading-snug">
                    <span className="font-mono-tabular text-xs font-bold text-[#BB1919] dark:text-[#E52D2D] mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>{kd}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 border border-neutral-200 dark:border-neutral-800">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-3">
                Verification Legend
              </h3>
              <div className="space-y-2.5 text-xs text-neutral-600 dark:text-neutral-300">
                <div>{renderStatusBadge('Confirmed')} — Verified from official documents or two independent sources.</div>
                <div>{renderStatusBadge('Developing')} — Active reporting subject to ongoing corroboration.</div>
                <div>{renderStatusBadge('Analysis')} — Expert interpretation from specialist correspondents.</div>
              </div>
            </div>
          </aside>

          {/* Right: Filterable Chronological Timeline */}
          <div className="lg:col-span-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800 mb-6">
              <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                Reporting Timeline ({filteredUpdates.length})
              </h2>

              <div role="tablist" aria-label="Filter live updates by verification status" className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Confirmed', 'Developing', 'Analysis'] as const).map((st) => {
                  const active = statusFilter === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950 dark:border-white'
                          : 'border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:border-neutral-900'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-6">
              {filteredUpdates.map((upd) => (
                <article
                  key={upd.id}
                  className={`p-6 border transition-colors ${
                    upd.isKeyEvent
                      ? 'border-neutral-900 dark:border-neutral-500 bg-[#F9F9F7] dark:bg-[#17171B]'
                      : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111114]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono-tabular text-xs font-bold px-2 py-0.5 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950">
                        {upd.timestamp}
                      </span>
                      {renderStatusBadge(upd.status)}
                    </div>
                    {upd.location && (
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">
                        {upd.location}
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white leading-snug">
                    {upd.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {upd.body}
                  </p>

                  {upd.imageUrl && (
                    <figure className="mt-4">
                      <EditorialMedia
                        imageUrl={upd.imageUrl}
                        visualPlate="photo-north-sea"
                        alt={upd.imageCaption || upd.title}
                        aspectClass="aspect-[16/9]"
                      />
                      {upd.imageCaption && (
                        <figcaption className="mt-1.5 text-xs italic font-serif-editorial text-neutral-500">
                          {upd.imageCaption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {upd.reporter && (
                    <div className="mt-4 pt-3 border-t border-neutral-200/80 dark:border-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                      Reported by {upd.reporter}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Related Coverage */}
        {relatedStories.length > 0 && (
          <div className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
            <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white mb-6">
              Background & Related Reports
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedStories.map((s) => (
                <ImageLedCard key={s.id} article={s} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
