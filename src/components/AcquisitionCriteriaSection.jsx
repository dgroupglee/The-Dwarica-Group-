const criteria = [
  { text: 'Owner-operated businesses' },
  { text: 'Steady, recurring revenue' },
  { text: 'Positive cash flow' },
  { text: 'Owners ready to transition' },
  { text: 'Strong local reputation' },
];

export default function AcquisitionCriteriaSection() {
  return (
    <section className="front-section front-criteria" data-section-label="10 / CRITERIA" aria-labelledby="front-criteria-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">10 / Acquisition criteria</span>
        <h2 id="front-criteria-title">What we <em>look for</em>.</h2>
      </div>
      <div className="front-criteria__rail">
        {criteria.map(({ text }, index) => (
          <article className="front-criteria__item" key={text} data-front-reveal style={{ '--front-reveal-delay': `${index * 60}ms` }}>
            <span className="front-criteria__number">0{index + 1}</span>
            <h3>{text}</h3>
          </article>
        ))}
        <a className="front-criteria__item front-criteria__link" href="#sectors" data-front-reveal>
          <span className="front-criteria__number">→</span>
          <h3>Explore target sectors</h3>
        </a>
      </div>
    </section>
  );
}
