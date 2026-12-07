import { useEffect, useState } from 'react';

const MSK_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Moscow',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

function formatMoscowNow(): string {
  return MSK_FORMATTER.format(new Date());
}

/** Isolated Moscow time readout so ticking does not re-render parent pages. */
export function MoscowClock() {
  const [clock, setClock] = useState<string>(formatMoscowNow);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatMoscowNow()), 15000);
    return () => window.clearInterval(id);
  }, []);

  return <span className="mono">{clock}</span>;
}

