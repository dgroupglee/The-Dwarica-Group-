import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BackgroundVideo from './BackgroundVideo';
import { BACKGROUND_CLIPS } from '../data/backgrounds';

gsap.registerPlugin(ScrollTrigger);

export default function PillarInterlude({ label = 'Continuity' }) {
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      const columns = gsap.utils.toArray('.pillar-interlude__column');
      gsap.fromTo(columns, { yPercent: (index) => -18 - index * 4, opacity: (index) => 0.2 + index * 0.08 }, {
        yPercent: (index) => 8 + index * 3,
        opacity: (index) => 0.42 + index * 0.08,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => context.revert();
  }, []);

  return <div ref={root} className="pillar-interlude" aria-label={label}>
    <BackgroundVideo clip={BACKGROUND_CLIPS.procession} opacity={0.24} />
    <div className="procession-motif" aria-hidden="true" role="presentation">
      {[0, 1, 2, 3, 4].map((index) => <span className="procession-figure" key={index}><i /><b /><em /><u /></span>)}
    </div>
    <div className="pillar-interlude__columns" aria-hidden="true">
      {['far', 'mid', 'near', 'near', 'mid', 'far'].map((tier, index) => <svg key={`${tier}-${index}`} className={`pillar-interlude__column pillar-interlude__column--${tier}`} viewBox="0 0 80 400"><use href="#column" /></svg>)}
    </div>
    <svg className="pillar-interlude__line" viewBox="0 0 240 24" aria-hidden="true"><path d="M0 12h78l9-8 9 16 9-16 9 8h126" /></svg>
    <span>{label}</span>
  </div>;
}
