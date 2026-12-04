import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import useMappedScrollValue from '../motion/useMappedScrollValue';

function ChapterContent({ chapter, index, total, activeIndex, progress, segment }) {
  const start = index / total;
  const end = (index + 1) / total;
  const fade = 5 / (segment * total);
  const opacity = useMappedScrollValue(
    progress,
    [start, Math.min(end, start + fade), Math.max(start, end - fade), end],
    [index === 0 ? 1 : 0, 1, 1, index === total - 1 ? 1 : 0],
  );
  const numeralY = useMappedScrollValue(progress, [start, Math.min(end, start + fade)], [24, 0]);
  const headlineY = useMappedScrollValue(progress, [start, Math.min(end, start + fade)], [18, 0]);
  const bodyY = useMappedScrollValue(progress, [start, Math.min(end, start + fade)], [12, 0]);

  return (
    <motion.article
      className="chapter"
      style={{ opacity }}
      aria-current={activeIndex === index ? 'step' : undefined}
    >
      <motion.span style={{ y: numeralY }}>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</motion.span>
      <motion.h3 style={{ y: headlineY }}>{chapter.headline}</motion.h3>
      <motion.p style={{ y: bodyY }}>{chapter.body}</motion.p>
    </motion.article>
  );
}

function StaticChapters({ chapters, sectionClassName }) {
  return (
    <div className={`chapter-stack ${sectionClassName}`}>
      {chapters.map((chapter, index) => (
        <article className="chapter-static" key={chapter.headline} style={{ '--chapter-index': index }}>
          <span>{String(index + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
          <h3>{chapter.headline}</h3>
          <p>{chapter.body}</p>
        </article>
      ))}
    </div>
  );
}

export default function ScrollChapters({ chapters, sectionClassName = '' }) {
  const wrapperRef = useRef(null);
  const [near, setNear] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency != null && navigator.hardwareConcurrency <= 4;
  const mobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const segment = mobile ? 50 : 55;
  const wrapperHeight = `${chapters.length * segment + 100}svh`;
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start start', 'end end'],
  });
  const progressLine = useMappedScrollValue(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (!near || !chapters.length) return;
    const index = Math.min(chapters.length - 1, Math.max(0, Math.floor(value * chapters.length)));
    setActiveIndex((current) => current === index ? current : index);
  });

  useEffect(() => {
    if (!wrapperRef.current || reduced || lowPower) return undefined;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), {
      rootMargin: '100% 0px',
      threshold: 0,
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, [lowPower, reduced]);

  if (reduced || lowPower) return <StaticChapters chapters={chapters} sectionClassName={sectionClassName} />;

  return (
    <div ref={wrapperRef} className={`scroll-chapters ${sectionClassName}`} style={{ height: wrapperHeight }}>
      {near ? (
        <div className="scroll-chapters-stage">
          <div className="chapter-counter" aria-hidden="true">
            <span>{String(activeIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
            <motion.i style={{ scaleX: progressLine }} />
          </div>
          {chapters.map((chapter, index) => (
            <ChapterContent
              key={chapter.headline}
              chapter={chapter}
              index={index}
              total={chapters.length}
              activeIndex={activeIndex}
              progress={scrollYProgress}
              segment={segment}
            />
          ))}
        </div>
      ) : (
        <div className="sr-only">
          {chapters.map((chapter, index) => (
            <span key={chapter.headline}>{String(index + 1).padStart(2, '0')} {chapter.headline} {chapter.body} </span>
          ))}
        </div>
      )}
    </div>
  );
}
