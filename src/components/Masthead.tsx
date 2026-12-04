import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function useMoscowTime(): string {
  const formatMsk = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());

  const [clock, setClock] = useState<string>(formatMsk);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatMsk()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}

export function Masthead() {
  const { locale, setLocale, content } = useLanguage();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <>
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <header className="masthead">
        <div className="sheet masthead-inner">
          <div className="masthead-brand">
            <Link to="/" className="masthead-name">
              {content.meta.authorName}
            </Link>
            <span className="masthead-role">{content.meta.role}</span>
          </div>

          <nav className="masthead-nav" aria-label="Primary navigation">
            <div className="nav-links">
              <Link to="/#work" className="nav-link">
                {content.nav.work}
              </Link>
              <Link to="/#ai-workflow" className="nav-link nav-link-hide-sm">
                {content.nav.aiNav}
              </Link>
              <Link to="/#craft" className="nav-link nav-link-hide-sm">
                {content.nav.stack}
              </Link>
              <Link to="/#contact" className="nav-link">
                {content.nav.contact}
              </Link>
            </div>

            <div className="nav-indices" aria-label="Project shortcuts">
              {content.projects.map((p) => {
                const active = location.pathname === `/work/${p.slug}`;
                return (
                  <Link
                    key={p.slug}
                    to={`/work/${p.slug}`}
                    className={`nav-index-pill ${active ? 'is-active' : ''}`}
                    title={p.title}
                  >
                    {p.index}
                  </Link>
                );
              })}
            </div>

            <div className="lang-switch" role="group" aria-label="Language switch">
              <button
                type="button"
                className={`lang-btn ${locale === 'ru' ? 'is-active' : ''}`}
                onClick={() => setLocale('ru')}
                aria-pressed={locale === 'ru'}
              >
                RU
              </button>
              <button
                type="button"
                className={`lang-btn ${locale === 'en' ? 'is-active' : ''}`}
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
              >
                EN
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}

