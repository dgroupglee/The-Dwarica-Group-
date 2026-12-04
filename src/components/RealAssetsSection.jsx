import { frontRevealDelay } from '../motion/frontMotion';
import { propertyTypes } from '../data/realAssetTargets';

export default function RealAssetsSection() {
  return (
    <section
      className="jc-assets"
      id="real-estate"
      data-section-label="06 / REAL ESTATE"
      aria-labelledby="jc-real-estate-title"
    >
      <header className="jc-assets__heading">
        <span className="jc-kicker" data-front-reveal>06 / Real estate</span>
        <h2 className="jc-section-title" id="jc-real-estate-title" data-front-reveal>
          Buildings. Land. <em>Homes.</em>
        </h2>
        <p data-front-reveal>What we look for.</p>
      </header>
      <div className="jc-assets__rows">
        {propertyTypes.map((property, index) => (
          <article className="jc-assets__row" key={property.name} data-front-reveal>
            <span className="jc-assets__number">0{index + 1}</span>
            <h3>{property.name}</h3>
            <ul>
              {property.includes.map((item, itemIndex) => (
                <li key={item} style={{ '--front-reveal-delay': frontRevealDelay(itemIndex) }}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="jc-assets__counsel">New York real estate counsel to review before publication.</p>
    </section>
  );
}
