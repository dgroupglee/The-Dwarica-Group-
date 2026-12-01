import { frontRevealDelay } from '../motion/frontMotion';

const criteria = [
  'Owner-operated businesses',
  'Steady, recurring revenue',
  'Positive cash flow',
  'Owners ready to transition',
  'Strong local reputation',
];

export default function AcquisitionCriteriaSection() {
  return (
    <section
      className="jc-criteria"
      id="acquisition-criteria"
      data-section-label="12 / WHAT WE LOOK FOR"
      aria-labelledby="jc-criteria-title"
    >
      <header>
        <span className="jc-kicker" data-front-reveal>12 / What we look for</span>
        <h2 className="jc-section-title" id="jc-criteria-title" data-front-reveal>
          The right <em>foundations.</em>
        </h2>
      </header>
      <ol className="jc-criteria__rail">
        {criteria.map((text, index) => (
          <li key={text} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index % 3) }}>
            <span>0{index + 1}</span>
            <h3>{text}</h3>
          </li>
        ))}
      </ol>
    </section>
  );
}
