import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollEngine } from '../utils/scrollEngine';
import OfficeBuildingArtwork from './OfficeBuildingArtwork';

gsap.registerPlugin(ScrollTrigger);

export default function OfficeFacadeRail() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.hardwareConcurrency <= 4) return undefined;
    initScrollEngine();
    const context = gsap.context(() => {
      gsap.to('.site-office-rail__left', { yPercent: 16, ease: 'none', scrollTrigger: { trigger: '.v3-public-home', start: 'top top', end: 'bottom bottom', scrub: true } });
      gsap.to('.site-office-rail__right', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.v3-public-home', start: 'top top', end: 'bottom bottom', scrub: true } });
    });
    return () => context.revert();
  }, []);

  return (
    <div className="site-office-rail" aria-hidden="true">
      <OfficeBuildingArtwork className="site-office-rail__left" />
      <OfficeBuildingArtwork className="site-office-rail__right" />
    </div>
  );
}
