const fallback = [
  { symbol: 'SPY', price: '—', change: 'Unavailable' },
  { symbol: 'GLD', price: '—', change: 'Unavailable' },
  { symbol: 'BTC', price: '—', change: 'Unavailable' },
];

export default function MarketTicker() {
  const quotes = fallback;

  return <div className="market-ticker" aria-label="Market data ticker"><div className="market-ticker-track">{[...quotes, ...quotes].map((quote, index) => <span key={`${quote.symbol}-${index}`}><b>{quote.symbol}</b> {quote.price} <i>{quote.change === 'Unavailable' ? quote.change : `${quote.change.startsWith('-') ? '▼' : '▲'}${quote.change.replace('+', '')}`}</i></span>)}</div></div>;
}
