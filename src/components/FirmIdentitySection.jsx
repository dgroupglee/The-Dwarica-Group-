import { useRef } from 'react';

export default function FirmIdentitySection() {
  const root = useRef(null);

  return (
    <section ref={root} id="identity" className="identity-section">
      <div data-scroll-reveal className="identity-copy">
        <span className="section-kicker">Firm identity / one firm, seven verticals</span>
        <h2 className="section-title">Cross-vertical capital efficiency.</h2>

        <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">
          The Dwarica Group operates as a multi-strategy private investment holding firm and family office. Transactional desks create velocity, private markets create durable ownership, liquid intelligence creates optionality, and intellectual property creates long-duration cash flow.
        </p>

        <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">
          Each vertical exists to serve a distinct role in the same capital system: originate opportunity, deploy capital with discipline, and compound value through operating control and patient holding. The firm is designed to function as one platform, not seven isolated businesses.
        </p>

        <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">
          Rather than relying on a single asset class, the firm balances immediate liquidity, durable real assets, operating businesses, alternative income streams, and strategic market intelligence. That structure helps reduce dependence on any one cycle, sector, or market condition.
        </p>

        <div className="identity-theses">
          <div>
            <span>Generate</span>
            <strong>Origination liquidity</strong>
            <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">High-conviction transaction flow creates working capital and live market intelligence.</p>
          </div>

          <div>
            <span>Deploy</span>
            <strong>Asset-rate deployment</strong>
            <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">Capital moves into real assets, operating companies, and liquid opportunities selected for durability.</p>
          </div>

          <div>
            <span>Compound</span>
            <strong>Institutional permanence</strong>
            <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">Recycled yield and operating discipline expand the platform across cycles.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
