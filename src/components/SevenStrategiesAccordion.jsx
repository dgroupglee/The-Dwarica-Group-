import { frontRevealDelay } from '../motion/frontMotion';

const strategies = [
  { title: 'Commercial real estate', detail: 'Commercial property and land.' },
  { title: 'Residential real estate', detail: 'Residential property, including industrial real estate.' },
  { title: 'Private equity and acquisitions', detail: 'Businesses to acquire, operate, and scale.' },
  { title: 'Capital markets', detail: 'Details to be supplied by William.' },
  { title: 'Luxury automotive', detail: 'Luxury automotive businesses and assets.' },
  { title: 'Watches and fine jewelry', detail: 'Fine watches and jewelry.' },
];

export default function SevenStrategiesAccordion() {
  return (
    <section
      className="jc-strategies"
      id="strategies"
      data-section-label="07 / STRATEGIES"
      aria-labelledby="jc-strategies-title"
    >
      <header className="jc-strategies__heading">
        <span className="jc-kicker" data-front-reveal>07 / Strategies</span>
        <h2 className="jc-section-title" id="jc-strategies-title" data-front-reveal>
          {strategies.length} ways to <em>build.</em>
        </h2>
      </header>
      <div className="jc-strategies__list">
        {strategies.map(({ title, detail }, index) => (
          <details className="jc-strategy" key={title} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index % 3) }}>
            <summary>
              <span className="jc-strategy__number">0{index + 1}</span>
              <span className="jc-strategy__title">{title}</span>
              <span className="jc-strategy__toggle" aria-hidden="true">+</span>
            </summary>
            <div className="jc-strategy__panel">
              <div><p>{detail}</p></div>
            </div>
          </details>
        ))}
      </div>
      <span className="jc-strategies__count">{String(strategies.length).padStart(2, '0')} / STRATEGIES</span>
    </section>
  );
}
