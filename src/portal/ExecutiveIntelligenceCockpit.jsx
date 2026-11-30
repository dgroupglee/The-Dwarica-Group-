const fallback = [
  { stream: 'Macro rates', value: 'SOFR / Unavailable', detail: 'Live market-data feed not connected' },
  { stream: 'Hard assets', value: 'Spot / Unavailable', detail: 'Live market-data feed not connected' },
  { stream: 'SEC disclosures', value: 'EDGAR / Unavailable', detail: 'Live market-data feed not connected' },
  { stream: 'FX volatility', value: 'DXY / Unavailable', detail: 'Live market-data feed not connected' },
  { stream: 'Economic calendar', value: 'Calendar / Unavailable', detail: 'Live market-data feed not connected' },
];

export default function ExecutiveIntelligenceCockpit() {
  const streams = fallback;

  return (
    <section className="executive-cockpit" aria-label="Executive intelligence cockpit">
      <div className="executive-cockpit-heading">
        <div>
          <span className="portal-zone-label">Executive intelligence / five streams</span>
          <h2>Signals the desk is watching.</h2>
        </div>
        <span className="cockpit-status"><i />Live feed unavailable</span>
      </div>
      <div className="executive-cockpit-grid">
        {streams.map((item) => <article key={item.stream}><span>{item.stream}</span><strong>{item.value}</strong><small>{item.detail}</small></article>)}
      </div>
      <p className="executive-cockpit-disclaimer">Public reference data only. Not investment advice, an offer, or a substitute for diligence.</p>
    </section>
  );
}
