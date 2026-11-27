import React, { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CATEGORY_META } from './data/editorialData';
import { NewsProvider, useNews } from './context/NewsContext';
import { AccountPreferencesView } from './components/AccountPreferencesView';
import { ArticleView } from './components/ArticleView';
import { CategoryRegionView } from './components/CategoryRegionView';
import { Footer, ProjectInfoModal, ToastContainer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { LiveCoverageView } from './components/LiveCoverageView';
import { SearchOverlay, SearchPage } from './components/SearchViews';
import { VerifyView } from './components/VerifyView';
import { VideoMultimediaView } from './components/VideoMultimediaView';

const AppShell: React.FC = () => {
  const { view, articles } = useNews();

  // Dynamic page title for SEO & accessibility
  useEffect(() => {
    let title = 'BBC News — Digital Experience Redesign Concept';
    if (view.type === 'category') {
      title = `${CATEGORY_META[view.category]?.title || 'News'} — BBC News Redesign Concept`;
    } else if (view.type === 'article') {
      const art = articles.find((a) => a.id === view.articleId);
      if (art) title = `${art.title} — BBC News Redesign Concept`;
    } else if (view.type === 'live') {
      title = 'Live Coverage — BBC News Redesign Concept';
    } else if (view.type === 'video') {
      title = 'Video & Audio — BBC News Redesign Concept';
    } else if (view.type === 'verify') {
      title = 'BBC Verify (Demo) — BBC News Redesign Concept';
    } else if (view.type === 'search') {
      title = view.query
        ? `Search: ${view.query} — BBC News Redesign Concept`
        : 'Search — BBC News Redesign Concept';
    } else if (view.type === 'account') {
      title = 'Saved & Preferences — BBC News Redesign Concept';
    }
    document.title = title;
  }, [view, articles]);

  const viewKey =
    view.type === 'category'
      ? `cat-${view.category}`
      : view.type === 'article'
      ? `art-${view.articleId}`
      : view.type === 'live'
      ? `live-${view.streamId || 'default'}`
      : view.type === 'video'
      ? `vid-${view.videoId || 'default'}`
      : view.type === 'verify'
      ? `ver-${view.caseId || 'default'}`
      : view.type === 'search'
      ? `search-${view.query}`
      : view.type === 'account'
      ? `acc-${view.tab}`
      : 'home';

  const renderView = () => {
    switch (view.type) {
      case 'home':
        return <HomePage />;
      case 'category':
        if (view.category === 'pictures') {
          return <VideoMultimediaView initialTab="pictures" />;
        }
        return <CategoryRegionView category={view.category} />;
      case 'article':
        return <ArticleView articleId={view.articleId} />;
      case 'live':
        return <LiveCoverageView streamId={view.streamId} />;
      case 'video':
        return <VideoMultimediaView initialVideoId={view.videoId} initialTab="video" />;
      case 'verify':
        return <VerifyView caseId={view.caseId} />;
      case 'search':
        return <SearchPage initialQuery={view.query} />;
      case 'account':
        return <AccountPreferencesView activeTab={view.tab} />;
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden flex flex-col bg-white text-neutral-950 dark:bg-[#0E0E10] dark:text-[#F4F4F2] transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#BB1919] focus:text-white focus:px-4 focus:py-2 focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={viewKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <SearchOverlay />
      <ProjectInfoModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <NewsProvider>
        <AppShell />
      </NewsProvider>
    </MotionConfig>
  );
}
