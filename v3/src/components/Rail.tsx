import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, useSpring, useTransform } from 'framer-motion';
import type { Work } from '../data/work';
import { diagrams } from '../data/diagrams';
import { Pipeline } from './Pipeline';
import { ProjectLink } from './ProjectLink';
import { MotionCard } from './MotionCard';
import { scrollVelocity } from '../lib/smooth';

gsap.registerPlugin(ScrollTrigger);

/** Selected work: the section pins and scrolling down carries the cards sideways. Phones and reduced motion get a
 *  plain sideways scroller instead (styles.css), set by media query so turning a tablet switches it live. */
export function Rail({ items }: { items: Work[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const rawSkew = useTransform(scrollVelocity, [-60, 0, 60], [2.4, 0, -2.4]);
  const skewX = useSpring(rawSkew, { stiffness: 180, damping: 24, mass: 0.5 });

  useGSAP(() => {
    gsap.matchMedia().add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
      const dist = () => Math.max(0, track.current!.scrollWidth - wrap.current!.clientWidth);
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: wrap.current!.closest('section'), start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
    });
  }, { scope: wrap });

  return (
    <div className="rail" ref={wrap}>
      <div className="rail-track" ref={track}>
        {items.map((w, i) => (
          <motion.div
            key={w.slug}
            className="rail-slot"
            style={{ skewX }}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ type: 'spring', stiffness: 220, damping: 26, delay: i * 0.06 }}
          >
            <MotionCard className="rail-card-shell">
              <ProjectLink slug={w.slug} className="rail-card" style={{ ['--field' as string]: w.color }}>
                <div className="rail-top">
                  <span className="mono">{String(i + 1).padStart(2, '0')} / {w.group === 'client' ? 'Client work' : w.role}</span>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{w.title}</h3>
                <p>{w.summary}</p>
                {w.diagram && <div className="rail-diagram"><Pipeline id={`rail-${w.slug}`} d={diagrams[w.diagram]} caption={false} /></div>}
                <dl>
                  {w.facts?.slice(0, 2).map((f) => (
                    <div key={f.label}><dd>{f.value}</dd><dt>{f.label}</dt></div>
                  ))}
                </dl>
              </ProjectLink>
            </MotionCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
