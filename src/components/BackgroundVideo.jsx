import { useEffect, useRef, useState } from 'react';

let activeVideos = [];

export default function BackgroundVideo({ clip, opacity = 0.3 }) {
  const box = useRef(null);
  const video = useRef(null);
  const [near, setNear] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!box.current || !clip) return undefined;
    const observer = new IntersectionObserver(([entry]) => setNear(entry.isIntersecting), { rootMargin: '150% 0px' });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [clip]);

  useEffect(() => {
    const current = video.current;
    if (!current || reduced || !near) return undefined;
    activeVideos = [...activeVideos.filter((item) => item !== current), current];
    while (activeVideos.length > 2) activeVideos.shift()?.pause();
    current.play().catch(() => {});
    return () => current.pause();
  }, [near, reduced]);

  if (!clip || (!clip.poster && !clip.mp4 && !clip.webm)) return null;
  return <div ref={box} className="bg-video" style={{ '--bg-opacity': opacity }} aria-hidden="true">
    {clip.poster ? <img className="bg-video__poster" src={clip.poster} alt="" /> : null}
    {!reduced && near && (clip.mp4 || clip.webm) ? <video ref={video} muted loop playsInline preload="metadata" poster={clip.poster || undefined}>
      {clip.webm ? <source src={clip.webm} type="video/webm" /> : null}
      {clip.mp4 ? <source src={clip.mp4} type="video/mp4" /> : null}
    </video> : null}
    <div className="bg-video__vignette" />
  </div>;
}
