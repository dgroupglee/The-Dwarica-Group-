import { useEffect, useState } from 'react';
import { frontRevealDelay } from '../motion/frontMotion';

const sectors = [
  { title: 'Automotive', detail: 'Dealerships, auto body shops, and automotive retail and aftermarket such as tints, rims, and accessories.' },
  { title: 'Food and hospitality', detail: 'Restaurants, cafes, bars, lounges, and catering.' },
  { title: 'Healthcare and home care', detail: 'Home care, medical and dental offices, assisted-living style homes, and care staffing.' },
  { title: 'Financial services', detail: 'CPA and accounting firms, advisory firms, MCA, and lending companies.' },
  { title: 'Home services', detail: 'HVAC and related home services.' },
  { title: 'Commercial cleaning', detail: 'Commercial and facility cleaning contracts.' },
  { title: 'Luxury goods', detail: 'Fine watches, jewelry, and gold.' },
  { title: 'Real assets', detail: 'Commercial, residential, and industrial real estate.' },
];

export default function SectorTargetsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const beats = [...document.querySelectorAll('[data-sector-beat]')];
    if (!beats.length || !('IntersectionObserver' in window)) return undefined;

    const media = window.matchMedia('(min-width: 900px)');
    let observer;
    const observe = () => {
      observer?.disconnect();
      if (!media.matches) return;
      observer = new IntersectionObserver((entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        const center = window.innerHeight / 2;
        const current = visible.sort((a, b) => (
          Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - center)
          - Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - center)
        ))[0];
        setActiveIndex(Number(current.target.dataset.sectorBeat));
      }, { threshold: 0, rootMargin: '-44% 0px -44% 0px' });
      beats.forEach((beat) => observer.observe(beat));
    };

    observe();
    media.addEventListener('change', observe);
    return () => {
      observer?.disconnect();
      media.removeEventListener('change', observe);
    };
  }, []);

  const active = sectors[activeIndex];

  return (
    <section
      className="jc-sectors"
      id="sectors"
      data-section-label="03 / SECTORS"
      aria-labelledby="jc-sectors-title"
    >
      <header className="jc-sectors__heading">
        <span className="jc-kicker" data-front-reveal>03 / Sectors we target</span>
        <h2 className="jc-section-title" id="jc-sectors-title" data-front-reveal>
          Eight areas. <em>One standard.</em>
        </h2>
        <p data-front-reveal>Target sectors only. No current ownership or operating status is represented here.</p>
      </header>

      <div className="jc-sector-sequence">
        <div className="jc-sector-stage" aria-live="polite">
          <ol className="jc-sector-stage__index" aria-label="Sector sequence">
            {sectors.map((sector, index) => (
              <li key={sector.title} aria-current={index === activeIndex ? 'step' : undefined}>
                <span>0{index + 1}</span>
                <span>{sector.title}</span>
              </li>
            ))}
          </ol>
          <div className="jc-sector-stage__current" key={activeIndex}>
            <span className="jc-kicker">0{activeIndex + 1} / Sector</span>
            <h3>{active.title}</h3>
            <p>{active.detail}</p>
          </div>
        </div>
        <div className="jc-sector-sequence__track" aria-hidden="true">
          {sectors.map((sector, index) => (
            <div className="jc-sector-sequence__beat" key={sector.title} data-sector-beat={index} />
          ))}
        </div>
      </div>

      <ol className="jc-sector-mobile" aria-label="Sectors we target">
        {sectors.map((sector, index) => (
          <li key={sector.title} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index % 3) }}>
            <span className="jc-sector-mobile__number">0{index + 1}</span>
            <div>
              <h3>{sector.title}</h3>
              <p>{sector.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
