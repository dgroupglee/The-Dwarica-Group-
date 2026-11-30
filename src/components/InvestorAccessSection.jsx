import { frontRevealDelay } from '../motion/frontMotion';

const accessSteps = [
  'Request access',
  'Accredited verification',
  'NDA',
  'Data room and full deck',
];

export default function InvestorAccessSection() {
  return (
    <section className="front-section front-investor-access" id="investor-access" data-section-label="11 / FOR INVESTORS" aria-labelledby="front-investor-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">11 / For investors</span>
        <h2 id="front-investor-title">Capital lets us run more acquisitions at once.</h2>
      </div>
      <ol className="front-investor-access__steps">
        {accessSteps.map((step, index) => (
          <li key={step} data-front-reveal style={{ '--front-reveal-delay': frontRevealDelay(index) }}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{step}</strong>
          </li>
        ))}
      </ol>
      <div className="front-investor-access__terms" data-front-reveal>
        <span className="front-kicker">Counsel to finalize</span>
        <p>Securities are offered only to verified accredited investors under Rule 506(c) of Regulation D. Nothing on this site is an offer or solicitation.</p>
        <p>Fees, minimums, and lockups are placeholders for counsel review. No fund size or terms are presented.</p>
      </div>
      <a className="front-button front-button--primary" href="#capital-desk" data-front-reveal>Request investor access</a>
    </section>
  );
}
