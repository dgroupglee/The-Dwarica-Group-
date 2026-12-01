import { frontRevealDelay } from '../motion/frontMotion';

const steps = [
  { title: 'Source and screen', detail: "We look where others don't, and we only advance what holds up." },
  { title: 'Structure and diligence', detail: 'Every number checked. Every deal built to protect the downside.' },
  { title: 'Operate and scale', detail: 'We install proven operators, build the systems, and scale.' },
];

export default function HowWeAcquireSection() {
  return (
    <section
      className="jc-acquisition"
      id="how-we-acquire"
      data-section-label="05 / HOW WE ACQUIRE"
      aria-labelledby="jc-acquisition-title"
    >
      <header className="jc-acquisition__heading">
        <span className="jc-kicker" data-front-reveal>05 / How we acquire</span>
        <h2 className="jc-section-title" id="jc-acquisition-title" data-front-reveal>
          A considered <em>sequence.</em>
        </h2>
      </header>
      <ol className="jc-acquisition__rail" data-front-reveal>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="jc-acquisition__number">0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="jc-acquisition__closing" data-front-reveal>
        We buy with structure, not with size.
      </p>
    </section>
  );
}
