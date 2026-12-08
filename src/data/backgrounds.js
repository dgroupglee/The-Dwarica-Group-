import { SUPPLIED_CLIPS_ENABLED } from '../config/features';

export const BACKGROUND_CLIPS = {
  opening: { poster: '/video/posters/opening.svg', mp4: null, webm: null, opacity: 0.28, tone: 'navy' },
  equity: { poster: '/video/posters/equity.svg', mp4: null, webm: null, opacity: 0.3, tone: 'deep' },
  exit: { poster: '/video/posters/exit.svg', mp4: null, webm: null, opacity: 0.28, tone: 'navy' },
  procession: { poster: '/video/posters/opening.svg', mp4: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/procession.mp4' : null, webm: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/procession.webm' : null, opacity: 0.24, tone: 'deep' },
  knights: { poster: '/video/posters/equity.svg', mp4: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/knights.mp4' : null, webm: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/knights.webm' : null, opacity: 0.24, tone: 'deep' },
  crusade: { poster: '/video/posters/exit.svg', mp4: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/crusade.mp4' : null, webm: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/crusade.webm' : null, opacity: 0.24, tone: 'deep' },
  battle: { poster: '/video/posters/opening.svg', mp4: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/battle.mp4' : null, webm: SUPPLIED_CLIPS_ENABLED ? '/video/supplied/battle.webm' : null, opacity: 0.24, tone: 'deep' },
};
