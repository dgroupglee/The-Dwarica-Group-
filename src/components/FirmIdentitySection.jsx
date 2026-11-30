export default function FirmIdentitySection() {
  return (
    <section className="front-section front-who" id="who-we-are" data-section-label="01 / WHO WE ARE" aria-labelledby="front-who-title">
      <span className="front-home-anchor" id="manifesto" aria-hidden="true" />
      <div className="front-who__visual" data-front-reveal>
        <span className="front-kicker">The founders / New York</span>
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
        <span className="front-who__portrait-note">Portraits pending</span>
      </div>
      <div className="front-who__story">
        <div className="front-section__heading" data-front-reveal>
          <span className="front-kicker">01 / Who we are</span>
          <h2 id="front-who-title">Work, loyalty, and a <em>long view</em>.</h2>
        </div>
        <div className="front-who__statements">
          <p data-front-reveal style={{ '--front-reveal-delay': '60ms' }}>We're twin brothers from New York.</p>
          <p data-front-reveal style={{ '--front-reveal-delay': '120ms' }}>We saw good businesses with no path to scale.</p>
          <p data-front-reveal style={{ '--front-reveal-delay': '180ms' }}>Where others see dirt, we see a <em>diamond</em>.</p>
        </div>
        <span className="front-pending">Founder draft — pending William’s edits</span>
        <details>
          <summary>Read the founder draft</summary>
          <div className="front-who__copy">
            <p>We're twin brothers from New York.</p>
            <p>We were raised in a family that showed us what work and loyalty look like. When we came into the financial world, we saw two things: problems and opportunities. Good businesses undervalued. Owners with no path to scale them.</p>
            <p>Where most people see dirt, we see something shining. We find the diamond, and we do the work to bring it out.</p>
            <p>Our goal is simple. Grow the capital we manage. Grow the portfolio. Build a name that lasts, and leave a legacy under our last name.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
