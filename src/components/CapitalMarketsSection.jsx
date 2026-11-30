import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const instruments = [
  ['Equities', '— Content for this section is pending co-authorship with the Principal. —'],
  ['Options & Derivatives', '— Content for this section is pending co-authorship with the Principal. —'],
  ['Futures', '— Content for this section is pending co-authorship with the Principal. —'],
  ['Crypto', '— Content for this section is pending co-authorship with the Principal. —'],
  ['Prediction Markets', '— Content for this section is pending co-authorship with the Principal. —'],
  ['Thematic Macro', '— Content for this section is pending co-authorship with the Principal. —'],
];

const signalLanes = [
  ['01', 'Observe', 'Rates, liquidity, and market structure'],
  ['02', 'Price', 'Basis, volatility, and downside'],
  ['03', 'Deploy', 'Timing, sizing, and optionality'],
];

export default function CapitalMarketsSection() {
  const consoleRef = useRef(null);
  const [activeSignal, setActiveSignal] = useState(1);
  const [activeInstrument, setActiveInstrument] = useState(0);
  const signalCopy = [
    ['Decision standard.', '— Content for this section is pending co-authorship with the Principal. —'],
    ['Decision standard.', '— Content for this section is pending co-authorship with the Principal. —'],
    ['Decision standard.', '— Content for this section is pending co-authorship with the Principal. —'],
  ];

  const trackConsole = (event) => {
    if (window.matchMedia('(pointer: coarse)').matches || !consoleRef.current) return;
    const bounds = consoleRef.current.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    consoleRef.current.style.setProperty('--console-rotate-x', `${y * -3}deg`);
    consoleRef.current.style.setProperty('--console-rotate-y', `${x * 3}deg`);
  };

  const resetConsole = () => {
    consoleRef.current?.style.setProperty('--console-rotate-x', '0deg');
    consoleRef.current?.style.setProperty('--console-rotate-y', '0deg');
  };

  return (
    <section id="capital-markets" className="capital-markets-section">
      <motion.aside ref={consoleRef} className="market-signal-console" aria-label="Market intelligence operating console" onPointerMove={trackConsole} onPointerLeave={resetConsole}>
        <div className="market-console-header">
          <span className="section-kicker">Operating signal console</span>
          <span className="market-console-status">Desk view</span>
        </div>
        <div className="market-console-readout">
          <span>Decision standard</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={activeSignal} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .22 }}>
              <strong>{signalCopy[activeSignal][0]}</strong>
              <p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased">{signalCopy[activeSignal][1]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="market-signal-lanes" aria-label="Capital decision sequence">
          {signalLanes.map(([number, label, detail], index) => (
            <button type="button" className={`market-signal-lane ${index === activeSignal ? 'is-current' : ''}`} key={number} onClick={() => setActiveSignal(index)} onMouseEnter={() => setActiveSignal(index)}>
              <span>{number}</span>
              <div><strong>{label}</strong><small>{detail}</small></div>
              {index < signalLanes.length - 1 ? <b aria-hidden="true">→</b> : null}
            </button>
          ))}
        </div>
        <div className="market-console-footer"><span>System posture</span><strong>Selective deployment</strong></div>
      </motion.aside>

      <div className="capital-instruments">
        <span className="section-kicker">Capital markets / shared leadership</span>
        <h2 className="section-title">Market intelligence is treated as a core operating input.</h2>
        <p className="capital-markets-intro text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased" style={{ fontStyle: 'italic' }}>— Content for this section is pending co-authorship with the Principal. —</p>

        <div className="capital-instrument-list">
          {instruments.map(([instrument, description], index) => (
            <article key={instrument} className={`instrument-line ${index === activeInstrument ? 'instrument-line--active' : ''}`}>
              <button type="button" aria-expanded={index === activeInstrument} onClick={() => setActiveInstrument(index)}>
                <span>{instrument}</span>
                <b aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24"><path d={index === activeInstrument ? 'M5 12h14' : 'M12 5v14M5 12h14'} /></svg></b>
              </button>
              <AnimatePresence initial={false}>
                {index === activeInstrument ? (
                  <motion.p className="text-sm font-light text-zinc-300 leading-relaxed tracking-wide antialiased" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .24 }}>
                    {description}
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
