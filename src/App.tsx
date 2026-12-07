import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Masthead } from './components/Masthead';
import { FooterColophon } from './components/FooterColophon';
import { HomePage } from './pages/HomePage';
import { ProjectCasePage } from './pages/ProjectCasePage';

function ScrollHandler() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);

  return null;
}

function AppShell() {
  const { content } = useLanguage();

  return (
    <>
      <ScrollHandler />
      <a href="#main-content" className="skip-link">
        {content.a11y.skipToContent}
      </a>
      <div className="grain-overlay" aria-hidden="true" />
      <div className="app-shell">
        <Masthead />
        <main id="main-content" className="app-main" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<ProjectCasePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <FooterColophon />
      </div>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <AppShell />
        </BrowserRouter>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
