import React from 'react';
import {
  Bookmark,
  ChevronDown,
  Menu,
  Moon,
  Play,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react';
import { CATEGORY_META, NAV_CATEGORIES } from '../data/editorialData';
import { useNews } from '../context/NewsContext';
import { CategoryId } from '../types/news';
import { BBCLogoMark } from './BrandMark';

export const Header: React.FC = () => {
  const {
    view,
    navigate,
    navigateToCategory,
    savedIds,
    resolvedTheme,
    updatePreferences,
    setSearchOpen,
    megaMenuOpen,
    setMegaMenuOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
    setProjectModalOpen,
  } = useNews();

  const activeCategory: CategoryId | null =
    view.type === 'home'
      ? 'home'
      : view.type === 'category'
      ? view.category
      : view.type === 'live'
      ? 'live'
      : view.type === 'video'
      ? 'video'
      : view.type === 'verify'
      ? 'verify'
      : null;

  const primaryItems = NAV_CATEGORIES.filter((c) => c.group === 'primary');
  const secondaryItems = NAV_CATEGORIES.filter((c) => c.group === 'secondary');

  const toggleTheme = () => {
    updatePreferences({ theme: resolvedTheme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-[#0E0E10] border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      {/* Row 1: Compact Global Utility Bar (48px height for clean laptop fit & mobile sticky cap) */}
      <div className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex h-12 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Official BBC Brand Mark + Service Links */}
          <div className="flex items-center gap-5 min-w-0">
            <button
              type="button"
              onClick={() => navigate({ type: 'home' })}
              className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BB1919] shrink-0 cursor-pointer"
              aria-label="BBC News Home"
            >
              <BBCLogoMark size="sm" />
              <span className="hidden sm:inline-block h-4 w-px bg-neutral-300 dark:bg-neutral-700" aria-hidden="true" />
              <span className="font-sans-ui text-[13px] font-extrabold tracking-[0.14em] uppercase text-[#BB1919] dark:text-[#E52D2D] whitespace-nowrap">
                News
              </span>
            </button>

            <nav aria-label="BBC Services" className="hidden lg:flex items-center gap-4 text-[12.5px] font-medium text-neutral-600 dark:text-neutral-400">
              {(['news', 'sport', 'earth', 'business', 'innovation'] as CategoryId[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => navigateToCategory(cat)}
                  className={`whitespace-nowrap shrink-0 py-0.5 border-b-2 transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? 'border-[#BB1919] text-neutral-950 dark:text-white font-semibold'
                      : 'border-transparent hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {CATEGORY_META[cat].title}
                </button>
              ))}
            </nav>
          </div>

          {/* Right: Functional Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate({ type: 'live' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase bg-[#BB1919] text-white hover:bg-[#991111] dark:bg-[#E52D2D] dark:hover:bg-[#ff4242] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#BB1919]"
            >
              <Play className="h-3 w-3 fill-current" aria-hidden="true" />
              <span>Watch Live</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search BBC News"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-200 bg-neutral-100 dark:bg-neutral-800/80 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919]"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden xl:inline-block font-mono-tabular text-[10px] text-neutral-500 dark:text-neutral-400">
                /
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => navigate({ type: 'account', tab: 'saved' })}
              aria-label={`Saved stories and preferences (${savedIds.length} saved)`}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919]"
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Saved</span>
              <span className="font-mono-tabular text-[11px] text-neutral-500 dark:text-neutral-400">
                ({savedIds.length})
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ type: 'account', tab: 'preferences' })}
              aria-label="Account and reading preferences"
              className="hidden md:inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919]"
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preferences</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-8 w-8 items-center justify-center text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919]"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              aria-expanded={megaMenuOpen}
              aria-label="All Sections Mega Menu"
              className="hidden lg:inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919]"
            >
              <span>Sections</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2 (Desktop): Primary & Secondary News Navigation tuned for 1280px+ laptop screens */}
      <div className="hidden lg:block bg-[#F9F9F7] dark:bg-[#131316]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
          <nav aria-label="Primary News Categories" className="flex items-center justify-between gap-0.5 overflow-x-auto no-scrollbar border-b border-neutral-200/80 dark:border-neutral-800/80">
            {primaryItems.map((item) => {
              const isActive = activeCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateToCategory(item.id)}
                  className={`relative px-2 xl:px-2.5 py-2 text-[12px] xl:text-[12.5px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#BB1919] ${
                    isActive
                      ? 'font-bold text-neutral-950 dark:text-white'
                      : 'font-medium text-neutral-600 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-[3px] bg-[#BB1919] dark:bg-[#E52D2D]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Secondary Contextual Bar */}
          <div className="flex items-center justify-between py-1 text-[11.5px]">
            <nav aria-label="Special Coverage & Regions" className="flex items-center gap-5">
              {secondaryItems.map((item) => {
                const isActive = activeCategory === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToCategory(item.id)}
                    className={`whitespace-nowrap shrink-0 py-0.5 transition-colors cursor-pointer ${
                      isActive
                        ? 'font-bold text-[#BB1919] dark:text-[#E52D2D]'
                        : 'font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setProjectModalOpen(true)}
              className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Redesign Concept Info
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Desktop Mega-Menu */}
      {megaMenuOpen && (
        <div
          role="region"
          aria-label="All BBC News Sections"
          className="hidden lg:block border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141417] shadow-xl"
        >
          <div className="mx-auto max-w-[1320px] px-6 py-7 grid grid-cols-4 gap-8">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#BB1919] dark:text-[#E52D2D] mb-4">
                World Regions
              </h3>
              <ul className="space-y-2.5 text-sm">
                {(['world', 'africa', 'asia', 'europe', 'middle-east', 'us-canada', 'latin-america', 'australia'] as CategoryId[]).map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => navigateToCategory(cat)}
                        className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] dark:hover:text-[#E52D2D] font-medium cursor-pointer"
                      >
                        {CATEGORY_META[cat].title}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-4">
                News & Departments
              </h3>
              <ul className="space-y-2.5 text-sm">
                {(['uk', 'business', 'innovation', 'earth', 'culture', 'sport'] as CategoryId[]).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => navigateToCategory(cat)}
                      className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] dark:hover:text-[#E52D2D] font-medium cursor-pointer"
                    >
                      {CATEGORY_META[cat].title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-4">
                Formats & Verification
              </h3>
              <ul className="space-y-2.5 text-sm">
                {(['live', 'verify', 'indepth', 'video', 'pictures'] as CategoryId[]).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => navigateToCategory(cat)}
                      className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] dark:hover:text-[#E52D2D] font-medium cursor-pointer"
                    >
                      {CATEGORY_META[cat].title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-l border-neutral-200 dark:border-neutral-800 pl-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 mb-4">
                Reader Tools
              </h3>
              <ul className="space-y-2.5 text-sm mb-6">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ type: 'account', tab: 'saved' })}
                    className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] font-medium cursor-pointer"
                  >
                    Saved Stories ({savedIds.length})
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ type: 'account', tab: 'history' })}
                    className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] font-medium cursor-pointer"
                  >
                    Reading History
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate({ type: 'account', tab: 'preferences' })}
                    className="text-neutral-700 dark:text-neutral-200 hover:text-[#BB1919] font-medium cursor-pointer"
                  >
                    Edition & Theme Settings
                  </button>
                </li>
              </ul>
              <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                Independent digital product redesign concept with curated demonstration journalism.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-50 overflow-y-auto bg-white dark:bg-[#0E0E10] border-t border-neutral-200 dark:border-neutral-800 px-5 py-6"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => navigate({ type: 'account', tab: 'saved' })}
                className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white cursor-pointer"
              >
                <Bookmark className="h-4 w-4 text-[#BB1919]" />
                <span>Saved ({savedIds.length})</span>
              </button>
              <button
                type="button"
                onClick={() => navigate({ type: 'account', tab: 'preferences' })}
                className="flex items-center gap-2 text-sm font-semibold text-neutral-900 dark:text-white cursor-pointer"
              >
                <User className="h-4 w-4" />
                <span>Preferences</span>
              </button>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
                Primary Sections
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {primaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToCategory(item.id)}
                    className={`text-left px-3 py-2.5 text-sm font-medium border border-neutral-200 dark:border-neutral-800 cursor-pointer ${
                      activeCategory === item.id
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold'
                        : 'text-neutral-800 dark:text-neutral-200'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3">
                Special Coverage & Regions
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {secondaryItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToCategory(item.id)}
                    className="text-left px-3 py-2.5 text-sm font-medium border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setProjectModalOpen(true);
                }}
                className="text-xs font-medium text-neutral-500 underline cursor-pointer"
              >
                About this independent redesign concept
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
