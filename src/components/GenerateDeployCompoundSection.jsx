import { useEffect, useRef } from 'react';

const stages = [
  { title: 'Generate', detail: 'Source deals and raise capital.', position: 'top' },
  { title: 'Deploy', detail: 'Put capital into businesses and real assets.', position: 'lower-left' },
  { title: 'Compound', detail: 'Reinvest and grow the platform.', position: 'lower-right' },
];

export default function GenerateDeployCompoundSection() {
  const diagramRef = useRef(null);

  useEffect(() => {
    const diagram = diagramRef.current;
    if (!diagram || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        diagram.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(diagram);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="front-section front-cycle" id="compounding-engine" data-section-label="04 / THE CYCLE" aria-labelledby="front-cycle-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">04 / How the firm works</span>
        <h2 id="front-cycle-title">Generate. Deploy. <em>Compound</em>.</h2>
      </div>
      <div className="front-cycle__diagram" ref={diagramRef} data-front-reveal>
        <svg className="front-cycle__ring" viewBox="0 0 640 640" aria-hidden="true">
          <circle cx="320" cy="320" r="248" />
          <circle cx="320" cy="320" r="232" />
        </svg>
        <div className="front-cycle__orbit" aria-hidden="true">
          <span />
        </div>
        {stages.map((stage, index) => (
          <article className={`front-cycle__stage front-cycle__stage--${stage.position}`} key={stage.title} data-front-reveal style={{ '--front-reveal-delay': `${index * 60}ms` }}>
            <span className="front-cycle__index">0{index + 1}</span>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
          </article>
        ))}
        <span className="front-cycle__center" aria-hidden="true"><span>DG</span></span>
      </div>
    </section>
  );
}
