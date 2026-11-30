const founders = ['William Dwarica', 'Dion Dwarica'];

export default function PrincipalsSection() {
  return (
    <section className="front-section front-founders" data-section-label="08 / PRINCIPALS" aria-labelledby="front-founders-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">08 / The principals</span>
        <h2 id="front-founders-title">Two perspectives. <em>One firm</em>.</h2>
      </div>
      <div className="front-founders__list">
        {founders.map((name, index) => (
          <article className={`front-founder front-founder--${index + 1}`} key={name} data-front-reveal style={{ '--front-reveal-delay': `${index * 100}ms` }}>
            <div className="front-founder__portrait" aria-hidden="true">
              <span>{index === 0 ? 'W' : 'D'}</span>
              <i />
            </div>
            <h3>{name}</h3>
            <p>Co-founder</p>
          </article>
        ))}
      </div>
    </section>
  );
}
