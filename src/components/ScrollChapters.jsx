import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function ScrollChapters({ chapters, counterPrefix = '01', sectionClassName = '' }) {
  const wrapperRef = useRef(null);
  const [near, setNear] = useState(false);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const wrapperHeight = mobile ? `${chapters.length * 50 + 100}svh` : `${chapters.length * 55 + 100}svh`;

  useEffect(() => {
    if (!wrapperRef.current) return undefined;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: '100% 0px',
      threshold: 0,
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });
  const active = useTransform(scrollYProgress, (value) => {
    if (!chapters.length) return 0;
    return Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length)));
  });

  if (reduced || lowPower || !near) {
    return (
      <div className={`chapter-stack ${sectionClassName}`}>
        {chapters.map((chapter, index) => (
          <article className="chapter-static" key={chapter.headline}>
            <span>{String(index + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
            <h3>{chapter.headline}</h3>
            <p>{chapter.body}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div ref={wrapperRef} className={`scroll-chapters ${sectionClassName}`} style={{ height: wrapperHeight }}>
      <div className="scroll-chapters-stage">
        <div className="chapter-counter" aria-hidden="true">
          <span>{counterPrefix} / {String(chapters.length).padStart(2, '0')}</span>
          <motion.i style={{ scaleX: scrollYProgress }} />
        </div>
        {chapters.map((chapter, index) => {
          const start = index / chapters.length;
          const end = (index + 1) / chapters.length;
          const opacity = useTransform(scrollYProgress, [Math.max(0, start - 0.06), start + 0.04, end - 0.04, Math.min(1, end + 0.06)], [0, 1, 1, 0]);
          const y = useTransform(scrollYProgress, [Math.max(0, start - 0.06), start + 0.04, end], [24, 0, 0]);
          return (
            <motion.article
              key={chapter.headline}
              className="chapter"
              style={{ opacity, y }}
              aria-hidden={index !== 0}
            >
              <span>{String(index + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
              <h3>{chapter.headline}</h3>
              <p>{chapter.body}</p>
            </motion.article>
          );
        })}
        <div className="sr-only" aria-live="polite">
          {chapters.map((chapter) => `${chapter.headline} ${chapter.body}`).join(' ')}
        </div>
      </div>
    </div>
  );
}
