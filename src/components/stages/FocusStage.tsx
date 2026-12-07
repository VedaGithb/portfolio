import { useEffect, useState } from 'react';
import { Pause, Play, Plus, RotateCcw, SkipForward } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface FocusStageProps {
  variant?: 'compact' | 'expanded';
}

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;
const RING_RADIUS = 68;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function resolveRank(minutes: number, locale: 'ru' | 'en'): string {
  if (minutes <= 60) return locale === 'ru' ? 'Новичок' : 'Beginner';
  if (minutes <= 300) return locale === 'ru' ? 'Фокусник' : 'Focused';
  return locale === 'ru' ? 'Мастер фокуса' : 'Focus Master';
}

export function FocusStage({ variant = 'compact' }: FocusStageProps) {
  const { locale } = useLanguage();
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [seconds, setSeconds] = useState<number>(FOCUS_SECONDS);
  const [isActive, setIsActive] = useState(false);
  const [todaySessions, setTodaySessions] = useState(4);
  const [yourMinutes, setYourMinutes] = useState(275);
  const [mongoNote, setMongoNote] = useState(
    'POST /sessions/stop -> $inc: { totalSecondsSpent: 1500 }',
  );

  useEffect(() => {
    if (!isActive) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          setIsActive(false);
          if (mode === 'focus') {
            setTodaySessions((s) => s + 1);
            setYourMinutes((m) => m + 25);
          }
          return mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [isActive, mode]);

  const totalDuration = mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS;
  const strokeDashoffset =
    RING_CIRCUMFERENCE - (seconds / totalDuration) * RING_CIRCUMFERENCE;
  const ringStroke = mode === 'focus' ? 'var(--signal-coral)' : 'var(--signal-mint)';

  const mins = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');

  const handleToggleMode = () => {
    setIsActive(false);
    if (mode === 'focus') {
      setMode('break');
      setSeconds(BREAK_SECONDS);
    } else {
      setMode('focus');
      setSeconds(FOCUS_SECONDS);
    }
  };

  const handleReset = () => {
    setIsActive(false);
    setSeconds(mode === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS);
  };

  const handleCompleteSession = () => {
    const nextMinutes = yourMinutes + 25;
    setTodaySessions((s) => s + 1);
    setYourMinutes(nextMinutes);
    setMongoNote(
      `db.tasks.updateOne($inc: +1500s) -> rank: "${resolveRank(nextMinutes, locale)}"`,
    );
  };

  const leaders = [
    { name: 'aleksey_dev', minutes: 420, isYou: false },
    { name: locale === 'ru' ? 'vlad_zitkoy (вы)' : 'vlad_zitkoy (you)', minutes: yourMinutes, isYou: true },
    { name: 'marina_ts', minutes: 290, isYou: false },
  ].sort((a, b) => b.minutes - a.minutes);

  const dailyGoalPct = Math.min(Math.round((todaySessions / 6) * 100), 100);

  const modeBadgeText =
    mode === 'focus'
      ? locale === 'ru'
        ? 'ФОКУС 25:00'
        : 'WORK 25:00'
      : locale === 'ru'
        ? 'ОТДЫХ 05:00'
        : 'BREAK 05:00';

  const ringModeLabel =
    mode === 'focus'
      ? locale === 'ru'
        ? 'ФОКУС-СЕССИЯ'
        : 'FOCUS SESSION'
      : locale === 'ru'
        ? 'ПЕРЕРЫВ'
        : 'SHORT BREAK';

  return (
    <section
      className="workbench"
      aria-label={locale === 'ru' ? 'Интерактивный Pomodoro-стенд FOCUS' : 'FOCUS Pomodoro and MongoDB rank simulator'}
    >
      <div className="workbench-bar">
        <span className="workbench-bar-title">
          <span
            className="status-dot"
            style={{ background: mode === 'focus' ? 'var(--signal-coral)' : 'var(--signal-mint)' }}
          />
          FOCUS. · TIMER &amp; MONGODB AGGREGATION
        </span>
        <span>{modeBadgeText}</span>
      </div>

      <div className="fc-grid">
        <div className="fc-timer-pane">
          <div className="fc-ring-wrap">
            <svg width="164" height="164" viewBox="0 0 164 164" aria-hidden="true">
              <circle
                cx="82"
                cy="82"
                r={RING_RADIUS}
                fill="transparent"
                stroke="rgba(244, 243, 239, 0.08)"
                strokeWidth="4"
              />
              <circle
                cx="82"
                cy="82"
                r={RING_RADIUS}
                fill="transparent"
                stroke={ringStroke}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={strokeDashoffset}
                transform="rotate(-90 82 82)"
                style={{ transition: 'stroke-dashoffset 300ms linear, stroke 200ms ease' }}
              />
            </svg>
            <div className="fc-ring-center">
              <span className="fc-time">
                {mins}:{secs}
              </span>
              <span className="fc-mode-label">{ringModeLabel}</span>
            </div>
          </div>

          <div className="fc-controls">
            <button
              type="button"
              className="fc-icon-btn"
              onClick={handleToggleMode}
              aria-label={locale === 'ru' ? 'Переключить режим: фокус или перерыв' : 'Switch Focus / Break mode'}
              title={locale === 'ru' ? 'Переключить Focus / Break' : 'Switch Focus / Break'}
            >
              <SkipForward size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="fc-icon-btn is-primary"
              onClick={() => setIsActive((a) => !a)}
              aria-label={
                isActive
                  ? locale === 'ru'
                    ? 'Пауза'
                    : 'Pause'
                  : locale === 'ru'
                    ? 'Запустить таймер'
                    : 'Start timer'
              }
            >
              {isActive ? (
                <Pause size={14} aria-hidden="true" />
              ) : (
                <Play size={14} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              className="fc-icon-btn"
              onClick={handleReset}
              aria-label={locale === 'ru' ? 'Сбросить таймер' : 'Reset timer'}
            >
              <RotateCcw size={14} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="btn-ghost btn-sm"
            style={{ width: '100%' }}
            onClick={handleCompleteSession}
          >
            <Plus size={13} aria-hidden="true" />
            {locale === 'ru' ? '+25 мин · Финиш' : '+25m · Complete'}
          </button>
        </div>

        <div className="fc-right-pane">
          <div className="fc-stats-band">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '0.5rem',
                marginBottom: '0.55rem',
              }}
            >
              <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-dim)' }}>
                {locale === 'ru' ? 'ДНЕВНАЯ ЦЕЛЬ' : 'TODAY GOAL'}
              </span>
              <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--fg)' }}>
                {todaySessions}/6 · {dailyGoalPct}%
              </span>
            </div>
            <div
              className="vl-progress-track"
              role="progressbar"
              aria-valuenow={dailyGoalPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={locale === 'ru' ? 'Прогресс дневной цели фокус-сессий' : 'Daily focus goal progress'}
            >
              <div
                className="vl-progress-fill"
                style={{
                  transform: `scaleX(${dailyGoalPct / 100})`,
                  background: 'var(--signal-coral)',
                }}
              />
            </div>
            <div
              className="mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--fg-dim)',
                marginTop: '0.65rem',
              }}
            >
              {locale === 'ru'
                ? 'Ранг пересчитывается через $match: { type: "work" } ($lte 60 / $lte 300 / >300)'
                : 'Rank resolved via $match: { type: "work" } (60m / 300m thresholds)'}
            </div>
          </div>

          <table className="fc-leaderboard-table">
            <thead>
              <tr>
                <th>#</th>
                <th>{locale === 'ru' ? 'Участник' : 'User'}</th>
                <th>{locale === 'ru' ? 'Ранг' : 'Rank'}</th>
                <th style={{ textAlign: 'right' }}>{locale === 'ru' ? 'Мин' : 'Min'}</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((row, idx) => (
                <tr key={row.name} className={row.isYou ? 'is-you' : undefined}>
                  <td className="mono" style={{ color: 'var(--fg-dim)' }}>
                    0{idx + 1}
                  </td>
                  <td style={{ fontWeight: row.isYou ? 500 : 400 }}>{row.name}</td>
                  <td className="mono" style={{ fontSize: '0.74rem', color: 'var(--fg-muted)' }}>
                    {resolveRank(row.minutes, locale)}
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>
                    {row.minutes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {variant === 'expanded' && (
            <div
              className="mono"
              style={{
                padding: '0.75rem 1.15rem',
                borderTop: '1px solid var(--line)',
                fontSize: '0.72rem',
                color: 'var(--signal-mint)',
              }}
            >
              {mongoNote}
            </div>
          )}
        </div>
      </div>

      {variant === 'compact' && (
        <div className="workbench-footer">
          <span style={{ color: 'var(--fg-muted)' }}>{mongoNote}</span>
          <span>localStorage: timer_seconds</span>
        </div>
      )}
    </section>
  );
}
