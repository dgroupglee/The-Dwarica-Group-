import { useEffect, useRef, useState } from 'react';
import { RollingMetric } from './CinematicSystems';
import { Button } from './ui/button';


const words = ['Six', 'Strategies.', 'One', 'Compounding', 'System.'];
const heroStats = [
  { value: 6, label: 'operating lanes' },
  { value: 3, label: 'global capital corridors' },
  { value: 24, label: 'hour market vigilance' },
];

export default function HeroSection() {
  const root = useRef(null);
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    const video = videoRef.current;
    const hero = root.current;
    if (!video || !hero) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVideoReady(true);
        video.play().catch(() => undefined);
      }
      else video.pause();
    }, { threshold: 0.05 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} id="hero" className="hero-section site-shell">
      <div className="hero-mobile-background" aria-hidden="true" />
      <div className="hero-video-layer" aria-hidden="true" data-video-slot="hero-background">
        <video ref={videoRef} autoPlay muted loop playsInline preload="none" poster="/hero-poster.jpg" aria-hidden="true">
          {videoReady ? <><source src="/hero-video.webm" type="video/webm" /><source src="/hero-video.mp4" type="video/mp4" /></> : null}
        </video>
      </div>
      <div className="hero-video-overlay" aria-hidden="true" />
      <div className="hero-watermark" aria-hidden="true">DG</div>
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="hero-monogram" aria-label="The Dwarica Group mark">D<span>G</span></div>
          <div className="hero-kicker">Private capital architecture</div>
          <h1 className="hero-heading font-serif font-medium tracking-tight text-zinc-100" aria-label="Six Strategies. One Compounding System.">
            {words.map((word, index) => (
              <span key={word + index} className="hero-word">{word}&nbsp;</span>
            ))}
          </h1>
          <p className="hero-sub">
            The Dwarica Group is a multi-strategy private investment platform focused on disciplined ownership, direct capital deployment, and long-duration compounding across real assets, operating businesses, liquid markets, luxury inventory, and creative infrastructure.
          </p>
          <div className="hero-actions">
            <Button
              render={<a href="#capital-desk" data-ripple />}
              nativeButton={false}
              variant="default"
              size="lg"
              className="w-full sm:w-auto"
            >
              Request Allocation
            </Button>
            <Button
              render={<a href="#strategies" data-ripple />}
              nativeButton={false}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              Explore Strategies
            </Button>
          </div>
          <div className="hero-stats" aria-label="Firm metrics">
            {heroStats.map((item) => (
              <div key={item.label} className="hero-stat">
                <span><RollingMetric value={item.value} /></span>
                <small>{item.label}</small>
              </div>
            ))}
          </div>
          <div className="architecture-brief">
            <div><span>01 / Generate</span><strong>Transactional liquidity</strong><p>High-conviction asset desks create working capital and live market intelligence.</p></div>
            <div><span>02 / Deploy</span><strong>Durable ownership</strong><p>Capital is directed into real estate, operating businesses, liquid markets, and intellectual property.</p></div>
            <div><span>03 / Compound</span><strong>Institutional continuity</strong><p>Recycled yield expands the platform while preserving optionality across cycles.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
