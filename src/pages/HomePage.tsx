import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMoscowTime } from '../components/Masthead';
import { TicketFlowStage } from '../components/stages/TicketFlowStage';
import { VedaLearnStage } from '../components/stages/VedaLearnStage';
import { FocusStage } from '../components/stages/FocusStage';
import type { ProjectSlug } from '../types/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

function renderWorkbench(slug: ProjectSlug) {
  switch (slug) {
    case 'ticketflow':
      return <TicketFlowStage variant="compact" />;
    case 'vedalearn':
      return <VedaLearnStage variant="compact" />;
    case 'focus':
      return <FocusStage variant="compact" />;
  }
}

export function HomePage() {
  const { content } = useLanguage();
  const mskTime = useMoscowTime();

  useEffect(() => {
    document.title = content.meta.siteTitle;
  }, [content.meta.siteTitle]);

  return (
    <div>
      {/* MOVEMENT I: ARCHITECTURAL HERO & SYSTEM INDEX */}
      <section className="rule-bottom">
        <div className="sheet sheet-guided">
          <div className="hero-meta-strip">
            <div className="hero-meta-group">
              <span>INDEX 2026</span>
              <span>
                <span className="status-dot" />
                {content.meta.locationLabel} · {mskTime}
              </span>
              <a href="#ai-workflow" className="hero-ai-pill">
                {content.hero.aiBadge}
              </a>
            </div>
            <a
              href={content.meta.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
            >
              {content.meta.githubHandle}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="hero-headline-band">
            <div className="hero-kicker">{content.hero.kicker}</div>
            <h1 className="hero-title">
              {content.hero.headlineLines.map((line, idx) => (
                <span key={line} className="hero-line-mask">
                  <motion.span
                    style={{ display: 'block' }}
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.08,
                      ease: EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </div>

          <div className="hero-split">
            <div className="hero-bio-col">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                <p className="hero-bio-text">{content.hero.bioLead}</p>
                <p className="hero-bio-text">{content.hero.bioTail}</p>
              </div>

              <div className="hero-ai-callout">
                <span className="hero-ai-callout-label">{content.hero.aiNoteLabel}</span>
                <p className="hero-ai-callout-text">{content.hero.aiNoteText}</p>
              </div>

              <div className="cta-row">
                <a href="#work" className="btn-primary">
                  {content.hero.ctaWork}
                  <ArrowDownRight size={15} aria-hidden="true" />
                </a>
                <a href="#contact" className="btn-ghost">
                  {content.hero.ctaContact}
                </a>
              </div>
            </div>

            <div className="hero-ledger-col">
              <div className="hero-ledger-head">
                <span>{content.hero.ledgerTitle}</span>
                <span>{content.hero.ledgerRight}</span>
              </div>

              <div>
                {content.projects.map((project, idx) => (
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.18 + idx * 0.07, ease: EASE }}
                  >
                    <Link to={`/work/${project.slug}`} className="ledger-row">
                      <span className="ledger-index">{project.index}</span>
                      <div className="ledger-main">
                        <div className="ledger-title-line">
                          <span className="ledger-title">{project.title}</span>
                          <span className="ledger-sub">{project.category}</span>
                        </div>
                        <p className="ledger-desc">{project.shortSubtitle}</p>
                      </div>
                      <span className="ledger-action">
                        <span className="ledger-action-text">{content.hero.openCase}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOVEMENT II: THREE FULL-WIDTH ARCHITECTURAL PROJECT CHAPTERS */}
      <section id="work">
        <div className="rule-bottom">
          <div className="sheet sheet-guided section-band-head">
            <span>{content.sections.workTitle}</span>
            <span>{content.sections.workCount}</span>
          </div>
        </div>

        {content.projects.map((project, index) => {
          const isReversed = index === 1;
          return (
            <motion.article
              key={project.slug}
              id={`project-${project.slug}`}
              className="chapter"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <div className="sheet sheet-guided">
                <div className={`chapter-grid ${isReversed ? 'chapter-reversed' : ''}`}>
                  <div className="chapter-info">
                    <div>
                      <div className="chapter-index-row">
                        <span className="chapter-index">{project.index}</span>
                        <span className="chapter-kind">
                          {project.liveUrl && <span className="status-dot" />}
                          {project.liveUrl ? 'LIVE PRODUCTION' : project.year}
                        </span>
                      </div>

                      <h2 className="chapter-title">{project.title}</h2>
                      <p className="chapter-summary">{project.summary}</p>
                    </div>

                    <div className="metrics-strip">
                      {project.metrics.map((m) => (
                        <div key={m.label} className="metric-cell">
                          <div className="metric-value">{m.value}</div>
                          <div className="metric-label">{m.label}</div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="stack-inline" aria-label="Tech stack">
                        {project.stack.map((tech, tIdx) => (
                          <span key={tech} style={{ color: 'var(--fg-muted)', marginInline: 0 }}>
                            {tech}
                            {tIdx < project.stack.length - 1 && (
                              <span aria-hidden="true"> / </span>
                            )}
                          </span>
                        ))}
                      </div>

                      <div className="cta-row" style={{ marginTop: '1.35rem' }}>
                        {project.liveUrl ? (
                          <>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary"
                            >
                              {content.actions.openDemo}
                              <ArrowUpRight size={15} aria-hidden="true" />
                            </a>
                            <Link to={`/work/${project.slug}`} className="btn-ghost">
                              {content.actions.openCase}
                              <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          </>
                        ) : (
                          <Link to={`/work/${project.slug}`} className="btn-primary">
                            {content.actions.openCase}
                            <ArrowRight size={15} aria-hidden="true" />
                          </Link>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-ghost"
                        >
                          {content.actions.openGithub}
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>

                      {project.coldStartNote && (
                        <p className="coldstart-note">{project.coldStartNote}</p>
                      )}
                    </div>
                  </div>

                  <div className="chapter-stage-col">{renderWorkbench(project.slug)}</div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* MOVEMENT III: AI-ORCHESTRATED WORKFLOW */}
      <section id="ai-workflow" className="ai-workflow-section">
        <div className="sheet sheet-guided">
          <div className="section-band-head">
            <span>{content.aiWorkflow.bandLeft}</span>
            <span>{content.aiWorkflow.bandRight}</span>
          </div>

          <div className="ai-workflow-grid">
            <div className="ai-workflow-intro">
              <div>
                <div className="hero-kicker">{content.aiWorkflow.kicker}</div>
                <h2 className="ai-workflow-heading">{content.aiWorkflow.heading}</h2>
                <p className="ai-workflow-lead">{content.aiWorkflow.lead}</p>
              </div>

              <div className="cta-row">
                <a
                  href="https://github.com/VedaGithb/portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  {content.aiWorkflow.repoCta}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="ai-workflow-steps">
              <div className="pipeline-list">
                {content.aiWorkflow.steps.map((step) => (
                  <div key={step.num} className="pipeline-step">
                    <div className="pipeline-num">{step.num}</div>
                    <h3 className="pipeline-title">{step.title}</h3>
                    <p className="pipeline-desc">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MOVEMENT IV: ENGINEERING SPECIFICATION MATRIX */}
      <section id="craft" className="craft-section">
        <div className="sheet sheet-guided">
          <div className="section-band-head">
            <span>{content.sections.craftTitle}</span>
            <span>{content.sections.craftSubtitle}</span>
          </div>

          <div>
            {content.craftRows.map((row) => (
              <div key={row.index} className="craft-row">
                <span className="craft-idx">{row.index}</span>
                <h3 className="craft-layer">{row.layer}</h3>
                <p className="craft-items">{row.items}</p>
                <div className="craft-refs">
                  {row.refs.map((ref) => (
                    <Link
                      key={`${row.index}-${ref.slug}`}
                      to={`/work/${ref.slug}`}
                      className="craft-ref-link"
                    >
                      {ref.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

