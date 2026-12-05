import { useEffect } from 'react';
import { FRONT_MOTION } from '../motion/frontMotion';

export default function FrontPageEffects() {
  useEffect(() => {
    const revealElements = [...document.querySelectorAll('.public-home [data-front-reveal]')];
    const sections = [...document.querySelectorAll('.public-home [data-section-label]')];
    const indicator = document.querySelector('[data-front-section-indicator]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rootScrollBehavior = document.documentElement.style.scrollBehavior;
    const bodyPerspective = document.body.style.perspective;
    const bodyMinWidth = document.body.style.minWidth;
    const overflowRoots = [document.documentElement, document.body, document.getElementById('root')].filter(Boolean);
    const rootOverflow = overflowRoots.map((element) => element.style.overflowX);
    const home = document.querySelector('.public-home');
    const motionProperties = {
      '--front-motion-duration': `${FRONT_MOTION.revealDuration}ms`,
      '--front-motion-stagger': `${FRONT_MOTION.stagger}ms`,
      '--front-motion-easing': FRONT_MOTION.easing,
      '--front-motion-offset': `${FRONT_MOTION.revealOffset}px`,
    };
    const previousMotionProperties = Object.keys(motionProperties).map((property) => home?.style.getPropertyValue(property) || '');
    Object.entries(motionProperties).forEach(([property, value]) => home?.style.setProperty(property, value));
    if (reducedMotion) document.documentElement.style.scrollBehavior = 'auto';
    document.body.style.perspective = 'none';
    document.body.style.minWidth = '0';
    overflowRoots.forEach((element) => { element.style.overflowX = 'visible'; });

    let revealObserver;
    let labelObserver;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'));
    } else {
      revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealElements.forEach((element) => revealObserver.observe(element));
    }

    if ('IntersectionObserver' in window) {
      labelObserver = new IntersectionObserver((entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (!visibleSections.length || !indicator) return;
        const viewportCenter = window.innerHeight / 2;
        const current = visibleSections.sort((a, b) => (
          Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - viewportCenter)
          - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - viewportCenter)
        ))[0];
        indicator.textContent = current.target.getAttribute('data-section-label');
      }, { threshold: 0, rootMargin: '-44% 0px -44% 0px' });
      sections.forEach((section) => labelObserver.observe(section));
    }

    return () => {
      revealObserver?.disconnect();
      labelObserver?.disconnect();
      if (reducedMotion) document.documentElement.style.scrollBehavior = rootScrollBehavior;
      document.body.style.perspective = bodyPerspective;
      document.body.style.minWidth = bodyMinWidth;
      overflowRoots.forEach((element, index) => { element.style.overflowX = rootOverflow[index]; });
      Object.keys(motionProperties).forEach((property, index) => {
        if (previousMotionProperties[index]) home?.style.setProperty(property, previousMotionProperties[index]);
        else home?.style.removeProperty(property);
      });
    };
  }, []);

  return null;
}
