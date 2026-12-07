import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { TicketFlowStage } from '../components/stages/TicketFlowStage';
import { VedaLearnStage } from '../components/stages/VedaLearnStage';
import { FocusStage } from '../components/stages/FocusStage';
import type { ProjectSlug } from '../types/portfolio';

const EASE = [0.22, 1, 0.36, 1] as const;

function renderExpandedWorkbench(slug: ProjectSlug) {
  switch (slug) {
    case 'ticketflow':
      return <TicketFlowStage variant="expanded" />;
    case 'vedalearn':
      return <VedaLearnStage variant="expanded" />;
    case 'focus':
      return <FocusStage variant="expanded" />;
  }
}

export function ProjectCasePage() {
  const { slug } = useParams<{ slug: string }>();
  const { content } = useLanguage();
  const [copiedCmd, setCopiedCmd] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const currentIdx = content.projects.findIndex((p) => p.slug === slug);
  const project = currentIdx !== -1 ? content.projects[currentIdx] : undefined;

  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — ${content.meta.authorName}`;
    return () => {
      document.title = content.meta.siteTitle;
    };
  }, [project, content.meta.authorName, content.meta.siteTitle]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const nextProject = content.projects[(currentIdx + 1) % content.projects.length]!;

  const handleCopyCmd = async () => {
    try {
      await navigator.clipboard.writeText(project.quickstartCmd);
      setCopiedCmd(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedCmd(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <motion.div
      key={project.slug}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE }}
    >
      <div className="sheet sheet-guided">
        <div className="case-topbar">
          <Link to="/" className="case-back-link">
            <ArrowLeft size={14} aria-hidden="true" />
            {content.actions.backToIndex}
          </Link>

          <div
            className="case-mobile-indices"
            role="group"
            aria-label={content.a11y.projectShortcuts}
          >
            {content.projects.map((p) => {
              const isCurrent = p.slug === project.slug;
              return (
                <Link
                  key={p.slug}
                  to={`/work/${p.slug}`}
                  className={`case-mobile-pill ${isCurrent ? 'is-active' : ''}`}
                  aria-label={`${p.index} — ${p.title}`}
                  aria-current={isCurrent ? 'page' : undefined}
                >
                  {p.index}
                </Link>
              );
            })}
          </div>

          <span style={{ color: 'var(--fg-dim)' }}>
            {project.index} / 0{content.projects.length} · {project.category}
          </span>
        </div>

        <section className="case-hero">
          <div className="hero-kicker">
            {content.caseLabels.casePrefix} {project.index} · {project.year}
          </div>
          <h1 className="case-title">{project.title}</h1>
          <p className="case-lead">{project.summary}</p>

          <div className="case-action-bar">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                {content.actions.openDemo}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={project.liveUrl ? 'btn-ghost' : 'btn-primary'}
            >
              {content.actions.openGithub}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="cmd-copy-box"
              onClick={handleCopyCmd}
              title={content.actions.copyCmd}
            >
              <span>$ {project.quickstartCmd}</span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  flexShrink: 0,
                  color: copiedCmd ? 'var(--signal-green)' : 'var(--fg-muted)',
                }}
              >
                {copiedCmd ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    <span>{content.actions.copied}</span>
                  </>
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
              </span>
            </button>

            <span className="sr-only" role="status" aria-live="polite">
              {copiedCmd ? content.actions.cmdCopiedStatus : ''}
            </span>
          </div>

          {project.coldStartNote && (
            <p className="coldstart-note" style={{ marginTop: '0.85rem' }}>
              {project.coldStartNote}
            </p>
          )}
        </section>

        <section className="case-stage-band">
          <div className="hero-kicker" style={{ marginBottom: '0.9rem' }}>
            {content.caseLabels.workbenchLabel}
          </div>
          {renderExpandedWorkbench(project.slug)}
        </section>

        {/* Problem & Telemetry */}
        <section className="case-two-col">
          <div className="case-col-label">
            <div className="case-section-label">{content.caseLabels.problemHeading}</div>
            <h2 className="case-section-heading">{content.caseLabels.problemSub}</h2>
          </div>
          <div className="case-col-body">
            <p
              style={{
                fontSize: '1.04rem',
                lineHeight: 1.65,
                color: 'var(--fg-muted)',
                marginBottom: '1.75rem',
              }}
            >
              {project.problem}
            </p>

            <div className="metrics-strip">
              {project.metrics.map((m) => (
                <div key={m.label} className="metric-cell">
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Execution Pipeline */}
        <section className="case-two-col">
          <div className="case-col-label">
            <div className="case-section-label">{content.caseLabels.pipelineHeading}</div>
            <h2 className="case-section-heading">{content.caseLabels.pipelineSub}</h2>
          </div>
          <div className="case-col-body">
            <div className="pipeline-list">
              {project.pipeline.map((step) => (
                <div key={step.num} className="pipeline-step">
                  <div className="pipeline-num">{step.num}</div>
                  <h3 className="pipeline-title">{step.title}</h3>
                  <p className="pipeline-desc">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Decisions */}
        <section className="case-two-col">
          <div className="case-col-label">
            <div className="case-section-label">{content.caseLabels.decisionsHeading}</div>
            <h2 className="case-section-heading">{content.caseLabels.decisionsSub}</h2>
          </div>
          <div className="case-col-body">
            {project.decisions.map((decision) => (
              <div key={decision.title} className="decision-row">
                <h3 className="decision-title">{decision.title}</h3>
                <p className="decision-detail">{decision.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Spec Table */}
        <section className="case-two-col">
          <div className="case-col-label">
            <div className="case-section-label">{content.caseLabels.specLabel}</div>
            <h2 className="case-section-heading">{project.specHeading}</h2>
          </div>
          <div className="case-col-body" style={{ overflowX: 'auto' }}>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>{project.specColumns[0]}</th>
                  <th>{project.specColumns[1]}</th>
                  <th>{project.specColumns[2]}</th>
                </tr>
              </thead>
              <tbody>
                {project.specEntries.map((entry) => (
                  <tr key={entry.col2}>
                    <td className="mono" style={{ color: 'var(--fg)', whiteSpace: 'nowrap' }}>
                      {entry.col1}
                    </td>
                    <td className="mono" style={{ color: 'var(--fg-muted)' }}>
                      {entry.col2}
                    </td>
                    <td style={{ color: 'var(--fg-muted)' }}>{entry.col3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Next Project */}
        <Link to={`/work/${nextProject.slug}`} className="next-project-band">
          <div>
            <div className="case-section-label">
              {content.actions.nextProject} · {nextProject.index}
            </div>
            <div className="next-project-title">{nextProject.title}</div>
          </div>
          <span className="btn-ghost">
            {content.actions.openCase}
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </motion.div>
  );
}
