import { ArrowUpRight, Calendar, Code2 } from 'lucide-react';
import { Heatmap } from '../components/Heatmap';
import { Link } from 'react-router-dom';
import { openSource, person, principles } from '../content';
import { examples } from '../data/work';
import { ProjectLink } from '../components/ProjectLink';
import { roleLink } from '../components/ProjectOverlay';
import { dateRange } from '../components/ExperienceBody';
import experience from '../data/experience.json';

export function AboutPage() {
  return (
    <div className="about">
      <section className="ab-hero" style={{ gridTemplateColumns: '1fr' }}>
        <div>
          <h1>About {person.nickname}</h1>
          <p className="ab-lede">{person.intro}</p>
          <p>{person.about}</p>
          <p>I built {examples.map(({ product, label, project }, i) => (
            <span key={project.slug}>{i === 0 ? '' : i === examples.length - 1 ? ' and ' : ', '}<ProjectLink slug={project.slug}>{product}</ProjectLink> for {label}</span>
          ))}.</p>
        </div>
      </section>
      <section className="ab-sec"><h2>On GitHub</h2><Heatmap /></section>
      <section className="ab-sec">
        <h2>Experience</h2>
        <ol className="ab-roles">{experience.map((r) => <li key={r.id}><Link to={roleLink(r.id)}><p className="exp-pill"><Calendar size={13} strokeWidth={2} aria-hidden="true" />{dateRange(r.display_date)}</p><h3>{r.company}<span><Code2 size={14} strokeWidth={2} aria-hidden="true" />{r.title}</span></h3><p>{r.summary}</p><b className="exp-open">Case study<ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" /></b></Link></li>)}</ol>
      </section>
      <section className="ab-sec">
        <h2>How I work</h2>
        <ul className="ab-principles">{principles.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.text}</p></li>)}</ul>
      </section>
      <section className="ab-sec">
        <h2>Open source</h2>
        <p className="ab-note">{openSource.headline}</p>
        <ul className="ab-oss">{openSource.items.map((o) => <li key={o.repo}><a href={o.url} target="_blank" rel="noreferrer"><b>{o.repo}</b><span>{o.text}</span><em className="mono">{o.count}</em></a></li>)}</ul>
      </section>
    </div>
  );
}
