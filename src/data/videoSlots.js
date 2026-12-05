export const VIDEO_SLOTS = {
  openingSky: { mp4: '/video/opening-sky.mp4', webm: '/video/opening-sky.webm', poster: '/video/posters/opening.svg' },
  equity: { mp4: '/video/equity.mp4', webm: '/video/equity.webm', poster: '/video/posters/equity.svg' },
  exit: { mp4: '/video/exit.mp4', webm: '/video/exit.webm', poster: '/video/posters/exit.svg' },
};

export const VIDEO_SLOT_STATUS = Object.fromEntries(Object.entries(VIDEO_SLOTS).map(([name, slot]) => [name, { ...slot, present: false }]));
