import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ARTICLES,
  LIVE_STREAMS,
  SIMULATED_LIVE_POOL,
} from '../data/editorialData';
import {
  AppView,
  Article,
  CategoryId,
  LiveStream,
  LiveUpdate,
  UserPreferences,
} from '../types/news';

interface HistoryEntry {
  articleId: string;
  visitedAt: string;
}

interface ToastMessage {
  id: string;
  text: string;
}

interface NewsContextValue {
  view: AppView;
  navigate: (next: AppView) => void;
  navigateToCategory: (category: CategoryId) => void;
  navigateToArticle: (articleId: string) => void;
  savedIds: string[];
  toggleSave: (articleId: string) => void;
  isSaved: (articleId: string) => boolean;
  history: HistoryEntry[];
  clearHistory: () => void;
  recentSearches: string[];
  addSearchTerm: (term: string) => void;
  clearRecentSearches: () => void;
  preferences: UserPreferences;
  updatePreferences: (patch: Partial<UserPreferences>) => void;
  resolvedTheme: 'light' | 'dark';
  liveStreams: LiveStream[];
  autoLiveEnabled: boolean;
  setAutoLiveEnabled: (enabled: boolean) => void;
  injectSimulatedUpdate: (streamId: string) => void;
  breakingDismissed: boolean;
  setBreakingDismissed: (v: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  megaMenuOpen: boolean;
  setMegaMenuOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  projectModalOpen: boolean;
  setProjectModalOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  showToast: (text: string) => void;
  articles: Article[];
}

const DEFAULT_PREFS: UserPreferences = {
  theme: 'system',
  fontSize: 'md',
  preferredRegion: 'global',
  preferredCategories: ['world', 'africa', 'business', 'innovation', 'earth'],
  notificationsEnabled: true,
  breakingAlertsOnly: false,
  demoAccountName: 'Guest Reader (Local Demo)',
};

const STORAGE_KEYS = {
  saved: 'bbc_redesign_saved_v1',
  history: 'bbc_redesign_history_v1',
  prefs: 'bbc_redesign_prefs_v1',
  searches: 'bbc_redesign_searches_v1',
};

function parseHashToView(): AppView {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { type: 'home' };
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'category' && parts[1]) {
    return { type: 'category', category: parts[1] as CategoryId };
  }
  if (parts[0] === 'article' && parts[1]) {
    return { type: 'article', articleId: parts[1] };
  }
  if (parts[0] === 'live') {
    return { type: 'live', streamId: parts[1] };
  }
  if (parts[0] === 'video') {
    return { type: 'video', videoId: parts[1] };
  }
  if (parts[0] === 'verify') {
    return { type: 'verify', caseId: parts[1] };
  }
  if (parts[0] === 'search') {
    const queryPart = raw.split('?q=')[1] || '';
    return { type: 'search', query: decodeURIComponent(queryPart) };
  }
  if (parts[0] === 'account') {
    const tab = (parts[1] as 'saved' | 'history' | 'preferences') || 'saved';
    return { type: 'account', tab };
  }
  return { type: 'home' };
}

function viewToHash(view: AppView): string {
  switch (view.type) {
    case 'home':
      return '#/';
    case 'category':
      return `#/category/${view.category}`;
    case 'article':
      return `#/article/${view.articleId}`;
    case 'live':
      return view.streamId ? `#/live/${view.streamId}` : '#/live';
    case 'video':
      return view.videoId ? `#/video/${view.videoId}` : '#/video';
    case 'verify':
      return view.caseId ? `#/verify/${view.caseId}` : '#/verify';
    case 'search':
      return `#/search?q=${encodeURIComponent(view.query)}`;
    case 'account':
      return `#/account/${view.tab}`;
  }
}

const NewsContext = createContext<NewsContextValue | null>(null);

export const NewsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [view, setView] = useState<AppView>(() => parseHashToView());
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.saved);
      return raw ? JSON.parse(raw) : ['north-sea-grid-accord', 'nairobi-solar-transit-corridor'];
    } catch {
      return [];
    }
  });
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.history);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.searches);
      return raw ? JSON.parse(raw) : ['North Sea', 'Nairobi solar', 'BBC Verify', 'Semiconductors'];
    } catch {
      return [];
    }
  });
  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.prefs);
      return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
    } catch {
      return DEFAULT_PREFS;
    }
  });

  const [systemDark, setSystemDark] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );

  const [liveStreams, setLiveStreams] = useState<LiveStream[]>(LIVE_STREAMS);
  const [autoLiveEnabled, setAutoLiveEnabled] = useState<boolean>(false);
  const [simIndex, setSimIndex] = useState(0);
  const [breakingDismissed, setBreakingDismissed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((text: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  // Listen to system dark mode preference
  useEffect(() => {
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    preferences.theme === 'system' ? (systemDark ? 'dark' : 'light') : preferences.theme;

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [resolvedTheme]);

  // Persist local storage slices
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      /* ignore quota */
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
    } catch {
      /* ignore */
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(preferences));
    } catch {
      /* ignore */
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.searches, JSON.stringify(recentSearches));
    } catch {
      /* ignore */
    }
  }, [recentSearches]);

  // Hash navigation sync
  useEffect(() => {
    const onHashChange = () => {
      setView(parseHashToView());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global keyboard shortcuts (Cmd/Ctrl+K or / for search, Esc to close drawers)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (!inInput && e.key === '/') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
        setProjectModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((next: AppView) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    const nextHash = viewToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setView(next);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToCategory = useCallback(
    (category: CategoryId) => {
      if (category === 'home') return navigate({ type: 'home' });
      if (category === 'live') return navigate({ type: 'live' });
      if (category === 'video') return navigate({ type: 'video' });
      if (category === 'verify') return navigate({ type: 'verify' });
      return navigate({ type: 'category', category });
    },
    [navigate]
  );

  const navigateToArticle = useCallback(
    (articleId: string) => {
      setHistory((prev) => {
        const filtered = prev.filter((item) => item.articleId !== articleId);
        return [{ articleId, visitedAt: new Date().toISOString() }, ...filtered].slice(0, 30);
      });
      navigate({ type: 'article', articleId });
    },
    [navigate]
  );

  const toggleSave = useCallback(
    (articleId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(articleId);
        const next = exists ? prev.filter((id) => id !== articleId) : [articleId, ...prev];
        showToast(exists ? 'Removed from Saved Stories' : 'Saved to your local reading list');
        return next;
      });
    },
    [showToast]
  );

  const isSaved = useCallback((articleId: string) => savedIds.includes(articleId), [savedIds]);

  const clearHistory = useCallback(() => {
    setHistory([]);
    showToast('Reading history cleared');
  }, [showToast]);

  const addSearchTerm = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [clean, ...prev.filter((t) => t !== clean)].slice(0, 8));
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const updatePreferences = useCallback(
    (patch: Partial<UserPreferences>) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
      showToast('Preferences saved locally');
    },
    [showToast]
  );

  const injectSimulatedUpdate = useCallback(
    (streamId: string) => {
      const template = SIMULATED_LIVE_POOL[simIndex % SIMULATED_LIVE_POOL.length];
      setSimIndex((i) => i + 1);
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const newUpdate: LiveUpdate = {
        id: `sim-${Date.now()}`,
        timestamp: `${hh}:${mm} GMT`,
        title: template.title,
        body: template.body,
        status: template.status,
        reporter: template.reporter,
        location: template.location,
      };
      setLiveStreams((prev) =>
        prev.map((s) =>
          s.id === streamId ? { ...s, updates: [newUpdate, ...s.updates] } : s
        )
      );
      showToast('New demonstration live update added');
    },
    [simIndex, showToast]
  );

  useEffect(() => {
    if (!autoLiveEnabled) return;
    const timer = window.setInterval(() => {
      injectSimulatedUpdate('north-sea-summit-live');
    }, 30000);
    return () => window.clearInterval(timer);
  }, [autoLiveEnabled, injectSimulatedUpdate]);

  const value = useMemo<NewsContextValue>(
    () => ({
      view,
      navigate,
      navigateToCategory,
      navigateToArticle,
      savedIds,
      toggleSave,
      isSaved,
      history,
      clearHistory,
      recentSearches,
      addSearchTerm,
      clearRecentSearches,
      preferences,
      updatePreferences,
      resolvedTheme,
      liveStreams,
      autoLiveEnabled,
      setAutoLiveEnabled,
      injectSimulatedUpdate,
      breakingDismissed,
      setBreakingDismissed,
      searchOpen,
      setSearchOpen,
      megaMenuOpen,
      setMegaMenuOpen,
      mobileMenuOpen,
      setMobileMenuOpen,
      projectModalOpen,
      setProjectModalOpen,
      toasts,
      showToast,
      articles: ARTICLES,
    }),
    [
      view,
      navigate,
      navigateToCategory,
      navigateToArticle,
      savedIds,
      toggleSave,
      isSaved,
      history,
      clearHistory,
      recentSearches,
      addSearchTerm,
      clearRecentSearches,
      preferences,
      updatePreferences,
      resolvedTheme,
      liveStreams,
      autoLiveEnabled,
      injectSimulatedUpdate,
      breakingDismissed,
      searchOpen,
      megaMenuOpen,
      mobileMenuOpen,
      projectModalOpen,
      toasts,
      showToast,
    ]
  );

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>;
};

export function useNews() {
  const ctx = useContext(NewsContext);
  if (!ctx) throw new Error('useNews must be used inside NewsProvider');
  return ctx;
}
