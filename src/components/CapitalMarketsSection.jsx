import { useState } from 'react';

const standards = [
  { title: 'Ownership', detail: 'William to supply this principle.' },
  { title: 'Market intelligence', detail: 'William to supply this principle.' },
  { title: 'Operating discipline', detail: 'William to supply this principle.' },
];

export default function CapitalMarketsSection() {
  const [activeStandard, setActiveStandard] = useState(0);

  return (
    <section
      className="jc-standard"
      id="operating-standard"
      data-section-label="08 / OPERATING STANDARD"
      aria-labelledby="jc-standard-title"
    >
      <header className="jc-standard__heading">
        <span className="jc-kicker" data-front-reveal>08 / Operating standard</span>
        <h2 className="jc-section-title" id="jc-standard-title" data-front-reveal>
          Principles are <em>practiced.</em>
        </h2>
      </header>
      <div className="jc-standard__console" data-front-reveal>
        <div className="jc-standard__console-heading">
          <span className="jc-kicker">Core principles</span>
          <span>Editable draft</span>
        </div>
        <div className="jc-standard__choices" role="group" aria-label="Core principles">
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
        <div className="jc-standard__detail" aria-live="polite">
          <span>{standards[activeStandard].title}</span>
          <p>{standards[activeStandard].detail}</p>
        </div>
      </div>
      <div className="jc-standard__markets" data-front-reveal>
        <span className="jc-kicker">Capital Markets / shared leadership</span>
        <details>
          <summary>Capital Markets strategy</summary>
          <p>William to define this strategy and its shared leadership.</p>
        </details>
      </div>
    </section>
  );
}
