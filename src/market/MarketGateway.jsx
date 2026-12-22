import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ESCROW_COPY_LIVE } from '../config/escrow';
import '../../market/market.css';
import MarketplaceBackdrop from './MarketplaceBackdrop';

function trackCardPointer(event) {
  if (event.pointerType !== 'mouse') return;
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 100;
  const y = ((event.clientY - bounds.top) / bounds.height) * 100;
  event.currentTarget.style.setProperty('--mx', `${x}%`);
  event.currentTarget.style.setProperty('--my', `${y}%`);
}

function resetCardPointer(event) {
  event.currentTarget.style.setProperty('--mx', '50%');
  event.currentTarget.style.setProperty('--my', '50%');
}

const doors = [
  {
    id: 'timepieces',
    number: '01',
    title: 'Timepieces & Fine Jewelry',
    description: 'Private watches and jewelry, sourced with clear details and direct access.',
    path: '/market/timepieces',
    image: '/media/marketplace/timepieces-door.jpg',
  },
  {
    id: 'automobiles',
    number: '02',
    title: 'Automobiles',
    description: 'Select vehicles, with records and direct contact.',
    path: '/market/automobiles',
    image: '/media/marketplace/automobiles-door.jpg',
  },
  {
    id: 'placements',
    number: '03',
    title: 'Private Placements',
    description: 'A direct route for consignments and considered private requests.',
    path: '/market/consign',
    image: '/media/marketplace/placements-door.jpg',
  },
];

export default function MarketGateway() {
  const gridRef = useRef(null);
  const [scrollDoorId, setScrollDoorId] = useState(doors[0].id);
  const [hoveredDoorId, setHoveredDoorId] = useState(null);

  useEffect(() => {
    let frameId = 0;
    const updateScrollDoor = () => {
      const grid = gridRef.current;
      if (!grid) return;
      const bounds = grid.getBoundingClientRect();
      const progress = Math.max(0, Math.min(0.999, (window.innerHeight * 0.56 - bounds.top) / Math.max(1, bounds.height)));
      setScrollDoorId(doors[Math.floor(progress * doors.length)].id);
    };
    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        updateScrollDoor();
      });
    };

    updateScrollDoor();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const focusedDoor = doors.find((door) => door.id === hoveredDoorId)
    ?? doors.find((door) => door.id === scrollDoorId)
    ?? doors[0];

  return (
    <main className="marketplace-hub">
      <MarketplaceBackdrop featuredImage={focusedDoor.image} />
      <section className="marketplace-hub-intro">
        <span className="marketplace-hub-kicker">The Vault / Private Marketplace</span>
        <h1>Considered pieces.<br />Direct access.</h1>
        <p>Explore the Dwarica Group's private marketplace. Choose a corridor to see the collection or make a direct request.</p>
      </section>

      <section ref={gridRef} className="marketplace-hub-grid" aria-label="Marketplace categories">
        {doors.map((door) => (
          <Link
            className={`marketplace-hub-card${door.id === 'placements' ? ' card-placements' : ''}`}
            key={door.id}
            to={door.path}
            onPointerMove={trackCardPointer}
            onPointerLeave={(event) => {
              resetCardPointer(event);
              if (event.pointerType === 'mouse') setHoveredDoorId(null);
            }}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHoveredDoorId(door.id); }}
            onFocus={() => setHoveredDoorId(door.id)}
            onBlur={() => setHoveredDoorId(null)}
          >
            <div className="card-visual" aria-hidden="true">
              <img className="bg-layer" src={door.image} alt="" loading="lazy" decoding="async" />
              {door.id === 'placements' ? (
                <div className="door-stage">
                  <div className="door-aperture">
                    <div className="door-glow" />
                    <div className="door-panel door-left" />
                    <div className="door-panel door-right" />
                  </div>
                </div>
              ) : null}
            </div>
            <span className="marketplace-hub-card-shade" aria-hidden="true" />
            <span className="marketplace-hub-number">{door.number} / THE VAULT</span>
            <span className="marketplace-hub-card-copy">
              <strong>{door.title}</strong>
              <span>{door.description}</span>
              <span className="marketplace-hub-enter"><span>Enter corridor</span><span className="arrow" aria-hidden="true">↗</span></span>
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
