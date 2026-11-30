import { frontRevealDelay } from '../motion/frontMotion';

export default function FirmIdentitySection() {
  return (
    <section className="front-section front-who" id="who-we-are" data-section-label="01 / WHO WE ARE" aria-labelledby="front-who-title">
      <span className="front-home-anchor" id="manifesto" aria-hidden="true" />
      <div className="front-who__visual" data-front-reveal>
        <span className="front-kicker">Twin brothers / New York</span>
        <svg viewBox="0 0 420 500" fill="none" aria-hidden="true">
          <path d="m210 18 153 126 43 139-196 199L14 283l43-139L210 18Z" fill="url(#who-crystal)" fillOpacity=".48" stroke="currentColor" />
          <path d="m57 144 153 35 153-35M14 283l196-104 196 104M210 18v161m0 303V179M14 283h392M57 144l153 139 153-139M14 283l196 199 196-199" stroke="currentColor" strokeOpacity=".72" />
          <defs>
            <linearGradient id="who-crystal" x1="57" x2="363" y1="40" y2="420" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5588c2" stopOpacity=".1" />
              <stop offset=".5" stopColor="#a9c9ea" stopOpacity=".48" />
              <stop offset="1" stopColor="#0b1220" stopOpacity=".1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="front-who__photo-slot" data-photo-slot="founder-portraits" hidden />
      </div>
      <div className="front-who__story">
        <div className="front-section__heading" data-front-reveal>
          <span className="front-kicker">01 / Who we are</span>
          <h2 id="front-who-title">Where others see an exit, we see a <em>beginning</em>.</h2>
        </div>
        <div className="front-who__statements">
          <p data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(1) }}>We're twin brothers from New York.</p>
          <p data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(2) }}>Owners look at their business and see the finish line. We see how far it can still go.</p>
          <p data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(3) }}>Where others see dirt, we see a <em>diamond</em>. We buy it, we scale it, and we build a name that lasts.</p>
        </div>
        <span className="front-who__legacy">GROW THE PORTFOLIO. GROW THE CAPITAL WE MANAGE. LEAVE A LEGACY.</span>
        <span className="front-pending">Draft — William can edit</span>
      </div>
    </section>
  );
}
