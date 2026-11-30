import { useState } from 'react';
import { frontRevealDelay } from '../motion/frontMotion';

const sectors = [
  { title: 'Automotive', detail: 'Car dealerships, auto body shops, retail, and aftermarket services.' },
  { title: 'Food and hospitality', detail: 'Restaurants, cafes, bars, lounges, and catering.' },
  { title: 'Healthcare and home care', detail: 'Healthcare and home-care providers, assisted-living settings, and DSP staffing for healthcare and residential care.' },
  { title: 'Financial services', detail: 'CPA and accounting firms, advisory firms, MCA, and lending companies.' },
  { title: 'Home services', detail: 'HVAC and related home services.' },
  { title: 'Commercial cleaning', detail: 'Commercial and facility cleaning contracts.' },
  { title: 'Luxury goods', detail: 'Fine watches, jewelry, and gold.' },
  { title: 'Real assets', detail: 'Commercial, industrial, and residential real estate.' },
];

export default function SectorTargetsSection() {
  const [openSector, setOpenSector] = useState(null);

  return (
    <section className="front-section front-sectors" id="sectors" data-section-label="02 / SECTORS" aria-labelledby="front-sectors-title">
      <div className="front-section__heading front-section__heading--wide" data-front-reveal>
        <div>
          <span className="front-kicker">02 / Areas of focus</span>
          <h2 id="front-sectors-title">Where we <em>look</em>.</h2>
        </div>
        <p>Target sectors only. No current ownership or operating status is represented here.</p>
      </div>
      <div className="front-sectors__grid">
        {sectors.map(({ title, detail }, index) => (
          <details
            className="front-sector-card"
            key={title}
            open={openSector === index}
            data-front-reveal
            style={{ '--front-reveal-delay': frontRevealDelay(index % 4) }}
            onToggle={(event) => {
              const isOpen = event.currentTarget.open;
              setOpenSector((current) => (isOpen ? index : current === index ? null : current));
            }}
          >
            <summary>
              <span className="front-sector-card__number">0{index + 1}</span>
              <h3>{title}</h3>
              <span className="front-sector-card__plus" aria-hidden="true">+</span>
            </summary>
            <p>{detail}</p>
          </details>
        ))}
      </div>
      <p className="front-sectors__note" data-front-reveal>Care businesses with durable, recurring demand.</p>
    </section>
  );
}
