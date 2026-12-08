import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PLATES = [
  'sky-pillar-tops', 'temple-frame-dusk', 'colonnade-low-floor', 'temple-base-steps',
  'journey-frame-1', 'journey-frame-2', 'journey-frame-3', 'journey-frame-4',
  'journey-frame-5', 'journey-frame-6', 'navy-corridor-dark', 'portal-frame-1',
  'portal-frame-2', 'portal-frame-3', 'fog-temple-corner', 'pillar-base-closeup',
  'storm-colonnade-steps', 'moonlit-corridor', 'looking-up-dark', 'navy-corridor-dark',
];

export default function SceneStage() {
  const root = useRef(null);
  const [start, setStart] = useState(0);
  const reduced = typeof window !== 'undefined' && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.hardwareConcurrency || 8) <= 4);
  useLayoutEffect(() => {
    if (!root.current || reduced) return undefined;
    const context = gsap.context(() => {
      ScrollTrigger.create({ trigger: document.documentElement, start: 0, end: 'max', scrub: true, invalidateOnRefresh: true, onUpdate: (self) => {
        const next = Math.min(PLATES.length - 1, Math.floor(self.progress * PLATES.length));
        setStart((current) => next === current ? current : Math.max(0, Math.min(PLATES.length - 3, next - 1)));
      }});
    }, root);
    return () => context.revert();
  }, [reduced]);
  useLayoutEffect(() => {
    if (!root.current || reduced) return undefined;
    const plates = gsap.utils.toArray('.scene-stage__plate');
    gsap.fromTo(plates, { autoAlpha: 0, scale: 1.03, yPercent: 10 }, { autoAlpha: 1, scale: 1.08, yPercent: 0, duration: 1.2, stagger: 0.08, ease: 'power2.out', overwrite: true });
    return undefined;
  }, [start, reduced]);
  const visible = reduced ? [PLATES[2]] : PLATES.slice(start, start + 3);
  return <div ref={root} className="scene-stage" aria-hidden="true">
    {visible.map((slug, index) => <img key={`${slug}-${start}-${index}`} className={`scene-stage__plate plate-${index}`} src={`/scenes/${slug}-1600.webp`} srcSet={`/scenes/${slug}-800.webp 800w, /scenes/${slug}-1600.webp 1600w`} sizes="100vw" alt="" decoding="async" fetchPriority={start === 0 && index === 0 ? 'high' : 'auto'} />)}
    <div className="scene-stage__vignette" />
  </div>;
}
