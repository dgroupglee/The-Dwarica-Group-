import Lenis from 'lenis';

export function initLenis() {
  if (typeof window === 'undefined') return () => undefined;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return () => undefined;

  const lenis = new Lenis({
    autoRaf: false,
    lerp: 0.085,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.05,
  });

  let frameId = 0;
  const raf = (time) => {
    lenis.raf(time);
    frameId = window.requestAnimationFrame(raf);
  };

  document.documentElement.classList.add('lenis', 'lenis-smooth');
  frameId = window.requestAnimationFrame(raf);

  return () => {
    window.cancelAnimationFrame(frameId);
    lenis.destroy();
    document.documentElement.classList.remove('lenis', 'lenis-smooth');
  };
}
