import { useEffect, useRef, useState } from 'react';
import data from '../data/github.json';

const days = data.days as [string, number][];
const max = Math.max(...days.map(([, c]) => c));
const level = (c: number) => (c === 0 ? 0 : c < max * 0.12 ? 1 : c < max * 0.3 ? 2 : c < max * 0.6 ? 3 : 4);
const firstWeekday = new Date(days[0][0] + 'T00:00:00Z').getUTCDay();

export function Heatmap() {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [tip, setTip] = useState<{ date: string; count: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure
      ref={ref}
      className={`heat${inView ? ' is-in' : ''}`}
      aria-label={`${data.total.toLocaleString('en-US')} GitHub contributions in the last year`}
      onMouseLeave={() => setTip(null)}
    >
      <div className="heat-grid" style={{ ['--offset' as string]: firstWeekday }}>
        {days.map(([date, count], i) => {
          const lvl = level(count);
          const col = Math.floor((i + firstWeekday) / 7);
          const row = (i + firstWeekday) % 7;
          return (
            <i
              key={date}
              className={`l${lvl}`}
              style={{
                ['--c' as string]: col,
                ['--r' as string]: row,
                ['--p' as string]: `${((i * 17) % 36) / 10}s`,
              }}
              title={`${count} on ${date}`}
              onMouseEnter={() => setTip({ date, count })}
            />
          );
        })}
      </div>
      <figcaption className="heat-legend">
        <span>
          {tip ? (
            <><b>{tip.count}</b> {tip.count === 1 ? 'contribution' : 'contributions'} on {tip.date}</>
          ) : (
            <><b>{data.total.toLocaleString('en-US')}</b> contributions in the last year</>
          )}
        </span>
        <span className="heat-scale" aria-hidden="true">Less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> More</span>
      </figcaption>
    </figure>
  );
}
