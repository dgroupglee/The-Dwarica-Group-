import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent } from 'framer-motion';
import Term from './Term';
import useMappedScrollValue from '../motion/useMappedScrollValue';

const steps = [
  { title: '01 Buy.', body: 'We acquire strong businesses in the same industry.' },
  { title: '02 Combine.', body: <>We bring them under one team and one set of systems. That larger company is the <Term term="platform">platform</Term>.</> },
  { title: '03 Grow.', body: 'A larger company can win bigger customers and run more efficiently.' },
  { title: '04 Hold.', body: <>We keep building, and we decide with our partners what's next. The <Term term="exit">exit</Term> is that choice.</> },
];

function frameUrl(sequenceSet, frameIndex) {
  const frame = String(frameIndex + 1).padStart(4, '0');
  return `/sequences/legion/${sequenceSet}/${frame}.webp`;
}

export default function ImageSequenceScene({ manifest, sequenceSet, progress, reduced, onFailure }) {
  const canvasRef = useRef(null);
  const frameLoaderRef = useRef(null);
  const requestedFrameRef = useRef(-1);
  const [canvasReady, setCanvasReady] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const poster = frameUrl(sequenceSet, 0);
  const headingOpacity = useMappedScrollValue(progress, [0.02, 0.16], [0, 1]);
  const stepOpacity = useMappedScrollValue(progress, [0.2, 0.3], [0, 1]);
  const captionOpacity = useMappedScrollValue(progress, [0.8, 0.9], [0, 1]);

  const requestFrame = useCallback((index) => {
    if (reduced || index === requestedFrameRef.current) return;
    requestedFrameRef.current = index;
    frameLoaderRef.current?.(index);
  }, [reduced]);

  useMotionValueEvent(progress, 'change', (value) => {
    if (reduced) return;
    const frameIndex = Math.min(manifest.frameCount - 1, Math.max(0, Math.round(value * (manifest.frameCount - 1))));
    requestFrame(frameIndex);
    const nextStep = value < 0.55 ? 0 : value < 0.8 ? 1 : value < 0.9 ? 2 : 3;
    setStepIndex((current) => current === nextStep ? current : nextStep);
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) {
      console.error('Image sequence canvas is unavailable; using the code formation scene.');
      onFailure();
      return undefined;
    }

    const controller = new AbortController();
    const bitmaps = new Map();
    const lastUsed = new Map();
    const pending = new Map();
    const maxCachedFrames = 16;
    let accessCounter = 0;
    let lastDrawnFrame = -1;
    let animationFrame = 0;
    let idleHandle = 0;
    let idleCallback = null;
    let nextPreloadFrame = 12;
    let disposed = false;
    let reportedFailure = false;

    const reportFailure = (error) => {
      if (disposed || reportedFailure || error?.name === 'AbortError') return;
      reportedFailure = true;
      console.error('Image sequence frame failed to load; using the code formation scene.', error);
      onFailure();
    };

    const draw = (index, force = false) => {
      if (disposed || (!force && index === lastDrawnFrame)) return;
      const bitmap = bitmaps.get(index);
      if (!bitmap) return;
      if (animationFrame) cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        if (disposed) return;
        const rect = canvas.getBoundingClientRect();
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
        const width = Math.max(1, Math.round(rect.width * pixelRatio));
        const height = Math.max(1, Math.round(rect.height * pixelRatio));
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }
        context.fillStyle = '#0b1220';
        context.fillRect(0, 0, width, height);
        const fit = Math.min(width / bitmap.width, height / bitmap.height);
        const drawWidth = bitmap.width * fit;
        const drawHeight = bitmap.height * fit;
        context.drawImage(bitmap, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
        lastDrawnFrame = index;
        setCanvasReady(true);
      });
    };

    const evictFrames = (activeIndex) => {
      while (bitmaps.size > maxCachedFrames) {
        const oldest = [...lastUsed.entries()]
          .filter(([index]) => index !== 0 && index !== activeIndex)
          .sort((left, right) => left[1] - right[1])[0];
        if (!oldest) return;
        const [index] = oldest;
        bitmaps.get(index)?.close();
        bitmaps.delete(index);
        lastUsed.delete(index);
      }
    };

    const loadFrame = (index) => {
      if (bitmaps.has(index)) {
        lastUsed.set(index, ++accessCounter);
        draw(index);
        return Promise.resolve();
      }
      if (pending.has(index)) return pending.get(index);
      const task = fetch(frameUrl(sequenceSet, index), { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error(`Frame ${index + 1} returned HTTP ${response.status}`);
          return response.blob();
        })
        .then((blob) => createImageBitmap(blob))
        .then((bitmap) => {
          if (disposed) {
            bitmap.close();
            return;
          }
          bitmaps.set(index, bitmap);
          lastUsed.set(index, ++accessCounter);
          evictFrames(requestedFrameRef.current);
          draw(index);
        })
        .finally(() => pending.delete(index));
      pending.set(index, task);
      return task;
    };

    frameLoaderRef.current = (index) => {
      loadFrame(index).catch(reportFailure);
    };

    const resize = () => {
      const currentFrame = requestedFrameRef.current;
      if (bitmaps.has(currentFrame)) draw(currentFrame, true);
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    if (observer) observer.observe(canvas);
    else window.addEventListener('resize', resize, { passive: true });

    const initialCount = reduced ? 1 : Math.min(12, manifest.frameCount);
    Promise.all(Array.from({ length: initialCount }, (_, index) => loadFrame(index)))
      .then(() => {
        if (reduced || disposed || manifest.frameCount <= 12) return;
        const scheduleIdle = () => {
          const runIdle = () => {
            if (disposed || nextPreloadFrame >= manifest.frameCount) return;
            const current = nextPreloadFrame;
            nextPreloadFrame += 1;
            loadFrame(current).then(() => {
              if (nextPreloadFrame < manifest.frameCount) scheduleIdle();
            }).catch(reportFailure);
          };
          if (typeof window.requestIdleCallback === 'function') {
            idleCallback = runIdle;
            idleHandle = window.requestIdleCallback(runIdle);
          } else {
            idleCallback = null;
            idleHandle = window.setTimeout(runIdle, 32);
          }
        };
        scheduleIdle();
      })
      .catch(reportFailure);

    const currentFrame = reduced ? 0 : Math.round(progress.get() * (manifest.frameCount - 1));
    requestedFrameRef.current = currentFrame;
    loadFrame(currentFrame).catch(reportFailure);

    return () => {
      disposed = true;
      controller.abort();
      observer?.disconnect();
      if (!observer) window.removeEventListener('resize', resize);
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (idleCallback && typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idleHandle);
      else if (idleHandle) window.clearTimeout(idleHandle);
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      frameLoaderRef.current = null;
    };
  }, [manifest.frameCount, onFailure, progress, reduced, sequenceSet]);

  if (reduced) {
    return (
      <div className="compounding-sequence-static v3-wrap">
        <span className="v3-kicker">How capital compounds</span>
        <h2 id="compounding-title">How capital compounds.</h2>
        <p className="compounding-subline">The <Term term="roll-up">roll-up</Term>.</p>
        <img className="compounding-sequence-poster" src={poster} alt="" />
        <ol className="compounding-static-steps">
          {steps.map((step) => <li key={step.title}><strong>{step.title}</strong><p>{step.body}</p></li>)}
        </ol>
        <p className="compounding-caption">Illustrative concept only. Not a projection.</p>
      </div>
    );
  }

  return (
    <div className="compounding-stage">
      <header className="compounding-heading">
        <span className="v3-kicker">How capital compounds</span>
        <motion.div style={{ opacity: headingOpacity }}>
          <h2 id="compounding-title">How capital compounds.</h2>
          <p className="compounding-subline">The <Term term="roll-up">roll-up</Term>.</p>
        </motion.div>
      </header>
      <div className="compounding-sequence-image" aria-hidden="true">
        <img
          className={canvasReady ? 'compounding-sequence-poster is-ready' : 'compounding-sequence-poster'}
          src={poster}
          alt=""
          onError={() => reportImageError(onFailure)}
        />
        <canvas ref={canvasRef} className={canvasReady ? 'compounding-sequence-canvas is-ready' : 'compounding-sequence-canvas'} />
      </div>
      <motion.div className="compounding-active-step" style={{ opacity: stepOpacity }} aria-live="polite">
        <strong>{steps[stepIndex].title}</strong>
        <p>{steps[stepIndex].body}</p>
      </motion.div>
      <motion.p className="compounding-caption" style={{ opacity: captionOpacity }}>Illustrative concept only. Not a projection.</motion.p>
    </div>
  );
}

function reportImageError(onFailure) {
  console.error('Image sequence poster failed to load; using the code formation scene.');
  onFailure();
}
