import { frontRevealDelay } from '../motion/frontMotion';

const strategies = [
  {
    title: 'Commercial real estate',
    detail: 'Commercial property opportunities, including industrial assets.',
  },
  {
    title: 'Residential real estate',
    detail: 'Residential and industrial property opportunities.',
  },
  {
    title: 'Private equity and acquisitions',
    detail: 'Acquire, operate, and scale businesses.',
  },
  {
    title: 'Capital markets',
    detail: 'Details pending William’s input.',
  },
  {
    title: 'Luxury automotive',
    detail: 'Luxury automotive businesses and asset opportunities.',
  },
  {
    title: 'Watches and fine jewelry',
    detail: 'Watches and fine jewelry opportunities.',
  },
];

export default function SevenStrategiesAccordion() {
  return (
    <section className="front-section front-strategies" id="strategies" data-section-label="04 / STRATEGIES" aria-labelledby="front-strategies-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">04 / How we operate</span>
        <h2 id="front-strategies-title">Different paths. <em>One standard</em>.</h2>
      </div>
      <div className="front-strategies__list">
        {strategies.map(({ title, detail }, index) => (
          <details className="front-strategy" key={title} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
            <summary>
              <span className="front-strategy__number">0{index + 1}</span>
              <span className="front-strategy__title">{title}</span>
              <span className="front-strategy__toggle" aria-hidden="true">+</span>
            </summary>
            <span className={`front-strategy__slice front-strategy__slice--${index + 1}`} aria-hidden="true" />
            <p>{detail}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
