import { useEffect, useRef } from 'react';
import { frontRevealDelay } from '../motion/frontMotion';

export default function HeroSection() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return undefined;
    const layers = [
      [hero.querySelector('.front-hero__video-slot'), 8, 6],
      [hero.querySelector('.front-hero__water'), 14, 8],
      [hero.querySelector('.front-hero__crystal'), -22, -12],
    ];
    const onPointerMove = (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      layers.forEach(([layer, xDepth, yDepth]) => {
        if (!layer) return;
        const xOffset = x * xDepth;
        const yOffset = y * yDepth;
        layer.style.transform = layer.classList.contains('front-hero__crystal')
          ? `translate3d(${xOffset}px, calc(-50% + ${yOffset}px), 0)`
          : `translate3d(${xOffset}px, ${yOffset}px, 0)`;
      });
    };
    const resetLayers = () => layers.forEach(([layer]) => { if (layer) layer.style.transform = ''; });
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', resetLayers);
    return () => {
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', resetLayers);
    };
  }, []);

  return (
    <section ref={heroRef} className="front-hero" id="hero" data-section-label="00 / INTRODUCTION" aria-labelledby="front-hero-title">
      <div className="front-hero__video-slot" data-video-slot="new-hero-video" aria-hidden="true" />
      <svg className="front-hero__water" viewBox="0 0 1600 440" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M0 180c180-66 290 68 470 22s250-68 405-7 285 64 420 4 200-47 305-17M0 265c214-42 295 57 480 24s250-62 405-12 282 55 425 7 205-42 290-18M0 355c186-30 318 37 497 14s255-50 401-8 286 39 424 5 192-32 278-13" stroke="url(#water-lines)" strokeWidth="1" />
        <defs>
          <linearGradient id="water-lines" x1="0" x2="1600" y1="100" y2="360" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0b1220" stopOpacity=".1" />
            <stop offset=".48" stopColor="#a9c9ea" stopOpacity=".65" />
            <stop offset="1" stopColor="#5588c2" stopOpacity=".05" />
          </linearGradient>
        </defs>
      </svg>
      <div className="front-hero__sweep" aria-hidden="true" />
      <span className="front-kicker front-hero__label">Private equity platform</span>
      <svg className="front-hero__crystal" viewBox="0 0 640 640" fill="none" aria-hidden="true">
        <path d="M320 24 516 180 572 362 320 616 68 362 124 180 320 24Z" fill="url(#crystal-fill)" fillOpacity=".38" stroke="url(#crystal-stroke)" strokeWidth="1.5" />
        <path d="m124 180 196 34 196-34M68 362l252-148 252 148M320 24v190m0 402V214M68 362h504M124 180l196 182 196-182M68 362l252 254 252-254m-252-402L124 180m196 34L516 180m-196 34 252 148m-252-148L68 362m252-148 196 328m-196-328L68 362m252-148v402m0-402L68 362m252-148 252 148M124 180l196 436m196-436L320 616" stroke="url(#crystal-stroke)" strokeOpacity=".66" strokeWidth="1" />
        <defs>
          <linearGradient id="crystal-fill" x1="124" x2="516" y1="70" y2="500" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d8e3ee" stopOpacity=".32" />
            <stop offset=".48" stopColor="#5588c2" stopOpacity=".22" />
            <stop offset="1" stopColor="#d8e3ee" stopOpacity=".18" />
          </linearGradient>
          <linearGradient id="crystal-stroke" x1="68" x2="572" y1="24" y2="616" gradientUnits="userSpaceOnUse">
            <stop stopColor="#f4f7fb" />
            <stop offset=".5" stopColor="#85add8" />
            <stop offset="1" stopColor="#d8e3ee" />
          </linearGradient>
        </defs>
      </svg>
      <div className="front-hero__inner">
        <h1 id="front-hero-title" data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(1) }}>The Dwarica <em>Group</em>.</h1>
        <p data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(2) }}>We acquire, operate, and scale businesses and real assets.</p>
        <div className="front-hero__actions" data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(3) }}>
          <a className="front-button front-button--primary" href="#sectors">Explore our sectors</a>
          <a className="front-button front-button--quiet" href="#capital-desk">Request investor access</a>
        </div>
      </div>
      <a className="front-hero__scroll" href="#who-we-are" aria-label="Scroll to who we are">
        <span aria-hidden="true" />
        Scroll to discover
      </a>
    </section>
  );
}
