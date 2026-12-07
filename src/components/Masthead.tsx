import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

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

          <nav className="masthead-nav" aria-label={content.a11y.primaryNav}>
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

            <div className="nav-indices" role="group" aria-label={content.a11y.projectShortcuts}>
              {content.projects.map((p) => {
                const active = location.pathname === `/work/${p.slug}`;
                return (
                  <Link
                    key={p.slug}
                    to={`/work/${p.slug}`}
                    className={`nav-index-pill ${active ? 'is-active' : ''}`}
                    aria-label={`${p.index} — ${p.title}`}
                    aria-current={active ? 'page' : undefined}
                    title={p.title}
                  >
                    {p.index}
                  </Link>
                );
              })}
            </div>

            <div className="lang-switch" role="group" aria-label={content.a11y.langSwitch}>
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
