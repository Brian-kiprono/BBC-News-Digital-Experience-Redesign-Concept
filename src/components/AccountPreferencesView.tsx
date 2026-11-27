import React from 'react';
import {
  Bookmark,
  History,
  Settings,
  Trash2,
  User,
} from 'lucide-react';
import { CATEGORY_META } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId, RegionId } from '../types/news';
import { ImageLedCard } from './EditorialCards';

const REGION_OPTIONS: { id: RegionId; label: string }[] = [
  { id: 'global', label: 'Global Edition' },
  { id: 'uk', label: 'United Kingdom' },
  { id: 'africa', label: 'Africa' },
  { id: 'asia', label: 'Asia' },
  { id: 'europe', label: 'Europe' },
  { id: 'middle-east', label: 'Middle East' },
  { id: 'us-canada', label: 'US & Canada' },
  { id: 'latin-america', label: 'Latin America' },
  { id: 'australia', label: 'Australia' },
];

const TOPIC_CHOICES: CategoryId[] = [
  'world',
  'uk',
  'africa',
  'business',
  'innovation',
  'earth',
  'culture',
  'sport',
  'indepth',
];

export const AccountPreferencesView: React.FC<{
  activeTab: 'saved' | 'history' | 'preferences';
}> = ({ activeTab }) => {
  const {
    articles,
    savedIds,
    history,
    clearHistory,
    preferences,
    updatePreferences,
    navigate,
    navigateToArticle,
  } = useNews();

  const savedArticles = articles.filter((a) => savedIds.includes(a.id));

  const toggleTopic = (cat: CategoryId) => {
    const exists = preferences.preferredCategories.includes(cat);
    const next = exists
      ? preferences.preferredCategories.filter((c) => c !== cat)
      : [...preferences.preferredCategories, cat];
    updatePreferences({ preferredCategories: next });
  };

  return (
    <div className="pb-20">
      <section className="border-b border-neutral-200 dark:border-neutral-800 bg-[#F6F6F4] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{preferences.demoAccountName}</span>
              </div>
              <h1 className="mt-1 font-serif-editorial text-3xl font-bold text-neutral-950 dark:text-white">
                Your Reading Workspace & Preferences
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                All bookmarks, reading history, and appearance preferences are stored locally in your browser. No registration required.
              </p>
            </div>
          </div>

          <div role="tablist" aria-label="Account sections" className="mt-6 flex flex-wrap gap-2">
            {(
              [
                ['saved', `Saved Stories (${savedArticles.length})`, Bookmark],
                ['history', `Reading History (${history.length})`, History],
                ['preferences', 'Preferences & Appearance', Settings],
              ] as const
            ).map(([id, label, Icon]) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => navigate({ type: 'account', tab: id })}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                      : 'bg-white dark:bg-[#1C1C21] border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 pt-10">
        {activeTab === 'saved' && (
          <div>
            {savedArticles.length === 0 ? (
              <div className="p-8 border border-neutral-200 dark:border-neutral-800 text-center">
                <h2 className="font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white">
                  No saved stories yet
                </h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  Click the bookmark icon on any story card or article page to save it for later reading.
                </p>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'home' })}
                  className="mt-5 px-5 py-2.5 bg-[#BB1919] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Browse Top Stories
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {savedArticles.map((art) => (
                  <ImageLedCard key={art.id} article={art} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800 mb-6">
              <h2 className="font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                Recently Read Demonstration Stories
              </h2>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:border-[#BB1919] hover:text-[#BB1919] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear History</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="p-8 border border-neutral-200 dark:border-neutral-800 text-center text-sm text-neutral-600 dark:text-neutral-400">
                Your local reading history is currently empty.
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {history.map((entry) => {
                  const art = articles.find((a) => a.id === entry.articleId);
                  if (!art) return null;
                  return (
                    <div
                      key={`${entry.articleId}-${entry.visitedAt}`}
                      onClick={() => navigateToArticle(art.id)}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-neutral-50 dark:hover:bg-neutral-900/40 px-2 -mx-2 cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-semibold text-[#BB1919] dark:text-[#E52D2D]">
                          {art.kicker}
                        </span>
                        <h3 className="font-serif-editorial text-lg font-bold text-neutral-950 dark:text-white">
                          {art.title}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs text-neutral-500 shrink-0">
                        Read {new Date(entry.visitedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'preferences' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Theme & Reading Comfort */}
            <div className="space-y-6 p-6 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
              <h2 className="font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white">
                Appearance & Reading Comfort
              </h2>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  Theme Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['light', 'dark', 'system'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => updatePreferences({ theme: t })}
                      className={`py-2 px-3 text-xs font-semibold capitalize border cursor-pointer ${
                        preferences.theme === t
                          ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                          : 'bg-white dark:bg-[#1C1C21] border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  Default Article Font Size
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      ['sm', 'Compact (16px)'],
                      ['md', 'Standard (18px)'],
                      ['lg', 'Large (20px)'],
                    ] as const
                  ).map(([sz, label]) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => updatePreferences({ fontSize: sz })}
                      className={`py-2 px-3 text-xs font-semibold border cursor-pointer ${
                        preferences.fontSize === sz
                          ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-neutral-950'
                          : 'bg-white dark:bg-[#1C1C21] border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-profile-name"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                >
                  Local Reader Profile Label
                </label>
                <input
                  id="demo-profile-name"
                  type="text"
                  value={preferences.demoAccountName}
                  onChange={(e) => updatePreferences({ demoAccountName: e.target.value })}
                  className="w-full px-3 py-2 text-sm bg-white dark:bg-[#1C1C21] border border-neutral-300 dark:border-neutral-700 text-neutral-950 dark:text-white"
                />
              </div>
            </div>

            {/* Regional & Topic Preferences */}
            <div className="space-y-6 p-6 border border-neutral-200 dark:border-neutral-800 bg-[#F9F9F7] dark:bg-[#141418]">
              <h2 className="font-serif-editorial text-xl font-bold text-neutral-950 dark:text-white">
                Edition, Topics & Alerts
              </h2>

              <div>
                <label
                  htmlFor="preferred-region-select"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2"
                >
                  Preferred Edition / Region
                </label>
                <select
                  id="preferred-region-select"
                  value={preferences.preferredRegion}
                  onChange={(e) =>
                    updatePreferences({ preferredRegion: e.target.value as RegionId })
                  }
                  className="w-full px-3 py-2.5 text-sm bg-white dark:bg-[#1C1C21] border border-neutral-300 dark:border-neutral-700 text-neutral-950 dark:text-white"
                >
                  {REGION_OPTIONS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  Followed Sections
                </span>
                <div className="flex flex-wrap gap-2">
                  {TOPIC_CHOICES.map((cat) => {
                    const active = preferences.preferredCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleTopic(cat)}
                        className={`px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                          active
                            ? 'bg-[#BB1919] text-white border-[#BB1919]'
                            : 'bg-white dark:bg-[#1C1C21] border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
                        }`}
                      >
                        {CATEGORY_META[cat].title}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
                <label className="flex items-center justify-between gap-4 text-sm cursor-pointer">
                  <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                    In-app demonstration breaking news alerts
                  </span>
                  <input
                    type="checkbox"
                    checked={preferences.notificationsEnabled}
                    onChange={(e) =>
                      updatePreferences({ notificationsEnabled: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#BB1919]"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 text-sm cursor-pointer">
                  <span className="text-neutral-800 dark:text-neutral-200 font-medium">
                    Only notify for major global developments
                  </span>
                  <input
                    type="checkbox"
                    checked={preferences.breakingAlertsOnly}
                    onChange={(e) =>
                      updatePreferences({ breakingAlertsOnly: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#BB1919]"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
