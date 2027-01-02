import { Briefcase, Calendar, CheckCircle2, Code2, MapPin } from 'lucide-react';
import experience from '../data/experience.json' with { type: 'json' };
import { work } from '../data/work';
import { ProjectLink } from './ProjectLink';

export type Role = (typeof experience)[number];
export const ROLE_COLOR: Record<number, string> = { 1: '#ffffff', 2: '#f4f6f8', 4: '#f6f5f1' };
export const roles = experience;

export const dateRange = (s: string) => s.replace(' - ', ' – ');

export function ExperienceBody({ r }: { r: Role }) {
  const related = r.related_projects.map((id) => work.find((w) => w.id === id)).filter((w) => !!w);
  return (
    <>
      <header className="case-hero case-hero--light" style={{ ['--field' as string]: ROLE_COLOR[r.id] ?? '#ffffff' }}>
        <div className="exp-pills">
          <span className="exp-pill"><Briefcase size={13} strokeWidth={2} aria-hidden="true" />Experience</span>
          <span className="exp-pill"><Calendar size={13} strokeWidth={2} aria-hidden="true" />{dateRange(r.display_date)}</span>
          <span className="exp-pill exp-pill--soft"><MapPin size={13} strokeWidth={2} aria-hidden="true" />Kolhapur, India</span>
        </div>
        <h2 className="case-title">{r.company}</h2>
        <p className="case-line"><b>Cloud PMS</b> — <Code2 size={16} strokeWidth={2} aria-hidden="true" /> {r.title} · {r.summary.replace(/^Cloud PMS\s*—\s*/i, '')}</p>
      </header>
      <div className="case-body">
        {r.highlights.length > 0 && (
          <section className="case-sec">
            <h3>Highlights</h3>
            <ul className="case-list case-list--icons">
              {r.highlights.map((h) => (
                <li key={h}><CheckCircle2 size={17} strokeWidth={2} aria-hidden="true" /><span>{h}</span></li>
              ))}
            </ul>
          </section>
        )}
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
