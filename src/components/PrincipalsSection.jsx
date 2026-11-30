import { frontRevealDelay } from '../motion/frontMotion';

const founders = ['William Dwarica', 'Dion Dwarica'];

export default function PrincipalsSection() {
  return (
    <section className="front-section front-founders" data-section-label="07 / PRINCIPALS" aria-labelledby="front-founders-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">07 / The principals</span>
        <h2 id="front-founders-title">Two perspectives. <em>One firm</em>.</h2>
      </div>
      <p className="front-founders__note" data-front-reveal>Twin brothers from New York building the firm.</p>
      <div className="front-founders__crystal" aria-hidden="true">
        <svg viewBox="0 0 420 500" fill="none">
          <path d="m210 18 153 126 43 139-196 199L14 283l43-139L210 18Z" fill="url(#founders-crystal)" fillOpacity=".42" stroke="currentColor" />
          <path d="m57 144 153 35 153-35M14 283l196-104 196 104M210 18v161m0 303V179M14 283h392M57 144l153 139 153-139M14 283l196 199 196-199" stroke="currentColor" strokeOpacity=".68" />
          <defs>
            <linearGradient id="founders-crystal" x1="57" x2="363" y1="40" y2="420" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5588c2" stopOpacity=".08" />
              <stop offset=".5" stopColor="#a9c9ea" stopOpacity=".4" />
              <stop offset="1" stopColor="#0b1220" stopOpacity=".08" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="front-founders__list">
        {founders.map((name, index) => (
          <article className={`front-founder front-founder--${index + 1}`} key={name} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
            <div className="front-founder__photo-slot" data-photo-slot={name.toLowerCase().replaceAll(' ', '-')} hidden />
            <span className="front-founder__role">Co-founder</span>
            <h3>{name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
