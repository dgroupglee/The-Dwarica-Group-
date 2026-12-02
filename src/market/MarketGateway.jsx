import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ESCROW_COPY_LIVE } from '../config/escrow';

const doors = [
  {
    id: 'timepieces',
    label: 'Door 1',
    title: 'TIMEPIECES & FINE JEWELRY',
    subtitle: 'Authenticated inventory, private placement, and direct allocation routing.',
    path: '/market/timepieces',
  },
  {
    id: 'automobiles',
    label: 'Door 2',
    title: 'AUTOMOBILES',
    subtitle: 'Ultra-luxury motorcars, garage provenance, and white-glove deployment.',
    path: '/market/automobiles',
  },
  {
    id: 'consign',
    label: 'Door 3',
    title: 'CONSIGNMENT & PLACEMENTS',
    subtitle: 'Private intake for horology, fine art, motors, and high-conviction client assets.',
    path: '/market/consign',
  },
];

export default function MarketGateway() {
  const ref = useRef(null);

  return (
    <section ref={ref} className="min-h-screen bg-[var(--canvas)] px-4 pb-20 pt-12 text-white md:px-6">
      <div className="mx-auto mb-8 max-w-[1520px]">
        <div className="mb-4 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[var(--silver)] before:h-px before:w-6 before:bg-[var(--silver)]">
          Three Doors
        </div>
        {ESCROW_COPY_LIVE ? (
          <div id="escrow" className="escrow-market-line mx-auto mb-8 max-w-[1520px]">
            <strong>How a purchase works.</strong>
            <ol>{[
              'You choose a piece or ask us to source it.',
              'Payment is held by a licensed escrow provider.',
              'We deliver the piece to you.',
              'You inspect it.',
              'Funds are released when you approve.',
            ].map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol>
            <p>If we can't source a piece, escrow returns your funds in full.</p>
          </div>
        ) : null}
        <h1 className="max-w-[1000px] font-serif text-4xl uppercase leading-none tracking-[-0.06em] text-white md:text-7xl">
          Private access to the firm’s curated asset corridors.
        </h1>
      </div>

      <div className="mx-auto grid max-w-[1520px] grid-cols-1 gap-4 md:grid-cols-3">
        {doors.map((door) => (
          <Link
            key={door.id}
            to={door.path}
            className="market-door group relative min-h-[560px] overflow-hidden border border-[var(--silver)]/70 bg-[var(--card)] transition duration-300 hover:border-[var(--silver)] hover:shadow-[0_0_30px_rgba(199,212,224,0.18)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#183B63] via-[var(--card)] to-[var(--canvas)] transition duration-500 group-hover:from-[#214D7D]" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-8">
              <span className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[var(--silver)]">{door.label}</span>
              <h2 className="mb-3 max-w-[18ch] font-serif text-3xl uppercase leading-none tracking-[-0.05em] text-white md:text-5xl">
                {door.title}
              </h2>
              <p className="max-w-[35ch] text-sm leading-7 text-white/80">{door.subtitle}</p>
              <span className="mt-6 text-[10px] uppercase tracking-[0.18em] text-[var(--silver)]">Enter realm →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
