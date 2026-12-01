import { useEffect, useRef } from 'react';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const frame = hero.querySelector('.jc-opening__frame');
    const mark = hero.querySelector('.jc-opening__mark');
    const copy = hero.querySelector('.jc-opening__copy');
    let frameId = 0;

    const updateScroll = () => {
      frameId = 0;
      const bounds = hero.getBoundingClientRect();
      const progress = clamp(-bounds.top / (bounds.height * 0.24), 0, 1);
      const gap = 9 * (1 - progress);
      frame.style.setProperty('--jc-frame-scale', String(1 - progress * 0.18));
      mark.style.setProperty('--jc-mark-left', `${-gap}px`);
      mark.style.setProperty('--jc-mark-right', `${gap}px`);
      mark.style.setProperty('--jc-mark-rise', `${100 * progress}px`);
      copy.style.setProperty('--jc-copy-rise', `${16 * progress}px`);
      copy.style.opacity = String(1 - progress);
    };

    const onScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateScroll);
    };
    const onPointerMove = (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      frame.style.setProperty('--jc-pointer-x', `${x * 5}px`);
      frame.style.setProperty('--jc-pointer-y', `${y * 5}px`);
      mark.style.setProperty('--jc-mark-pointer-x', `${x * 8}px`);
      mark.style.setProperty('--jc-mark-pointer-y', `${y * 8}px`);
    };
    const onPointerLeave = () => {
      frame.style.setProperty('--jc-pointer-x', '0px');
      frame.style.setProperty('--jc-pointer-y', '0px');
      mark.style.setProperty('--jc-mark-pointer-x', '0px');
      mark.style.setProperty('--jc-mark-pointer-y', '0px');
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    if (window.matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('pointermove', onPointerMove);
      hero.addEventListener('pointerleave', onPointerLeave);
    }
    updateScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="jc-opening"
      id="hero"
      data-section-label="00 / THE DWARICA GROUP"
      aria-labelledby="jc-opening-title"
    >
      <div className="jc-opening__frame" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="jc-opening__composition">
        <span className="jc-opening__mark" data-mark="DG" aria-hidden="true">DG</span>
        <div className="jc-opening__copy">
          <h1 id="jc-opening-title">The Dwarica Group</h1>
          <p>Private Equity Holding Company</p>
        </div>
      </div>
      <div data-video-slot="opening-media" hidden />
      <a className="jc-opening__scroll" href="#what-we-do">
        <span aria-hidden="true" />
        Scroll to begin
      </a>
    </section>
  );
}
