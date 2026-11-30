import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollRevealSystem() {
  const location = useLocation();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        wordObserver.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

    document.querySelectorAll('.hero-word, .manifesto-word').forEach((word, index) => {
      word.style.setProperty('--word-delay', `${Math.min(index * 35, 420)}ms`);
      wordObserver.observe(word);
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-scroll-reveal]').forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index * 45, 280)}ms`);
      if (reduceMotion) element.classList.add('is-visible');
      else revealObserver.observe(element);
    });
    return () => { wordObserver.disconnect(); revealObserver.disconnect(); };
  }, [location.pathname, location.search, location.hash]);

  return null;
}
