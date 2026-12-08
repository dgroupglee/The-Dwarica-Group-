import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BACKGROUND_CLIPS } from '../data/backgrounds';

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
  useLayoutEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      const plates = gsap.utils.toArray('.scene-stage__plate');
      const tl = gsap.timeline({ defaults: { ease: 'none' } });
      plates.forEach((plate, index) => {
        const start = index / plates.length;
        const length = 1 / plates.length;
        tl.fromTo(plate, { autoAlpha: index === 0 ? 1 : 0, scale: 1, yPercent: index === 0 ? 0 : 12 }, { autoAlpha: 1, scale: 1.04, yPercent: 0, duration: length * .3 }, start)
          .to(plate, { scale: 1.12, duration: length * .4 }, start + length * .3)
          .to(plate, { autoAlpha: 0, scale: 1.15, duration: length * .3 }, start + length * .7);
      });
      ScrollTrigger.create({ trigger: document.documentElement, start: 0, end: 'max', scrub: true, animation: tl, invalidateOnRefresh: true });
    }, root);
    return () => context.revert();
  }, []);
  return <div ref={root} className="scene-stage" aria-hidden="true">
    {PLATES.slice(0, 3).map((slug, index) => <img key={slug} className={`scene-stage__plate plate-${index}`} src={`/scenes/${slug}-1600.webp`} srcSet={`/scenes/${slug}-800.webp 800w, /scenes/${slug}-1600.webp 1600w`} sizes="100vw" alt="" decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} />)}
    {BACKGROUND_CLIPS.procession.mp4 ? <div className="scene-stage__video"><video muted loop playsInline preload="metadata"><source src={BACKGROUND_CLIPS.procession.mp4} type="video/mp4" /></video></div> : null}
    <div className="scene-stage__vignette" />
  </div>;
}
