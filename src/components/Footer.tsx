import React from 'react';
import { X } from 'lucide-react';
import { CATEGORY_META } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId } from '../types/news';
import { BBCLogoMark } from './BrandMark';

export const Footer: React.FC = () => {
  const { navigate, navigateToCategory, setProjectModalOpen } = useNews();

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-neutral-800">
          <button
            type="button"
            onClick={() => navigate({ type: 'home' })}
            className="flex items-center gap-3 self-start cursor-pointer"
            aria-label="BBC News Home"
          >
            <BBCLogoMark size="md" inverted />
            <span className="font-sans-ui text-sm font-extrabold tracking-[0.14em] uppercase text-white">
              News
            </span>
          </button>

          <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
            Independent Digital Product Redesign Concept. Created with curated demonstration journalism—not an official BBC publication or live news service.
          </p>
        </div>

        <div className="py-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 text-xs">
          <div>
            <h3 className="font-bold uppercase tracking-widest text-white mb-3">
              Global Regions
            </h3>
            <ul className="space-y-2">
              {(['africa', 'asia', 'europe', 'middle-east', 'us-canada', 'latin-america', 'australia'] as CategoryId[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => navigateToCategory(cat)}
                      className="hover:text-white hover:underline cursor-pointer"
                    >
                      {CATEGORY_META[cat].title}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-widest text-white mb-3">
              News & Topics
            </h3>
            <ul className="space-y-2">
              {(['news', 'uk', 'business', 'innovation', 'earth', 'culture', 'sport'] as CategoryId[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => navigateToCategory(cat)}
                      className="hover:text-white hover:underline cursor-pointer"
                    >
                      {CATEGORY_META[cat].title}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-widest text-white mb-3">
              Special Desks
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'live' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Live Coverage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'verify' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  BBC Verify (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCategory('indepth')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  InDepth Journalism
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'video' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Video & Audio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCategory('pictures')}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  In Pictures
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-widest text-white mb-3">
              Reader Tools
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'search', query: '' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Search Archive
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'account', tab: 'saved' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Saved Articles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'account', tab: 'history' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Reading History
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ type: 'account', tab: 'preferences' })}
                  className="hover:text-white hover:underline cursor-pointer"
                >
                  Theme & Preferences
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold uppercase tracking-widest text-white mb-3">
              Project Disclosure
            </h3>
            <p className="text-neutral-400 leading-relaxed mb-3">
              Designed as an architectural & editorial concept exploring the future of global digital journalism.
            </p>
            <button
              type="button"
              onClick={() => setProjectModalOpen(true)}
              className="text-white font-semibold underline hover:text-[#FF6B6B] cursor-pointer"
            >
              Read Concept Notes
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-neutral-500">
          <span>
            BBC News Digital Experience Redesign Concept · Independent Demonstration Prototype
          </span>
          <span>
            No external user tracking · Preferences stored locally on your device
          </span>
        </div>
      </div>
    </footer>
  );
};

export const ProjectInfoModal: React.FC = () => {
  const { projectModalOpen, setProjectModalOpen } = useNews();
  if (!projectModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="About This Redesign Concept"
      onClick={() => setProjectModalOpen(false)}
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg bg-white dark:bg-[#16161B] border border-neutral-300 dark:border-neutral-700 p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D]">
              Project Information
            </span>
            <h2 className="mt-1 font-serif-editorial text-2xl font-bold text-neutral-950 dark:text-white">
              Independent BBC News Redesign Concept
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setProjectModalOpen(false)}
            aria-label="Close modal"
            className="p-1 text-neutral-500 hover:text-neutral-950 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            This application is an independent digital product and editorial design concept exploring how BBC News could present global journalism, live verification, regional reporting, and long-form reading.
          </p>
          <p>
            <strong>Editorial Integrity Notice:</strong> It is not an authorized BBC product. All headlines, live timelines, market tickers, correspondent names, and BBC Verify case files are clearly labeled demonstration content created solely for this prototype.
          </p>
          <p>
            <strong>Interactive Capabilities:</strong> Try the live coverage simulator, interactive SVG data charts, BBC Verify before/after geolocation slider, canvas broadcast video player with captions, full-text search (<kbd className="font-mono-tabular px-1 border border-neutral-300 dark:border-neutral-700">/</kbd>), dark mode, and local bookmarks.
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => setProjectModalOpen(false)}
            className="px-5 py-2 bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Return to Edition
          </button>
        </div>
      </div>
    </div>
  );
};

export const ToastContainer: React.FC = () => {
  const { toasts } = useNews();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 px-4 py-2.5 text-xs font-semibold shadow-lg border border-neutral-800 dark:border-neutral-200"
        >
          {t.text}
        </div>
      ))}
    </div>
  );
};
