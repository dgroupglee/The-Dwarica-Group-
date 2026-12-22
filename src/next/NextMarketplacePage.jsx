import { Link } from 'react-router-dom';
import '../../market/market.css';

const marketDoors = [
  { number: '01', title: 'Timepieces & Fine Jewelry', path: '/market/timepieces' },
  { number: '02', title: 'Automobiles', path: '/market/automobiles' },
  { number: '03', title: 'Private placements', path: '/market/consign' },
];

export default function NextMarketplacePage() {
  return (
    <div className="next-marketplace-site">
      <header className="next-marketplace-bar">
        <nav className="next-marketplace-nav" aria-label="Main navigation">
          <a href="#next-vision">Vision</a>
          <a href="#next-marketplace">Strategies</a>
          <a href="#next-contact">Operating</a>
        </nav>
        <Link to="/" className="next-marketplace-wordmark" aria-label="DGroup home">DGROUP</Link>
        <div className="next-marketplace-actions">
          <a className="next-marketplace-nav-cta" href="#next-marketplace">Marketplace</a>
          <a className="next-marketplace-nav-contact" href="#next-contact">Contact</a>
        </div>
      </header>
      <main>
        <section className="next-marketplace-hero" id="next-vision" aria-labelledby="next-marketplace-title">
          <img className="next-marketplace-hero-image" src="/media/dgroup-source/lucid-origin_S18_Single_Pillar_16_9_monochrome_stone_architecture_brutalist_slate-blue_shadow-0.jpg" alt="" fetchPriority="high" />
          <div className="next-marketplace-hero-shade" aria-hidden="true" />
          <span className="next-marketplace-index">00 / The Opening</span>
          <div className="next-marketplace-hero-copy">
            <span className="next-marketplace-kicker">The Dwarica Group</span>
            <h1 id="next-marketplace-title">Own it.<br />Grow it.<br />Pass it on.</h1>
            <Link className="next-marketplace-enter" to="/market">Scroll into the marketplace</Link>
          </div>
          <a className="next-marketplace-conversation" href="#next-contact">Start a conversation</a>
        </section>
        <section className="next-marketplace-doors" id="next-marketplace" aria-labelledby="next-doors-title">
          <div className="next-marketplace-section-head"><span>14 / The Vault</span><p>Private access. Carefully sourced.</p></div>
          <h2 id="next-doors-title">Objects with a story.<br />Access with discretion.</h2>
          <div className="next-marketplace-door-list">
            {marketDoors.map((door) => (
              <Link className="next-marketplace-door" key={door.number} to={door.path}>
                <span>{door.number}</span><strong>{door.title}</strong><span className="next-marketplace-arrow" aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
          <Link className="next-marketplace-all" to="/market">Explore the full marketplace <span aria-hidden="true">↗</span></Link>
        </section>
        <section className="next-marketplace-contact" id="next-contact">
          <span>THE DWARICA GROUP</span><h2>A direct conversation<br />starts here.</h2>
          <a href="mailto:info@dwaricagroup.com">Start a conversation</a>
        </section>
      </main>
    </div>
  );
}