import { useRef } from 'react';
import { motion } from 'framer-motion';

export default function HorizontalTrack({ id, label, panels }) {
  const track = useRef(null);
  return <section id={id} className="horizontal-track v3-section" aria-label={label}>
    <div className="horizontal-track__stage">
      <div className="horizontal-track__header"><span className="v3-kicker">{label}</span><span className="horizontal-track__counter">01 / {String(panels.length).padStart(2, '0')}</span></div>
      <div ref={track} className="horizontal-track__row" tabIndex="0">
        {panels.map((panel, index) => <motion.article className="horizontal-track__panel" key={panel.title} whileInView={{ opacity: 1 }} initial={{ opacity: .48 }} viewport={{ once: true, amount: .5 }}><span className="horizontal-track__number">0{index + 1}</span><h2>{panel.title}</h2><p>{panel.body}</p></motion.article>)}
      </div>
    </div>
  </section>;
}
