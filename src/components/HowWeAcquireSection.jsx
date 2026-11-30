import { useEffect, useRef } from 'react';
import { frontRevealDelay } from '../motion/frontMotion';

const steps = [
  { title: 'Source and screen', detail: 'We look where others don’t, and advance what holds up.' },
  { title: 'Structure and diligence', detail: 'Every number checked. Every deal built to protect the downside.' },
  { title: 'Operate and scale', detail: 'We install proven operators, build the systems, and scale.' },
];

const facets = [
  ['-150px', '-56px'],
  ['-88px', '-104px'],
  ['-168px', '22px'],
  ['-78px', '88px'],
  ['84px', '-96px'],
  ['162px', '-28px'],
  ['92px', '92px'],
  ['172px', '70px'],
];

function AcquisitionCrystal({ stage }) {
  return (
    <svg viewBox="0 0 160 180" fill="none" aria-hidden="true">
      <path
        d={stage === 0 ? 'M34 22 127 15 146 78 110 155 23 146 12 70Z' : 'M80 10 143 58 151 105 80 170 9 105 17 58 80 10Z'}
        fill={`url(#acquire-fill-${stage})`}
        stroke="currentColor"
        strokeWidth="1.25"
      />
      {stage > 0 ? <path d="m17 58 63 17 63-17M9 105l71-30 71 30M80 10v65m0 95V75M9 105h142M17 58l63 47 63-47M9 105l71 65 71-65" stroke="currentColor" strokeOpacity=".7" /> : null}
      {stage === 2 ? <path d="m17 58 63 112m63-112L80 170M9 105 80 10l71 95" stroke="currentColor" strokeOpacity=".42" /> : null}
      <defs>
        <linearGradient id={`acquire-fill-${stage}`} x1="20" x2="140" y1="20" y2="160" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a9c9ea" stopOpacity=".34" />
          <stop offset="1" stopColor="#5588c2" stopOpacity=".08" />
        </linearGradient>
      </defs>
    </svg>
  );
}
export default function HowWeAcquireSection() {
  const rollupRef = useRef(null);

  useEffect(() => {
    const element = rollupRef.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="front-section front-acquire" id="how-we-acquire" data-section-label="03 / ACQUISITIONS" aria-labelledby="front-acquire-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">03 / Our approach</span>
        <h2 id="front-acquire-title">How we <em>acquire</em>.</h2>
      </div>
      <ol className="front-acquire__steps">
        {steps.map((step, index) => (
          <li key={step.title} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
            <div className={`front-acquire__crystal front-acquire__crystal--${index + 1}`}>
              <AcquisitionCrystal stage={index} />
            </div>
            <span className="front-acquire__number">0{index + 1}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="front-acquire__line" data-front-reveal>We buy with structure, not with size.</p>
      <div className="front-rollup" ref={rollupRef} data-front-reveal aria-label="Separate sector opportunities converging into one crystal">
        <div className="front-rollup__heading">
          <span className="front-kicker">From many origins</span>
          <span>One platform</span>
        </div>
        <div className="front-rollup__field" aria-hidden="true">
          {facets.map(([x, y], index) => (
            <span
              className="front-rollup__facet"
              key={`${x}-${y}`}
              style={{ '--from-x': x, '--from-y': y, '--facet-delay': `${index * 60}ms` }}
            />
          ))}
          <svg className="front-rollup__crystal" viewBox="0 0 120 140" fill="none">
            <path d="M60 5 105 42 113 78 60 132 7 78 15 42 60 5Z" fill="url(#rollup-fill)" stroke="currentColor" />
            <path d="m15 42 45 12 45-12M7 78l53-24 53 24M60 5v49m0 78V54M7 78h106M15 42l45 36 45-36M7 78l53 54 53-54" stroke="currentColor" strokeOpacity=".65" />
            <defs>
              <linearGradient id="rollup-fill" x1="15" x2="105" y1="10" y2="122" gradientUnits="userSpaceOnUse">
                <stop stopColor="#eef3f9" stopOpacity=".35" />
                <stop offset=".5" stopColor="#5588c2" stopOpacity=".45" />
                <stop offset="1" stopColor="#a9c9ea" stopOpacity=".12" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <p>Separate opportunities connect to one platform.</p>
      </div>
    </section>
  );
}
