import { useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalTrack({ id, label, subline, panels }) {
  const root = useRef(null);
  const track = useRef(null);
  useLayoutEffect(() => {
    if (!root.current || !track.current || window.matchMedia('(max-width: 767px), (prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      const distance = () => Math.max(0, track.current.scrollWidth - window.innerWidth + 48);
      gsap.to(track.current, { x: () => -distance(), ease: 'none', scrollTrigger: {
        trigger: root.current, start: 'top top', end: () => `+=${distance() + window.innerHeight * 1.6}`, pin: true, scrub: true, invalidateOnRefresh: true
      }});
    }, root);
    return () => context.revert();
  }, [panels.length]);
  return <section ref={root} id={id} className="horizontal-track v3-section" aria-label={label}>
    <div className="horizontal-track__stage">
      <div className="horizontal-track__header"><div><span className="v3-kicker">{label}</span>{subline ? <p className="horizontal-track__subline">{subline}</p> : null}</div><span className="horizontal-track__counter">01 / {String(panels.length).padStart(2, '0')}</span></div>
      <div ref={track} className="horizontal-track__row" tabIndex="0">
        {panels.map((panel, index) => <motion.article className="horizontal-track__panel" key={panel.title} whileInView={{ opacity: 1 }} initial={{ opacity: .48 }} viewport={{ once: true, amount: .5 }}><span className="horizontal-track__number">0{index + 1}</span><h2>{panel.title}</h2><p>{panel.body}</p></motion.article>)}
      </div>
    </div>
  </section>;
}
