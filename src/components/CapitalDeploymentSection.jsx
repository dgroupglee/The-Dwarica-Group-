const remainingUses = [
  'Diligence and legal',
  'General manager hire',
  'Working capital reserves',
  'Next deal or real estate equity',
];

export default function CapitalDeploymentSection() {
  return (
    <section className="front-section front-deployment" id="capital-deployment" data-section-label="10 / CAPITAL DEPLOYMENT" aria-labelledby="front-deployment-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">10 / How capital is deployed</span>
        <h2 id="front-deployment-title">A capital <em>illustration</em>.</h2>
      </div>
      <div className="front-deployment__diagram" data-front-reveal>
        <div className="front-deployment__capital">
          <span>Illustrative committed capital</span>
          <strong>$500K</strong>
        </div>
        <div className="front-deployment__bar" role="img" aria-label="About 50 thousand dollars for a down payment and 450 thousand dollars remaining across other categories">
          <span className="front-deployment__bar-down" />
          <span className="front-deployment__bar-remaining" />
        </div>
        <div className="front-deployment__uses">
          <div className="front-deployment__down-payment">
            <span>About $50K</span>
            <h3>Down payment on a larger acquisition</h3>
          </div>
          <div className="front-deployment__remaining">
            <span>$450K remaining</span>
            <h3>Across these categories, with no splits assigned:</h3>
            <ul>
              {remainingUses.map((use) => <li key={use}>{use}</li>)}
            </ul>
          </div>
        </div>
        <aside className="front-deployment__seller-note">
          <span>Remaining purchase price</span>
          <p>Seller-financed, paid from the business&apos;s cash flow.</p>
        </aside>
      </div>
      <p className="front-deployment__risk">Seller notes still have to be paid. Leverage increases risk if the business underperforms.</p>
      <p className="front-pending">Illustrative example. Not a projection, not an offer, not a promise of returns. Pending counsel review.</p>
    </section>
  );
}
