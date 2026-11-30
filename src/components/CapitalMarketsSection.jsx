import { useState } from 'react';

const standards = [
  { title: 'Ownership', detail: 'Principle details pending William’s input.' },
  { title: 'Market intelligence', detail: 'Principle details pending William’s input.' },
  { title: 'How we operate', detail: 'Principle details pending William’s input.' },
];

export default function CapitalMarketsSection() {
  const [activeStandard, setActiveStandard] = useState(0);

  return (
    <section className="front-section front-standard" data-section-label="06 / OPERATING STANDARD" aria-labelledby="front-standard-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">06 / Operating Standard</span>
        <h2 id="front-standard-title">Market intelligence is an operating <em>input</em>.</h2>
      </div>
      <div className="front-standard__console" data-front-reveal>
        <div className="front-standard__console-heading">
          <span className="front-kicker">Core principles</span>
          <span>Details pending William’s input</span>
        </div>
        <div className="front-standard__choices" role="group" aria-label="Operating principles">
          {standards.map((standard, index) => (
            <button
              type="button"
              aria-pressed={index === activeStandard}
              key={standard.title}
              onClick={() => setActiveStandard(index)}
            >
              <span>0{index + 1}</span>
              <strong>{standard.title}</strong>
            </button>
          ))}
        </div>
        <div className="front-standard__detail" aria-live="polite">
          <span>{standards[activeStandard].title}</span>
          <p>{standards[activeStandard].detail}</p>
        </div>
      </div>
      <div className="front-capital-markets" data-front-reveal>
        <span className="front-kicker">Capital Markets / shared leadership</span>
        <details>
          <summary>Capital Markets strategy</summary>
          <p>Copy pending William’s input on the firm’s actual liquid-market activity and shared leadership.</p>
        </details>
      </div>
    </section>
  );
}
