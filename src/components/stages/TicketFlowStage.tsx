import { useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, KeyRound } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

type SeatStatus = 'free' | 'locking' | 'sold';

interface SeatItem {
  id: string;
  status: SeatStatus;
}

interface TraceLine {
  id: number;
  tag: 'OK' | '409' | 'SQL' | 'REDIS';
  tone: 'ok' | 'conflict' | 'neutral';
  text: string;
}

interface TicketFlowStageProps {
  variant?: 'compact' | 'expanded';
}

const INITIAL_SEATS: SeatItem[] = ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8'].map((id) => ({
  id,
  status: id === 'A1' || id === 'A2' ? 'sold' : 'free',
}));

const INITIAL_STATS = {
  accepted: 1,
  conflicts: 299,
  deadlocks: 0,
  overbook: 0,
};

export function TicketFlowStage({ variant = 'compact' }: TicketFlowStageProps) {
  const { locale } = useLanguage();
  const [seats, setSeats] = useState<SeatItem[]>(INITIAL_SEATS);
  const [selectedIds, setSelectedIds] = useState<string[]>(['A4', 'A5']);
  const [isSimulating, setIsSimulating] = useState(false);
  const [lastBookedIds, setLastBookedIds] = useState<string[] | null>(null);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [logs, setLogs] = useState<TraceLine[]>([
    {
      id: 1,
      tag: 'SQL',
      tone: 'neutral',
      text: 'SELECT id FROM seats WHERE id IN ($1, $2) ORDER BY id FOR UPDATE',
    },
    {
      id: 2,
      tag: 'REDIS',
      tone: 'neutral',
      text: 'SET idemp:9f4c... PROCESSING EX 120 NX -> ACQUIRED',
    },
    {
      id: 3,
      tag: 'OK',
      tone: 'ok',
      text: 'TX COMMIT + OUTBOX BOOKING_CREATED -> BullMQ(ttl: 15m)',
    },
  ]);

  const timersRef = useRef<number[]>([]);
  const logSeqRef = useRef(10);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const pushLog = (tag: TraceLine['tag'], tone: TraceLine['tone'], text: string) => {
    logSeqRef.current += 1;
    const entry: TraceLine = { id: logSeqRef.current, tag, tone, text };
    setLogs((prev) => [entry, ...prev].slice(0, variant === 'expanded' ? 7 : 5));
  };

  const toggleSeatSelection = (seat: SeatItem) => {
    if (isSimulating || seat.status !== 'free') return;
    setSelectedIds((prev) => {
      if (prev.includes(seat.id)) {
        return prev.length > 1 ? prev.filter((id) => id !== seat.id) : prev;
      }
      return [...prev.slice(-1), seat.id];
    });
  };

  const runFlashSale = () => {
    if (isSimulating) return;

    const freeTargets = selectedIds.filter((id) =>
      seats.some((s) => s.id === id && s.status === 'free'),
    );
    const fallbackFree = seats.filter((s) => s.status === 'free').slice(0, 2).map((s) => s.id);
    const targets = (freeTargets.length > 0 ? freeTargets : fallbackFree).slice().sort();

    if (targets.length === 0) {
      pushLog(
        '409',
        'conflict',
        locale === 'ru'
          ? 'Все места раскуплены — сбросьте зал для нового теста'
          : 'All seats sold — reset hall to run another burst',
      );
      return;
    }

    setIsSimulating(true);
    setSeats((prev) =>
      prev.map((s) => (targets.includes(s.id) ? { ...s, status: 'locking' } : s)),
    );

    const reversedPair = targets.slice().reverse().join(',');
    const sortedPair = targets.join(',');

    pushLog(
      'SQL',
      'neutral',
      `24 VUs: [${reversedPair}] -> sort() -> ORDER BY id (${sortedPair}) FOR UPDATE`,
    );

    const t1 = window.setTimeout(() => {
      setSeats((prev) =>
        prev.map((s) => (targets.includes(s.id) ? { ...s, status: 'sold' } : s)),
      );
      setLastBookedIds(targets);
      setStats((prev) => ({
        accepted: prev.accepted + 1,
        conflicts: prev.conflicts + 23,
        deadlocks: 0,
        overbook: 0,
      }));
      pushLog(
        'OK',
        'ok',
        `VU#07 COMMIT 201 [${sortedPair}] · Outbox SAVEPOINT OK · WS broadcast`,
      );
      pushLog(
        '409',
        'conflict',
        `23 VUs rejected: SEATS_OCCUPIED (0 deadlocks, 0 overbook)`,
      );
      setIsSimulating(false);
    }, 420);

    timersRef.current.push(t1);
  };

  const replayIdempotency = () => {
    if (isSimulating) return;
    const targetLabel = (lastBookedIds ?? ['A1', 'A2']).join(',');
    pushLog(
      'REDIS',
      'ok',
      `GET idemp:7a2e... -> 200 OK CACHE HIT [${targetLabel}] (0 PostgreSQL writes)`,
    );
  };

  const resetHall = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    setIsSimulating(false);
    setSeats(INITIAL_SEATS);
    setSelectedIds(['A4', 'A5']);
    setLastBookedIds(null);
    setStats(INITIAL_STATS);
    pushLog(
      'SQL',
      'neutral',
      locale === 'ru'
        ? 'Зал сброшен: места A3–A8 готовы к конкурентной блокировке'
        : 'Hall reset: seats A3–A8 ready for concurrent lock test',
    );
  };

  return (
    <section
      className="workbench"
      aria-label={locale === 'ru' ? 'Интерактивный симулятор TicketFlow' : 'TicketFlow interactive simulator'}
    >
      <div className="workbench-bar">
        <span className="workbench-bar-title">
          <span
            className="status-dot"
            style={{ background: isSimulating ? 'var(--signal-amber)' : 'var(--signal-green)' }}
          />
          WS /events/42/live · PG16 FOR UPDATE
        </span>
        <span>k6 p95: 291.85ms</span>
      </div>

      <div className="workbench-body">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginBottom: '0.65rem',
            gap: '0.5rem',
            flexWrap: 'wrap',
          }}
        >
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-muted)' }}>
            {locale === 'ru'
              ? `СЕКТОР A · ВЫБРАНО: ${selectedIds.slice().sort().join(', ')}`
              : `SECTOR A · TARGETS: ${selectedIds.slice().sort().join(', ')}`}
          </span>
          <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--fg-dim)' }}>
            {locale === 'ru' ? 'КЛИК ПО МЕСТУ МЕНЯЕТ ПАРУ' : 'CLICK FREE SEATS TO TARGET'}
          </span>
        </div>

        <div
          className="tf-hall-grid"
          role="group"
          aria-label={locale === 'ru' ? 'Места сектора A' : 'Sector A seats'}
        >
          {seats.map((seat) => {
            const isSelected = selectedIds.includes(seat.id) && seat.status === 'free';
            const stateClass =
              seat.status === 'sold'
                ? 'is-sold'
                : seat.status === 'locking'
                  ? 'is-locking'
                  : isSelected
                    ? 'is-selected'
                    : 'is-free';

            const stateLabel =
              seat.status === 'sold'
                ? 'SOLD'
                : seat.status === 'locking'
                  ? 'LOCK'
                  : isSelected
                    ? 'TARGET'
                    : 'FREE';

            return (
              <button
                key={seat.id}
                type="button"
                className={`tf-seat ${stateClass}`}
                onClick={() => toggleSeatSelection(seat)}
                disabled={seat.status !== 'free' || isSimulating}
                aria-pressed={isSelected}
              >
                <span>{seat.id}</span>
                <span className="tf-seat-state">{stateLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="tf-controls">
          <button
            type="button"
            className="btn-signal-amber btn-sm"
            onClick={runFlashSale}
            disabled={isSimulating}
          >
            <Play size={13} aria-hidden="true" />
            {locale === 'ru' ? 'Симулировать Flash Sale (24 VU)' : 'Simulate Flash Sale (24 VUs)'}
          </button>

          <button type="button" className="btn-ghost btn-sm" onClick={replayIdempotency}>
            <KeyRound size={13} aria-hidden="true" />
            {locale === 'ru' ? 'Повтор Idempotency-Key' : 'Replay Idempotency-Key'}
          </button>

          <button
            type="button"
            className="btn-ghost btn-sm"
            onClick={resetHall}
            aria-label={locale === 'ru' ? 'Сбросить зал' : 'Reset hall'}
          >
            <RotateCcw size={13} aria-hidden="true" />
            {locale === 'ru' ? 'Сброс' : 'Reset'}
          </button>
        </div>

        <div className="tf-telemetry-row">
          <div className="tf-telemetry-cell">
            <div className="metric-value" style={{ fontSize: '0.92rem' }}>
              {stats.accepted}
            </div>
            <div className="metric-label">{locale === 'ru' ? 'Успешно' : 'Committed'}</div>
          </div>
          <div className="tf-telemetry-cell">
            <div className="metric-value" style={{ fontSize: '0.92rem', color: 'var(--signal-amber)' }}>
              {stats.conflicts}
            </div>
            <div className="metric-label">409 Conflict</div>
          </div>
          <div className="tf-telemetry-cell">
            <div className="metric-value" style={{ fontSize: '0.92rem', color: 'var(--signal-green)' }}>
              {stats.deadlocks}
            </div>
            <div className="metric-label">40P01 Deadlocks</div>
          </div>
          <div className="tf-telemetry-cell">
            <div className="metric-value" style={{ fontSize: '0.92rem', color: 'var(--signal-green)' }}>
              {stats.overbook}
            </div>
            <div className="metric-label">Overbook</div>
          </div>
        </div>

        <div className="tf-log" aria-live="polite">
          {logs.map((line) => (
            <div key={line.id} className="tf-log-line">
              <span className={`tf-log-tag ${line.tone === 'neutral' ? '' : line.tone}`}>
                [{line.tag}]
              </span>
              <span>{line.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

