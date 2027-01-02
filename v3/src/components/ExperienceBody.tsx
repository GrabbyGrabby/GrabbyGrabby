import experience from '../data/experience.json' with { type: 'json' };
import { work } from '../data/work';
import { ProjectLink } from './ProjectLink';

export type Role = (typeof experience)[number];
export const ROLE_COLOR: Record<number, string> = { 1: '#c6ff2e', 2: '#2bb8ff', 4: '#7c5cff' };
export const roles = experience;

export const dateRange = (s: string) => s.replace(' - ', ' – ');

export function ExperienceBody({ r }: { r: Role }) {
  const related = r.related_projects.map((id) => work.find((w) => w.id === id)).filter((w) => !!w);
  return (
    <>
      <header className={`case-hero${r.id === 1 ? ' case-hero--rn' : ''}`} style={{ ['--field' as string]: ROLE_COLOR[r.id] ?? '#c6ff2e' }}>
        <p className="mono case-back">Experience · {dateRange(r.display_date)}</p>
        <h2 className="case-title">{r.company}</h2>
        <p className="case-line"><b>Cloud PMS</b> — {r.title} · {r.summary.replace(/^Cloud PMS\s*—\s*/i, '')}</p>
      </header>
      <div className="case-body">
        {r.highlights.length > 0 && <section className="case-sec"><h3>Highlights</h3><ul className="case-list">{r.highlights.map((h) => <li key={h}>{h}</li>)}</ul></section>}
        {related.length > 0 && (
          <section className="case-sec"><h3>Projects</h3>
            <ul className="case-related">{related.map((w) => <li key={w.slug}><ProjectLink slug={w.slug}>{w.title}</ProjectLink></li>)}</ul>
          </section>
        )}
        <section className="case-sec"><h3>Stack</h3><ul className="chips">{r.skills.map((s) => <li key={s}>{s}</li>)}</ul></section>
      </div>
    </>
  );
}
