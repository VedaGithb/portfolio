import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMoscowTime } from './Masthead';

export function FooterColophon() {
  const { content } = useLanguage();
  const mskTime = useMoscowTime();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.meta.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${content.meta.email}`;
    }
  };

  return (
    <footer id="contact" className="rule-full">
      <div className="sheet sheet-guided">
        <div className="contact-head">
          <div className="hero-kicker">{content.contact.kicker}</div>
          <h2 className="contact-title">{content.contact.title}</h2>
        </div>

        <div>
          <a
            href={content.meta.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-ledger-row"
          >
            <span className="contact-channel">{content.contact.telegramLabel}</span>
            <span className="contact-value">{content.meta.telegramHandle}</span>
            <span className="ledger-action">
              <span className="ledger-action-text">t.me/Zitkoy</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>

          <a
            href={content.meta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-ledger-row"
          >
            <span className="contact-channel">{content.contact.githubLabel}</span>
            <span className="contact-value">github.com/VedaGithb</span>
            <span className="ledger-action">
              <span className="ledger-action-text">{content.meta.githubHandle}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>

          <div className="contact-ledger-row">
            <span className="contact-channel">{content.contact.emailLabel}</span>
            <span className="contact-value">{content.meta.email}</span>
            <div className="cta-row">
              <button
                type="button"
                className="btn-ghost btn-sm"
                onClick={handleCopyEmail}
                aria-label={content.actions.copyEmail}
              >
                {copiedEmail ? (
                  <Check size={13} aria-hidden="true" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
                {copiedEmail ? content.actions.copied : content.actions.copyEmail}
              </button>
              <a
                href={`mailto:${content.meta.email}`}
                className="btn-primary btn-sm"
              >
                {content.actions.sendEmail}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="colophon-bar">
          <span>{content.contact.colophonNote}</span>
          <span>
            {content.meta.locationLabel} · {mskTime}
          </span>
        </div>
      </div>
    </footer>
  );
}

