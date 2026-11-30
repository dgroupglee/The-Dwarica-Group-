const propertyTypes = ['Commercial', 'Industrial', 'Residential'];

export default function RealAssetsSection() {
  return (
    <section className="front-section front-real-assets" data-section-label="06 / REAL ASSETS" aria-labelledby="front-real-assets-title">
      <div className="front-section__heading" data-front-reveal>
        <span className="front-kicker">06 / Real assets</span>
        <h2 id="front-real-assets-title">Property, considered with <em>care</em>.</h2>
      </div>
      <ul className="front-real-assets__types" data-front-reveal>
        {propertyTypes.map((type) => <li key={type}>{type}</li>)}
      </ul>
      <div className="front-real-assets__notes" data-front-reveal>
        <p><span>Origination:</span> Finding off-market opportunities.</p>
        <p><span>Capital partners:</span> Placing and holding deals with partners.</p>
      </div>
      <p className="front-pending">Real estate wording pending New York real estate counsel review.</p>
    </section>
  );
}
