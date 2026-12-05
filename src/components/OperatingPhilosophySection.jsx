import { frontRevealDelay } from '../motion/frontMotion';

const managementStructure = [
  'Clear ownership for the whole business.',
  'Leaders close to the work.',
  'Written standards and direct accountability.',
];

export default function OperatingPhilosophySection() {
  return (
    <section
      className="jc-operating"
      id="how-we-operate"
      data-section-label="04 / HOW WE OPERATE"
      aria-labelledby="jc-operating-title"
    >
      <header className="jc-operating__heading">
        <span className="jc-kicker" data-front-reveal>04 / How we operate</span>
        <h2 className="jc-section-title" id="jc-operating-title" data-front-reveal>
          We don&apos;t just buy it. <em>We run it.</em>
        </h2>
      </header>
      <ol className="jc-operating__structure">
        {managementStructure.map((line, index) => (
          <li key={line} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
            <span>0{index + 1}</span>
            <p>{line}</p>
          </li>
        ))}
      </ol>
      <p className="jc-operating__summary" data-front-reveal>
        Every company we acquire gets a real management structure.
      </p>
      <div className="jc-operating__care" data-front-reveal>
        <span className="jc-kicker">Healthcare and home care</span>
        <h3>Care is a people business.</h3>
        <p>
          When we acquire a care business, we build the team around it: direct support professionals for daily living,
          meals, and personal care, led by an accountable care team.
        </p>
        <span className="jc-operating__note">
          Care businesses are licensed and regulated. Ownership changes require approval.
        </span>
      </div>
      <p className="jc-operating__financial" data-front-reveal>
        <span className="jc-kicker">Financial services</span>
        Sales-driven businesses are built on clear standards and accountable leadership.
      </p>
    </section>
  );
}
