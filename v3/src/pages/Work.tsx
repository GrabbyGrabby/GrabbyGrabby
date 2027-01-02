import { featuredWork, work } from '../data/work';
import { diagrams } from '../data/diagrams';
import { Pipeline } from '../components/Pipeline';
import { ProjectLink } from '../components/ProjectLink';

export function WorkPage() {
  return (
    <section className="pj">
      <header className="pj-head">
        <h1>Projects<sup className="mono">{work.length}</sup></h1>
        <p>Most of this is AI tooling and desktop software, built end to end by me. The ones with a source link are public.</p>
      </header>

      <div className="pj-tiles">
        {featuredWork.map((w, i) => (
          <ProjectLink key={w.slug} slug={w.slug} className={`pj-tile${i < 2 ? ' is-big' : ''}`} style={{ ['--field' as string]: w.color }}>
            <span className="mono">{String(i + 1).padStart(2, '0')} · {w.domains.slice(0, 2).join(' · ')}</span>
            <h2>{w.title}</h2>
            {i < 2 && <p>{w.summary}</p>}
            {w.diagram && <div className="pj-diagram"><Pipeline id={`pj-${w.slug}`} d={diagrams[w.diagram]} caption={false} /></div>}
            {w.facts && <p className="pj-fact"><b>{w.facts[0].value}</b> {w.facts[0].label}</p>}
          </ProjectLink>
        ))}
      </div>
    </section>
  );
}
