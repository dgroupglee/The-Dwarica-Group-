import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollEngine } from '../utils/scrollEngine';
gsap.registerPlugin(ScrollTrigger);
export default function PillarScrollRail() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.hardwareConcurrency <= 4) return undefined;
    initScrollEngine();
    const context = gsap.context(() => {
      gsap.to('.site-pillar-rail__left', { yPercent: 24, xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.v3-public-home', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.site-pillar-rail__right', { yPercent: -18, xPercent: 8, ease: 'none', scrollTrigger: { trigger: '.v3-public-home', start: 'top top', end: 'bottom bottom', scrub: true } });
    });
    return () => context.revert();
  }, []);
  return <div className="site-pillar-rail" aria-hidden="true"><svg className="site-pillar-rail__left" viewBox="0 0 80 400"><use href="#column" /></svg><svg className="site-pillar-rail__right" viewBox="0 0 80 400"><use href="#column" /></svg></div>;
}
