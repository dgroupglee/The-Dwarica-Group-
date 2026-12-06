export const VIDEO_SLOTS = {
  openingSky: { mp4: '/video/opening-sky.mp4', webm: '/video/opening-sky.webm', poster: '/video/posters/opening.svg' },
  equity: { mp4: '/video/equity.mp4', webm: '/video/equity.webm', poster: '/video/posters/equity.svg' },
  exit: { mp4: '/video/exit.mp4', webm: '/video/exit.webm', poster: '/video/posters/exit.svg' },
  procession: { mp4: '/video/procession.mp4', webm: '/video/procession.webm', poster: '/video/posters/opening.svg' },
  knights: { mp4: '/video/knights.mp4', webm: '/video/knights.webm', poster: '/video/posters/opening.svg' },
  crusade: { mp4: '/video/crusade.mp4', webm: '/video/crusade.webm', poster: '/video/posters/opening.svg' },
  battle: { mp4: '/video/battle.mp4', webm: '/video/battle.webm', poster: '/video/posters/opening.svg' },
};

export const VIDEO_SLOT_STATUS = Object.fromEntries(Object.entries(VIDEO_SLOTS).map(([name, slot]) => [name, { ...slot, present: false }]));
