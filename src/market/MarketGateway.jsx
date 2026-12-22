import { Link } from 'react-router-dom';
import { ESCROW_COPY_LIVE } from '../config/escrow';
import '../../market/market.css';

const doors = [
  {
    id: 'timepieces',
    number: '01',
    title: 'Timepieces & Fine Jewelry',
    description: 'Private watches and jewelry, sourced with clear details and direct access.',
    path: '/market/timepieces',
    image: '/media/dgroup-source/lucid-origin_S06_Dark_Statement_Wall_16_9_monochrome_stone_architecture_brutalist_slate-blue_-0.jpg',
  },
  {
    id: 'automobiles',
    number: '02',
    title: 'Automobiles',
    description: 'Select vehicles, with records and direct contact.',
    path: '/market/automobiles',
    image: '/media/dgroup-source/lucid-origin_S17_Coupe_3_2_monochrome_stone_architecture_brutalist_slate-blue_shadows_soft_ov-0.jpg',
  },
  {
    id: 'placements',
    number: '03',
    title: 'Private Placements',
    description: 'A direct route for consignments and considered private requests.',
    path: '/market/consign',
    image: '/media/dgroup-source/lucid-origin_S05_The_Doorway_monochrome_stone_architecture_brutalist_slate-blue_shadows_brigh-0.jpg',
  },
];

export default function MarketGateway() {
  return (
    <main className="marketplace-hub">
      <section className="marketplace-hub-intro">
        <span className="marketplace-hub-kicker">The Vault / Private Marketplace</span>
        <h1>Considered pieces.<br />Direct access.</h1>
        <p>Explore the Dwarica Group's private marketplace. Choose a corridor to see the collection or make a direct request.</p>
      </section>

      <section className="marketplace-hub-grid" aria-label="Marketplace categories">
        {doors.map((door) => (
          <Link className="marketplace-hub-card" key={door.id} to={door.path}>
            <img src={door.image} alt="" loading="lazy" />
            <span className="marketplace-hub-card-shade" aria-hidden="true" />
            <span className="marketplace-hub-number">{door.number} / THE VAULT</span>
            <span className="marketplace-hub-card-copy">
              <strong>{door.title}</strong>
              <span>{door.description}</span>
              <span className="marketplace-hub-enter">Enter corridor <span aria-hidden="true">↗</span></span>
            </span>
          </Link>
        ))}
      </section>

      {ESCROW_COPY_LIVE ? (
        <section className="marketplace-hub-escrow" id="escrow" aria-labelledby="marketplace-escrow-title">
          <div>
            <span className="marketplace-hub-kicker">A clear process</span>
            <h2 id="marketplace-escrow-title">How a purchase works.</h2>
          </div>
          <ol>{[
            'Choose a piece or ask us to source it.',
            'Payment is held by a licensed escrow provider.',
            'We deliver the piece for your inspection.',
            'Funds are released when you approve.',
          ].map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol>
          <p>If we cannot source a piece, escrow returns your funds in full.</p>
        </section>
      ) : null}
    </main>
  );
}