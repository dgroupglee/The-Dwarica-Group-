export const FRONT_MOTION = Object.freeze({
  revealDuration: 600,
  stagger: 60,
  routeDuration: 250,
  easing: 'cubic-bezier(.22, 1, .36, 1)',
  revealOffset: 24,
});

export const frontRevealDelay = (index) => `${index * FRONT_MOTION.stagger}ms`;
