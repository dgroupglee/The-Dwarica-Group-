# V3.4 audit

| Requirement | Status before pass | File / line | Browser evidence / action |
|---|---|---|---|
| Navy palette and no legacy black/gold | partial | `src/v3-home.css` | Navy tokens were present; legacy guard added and now clean. |
| Animated visible sky | missing | `src/components/V3HomePage.jsx` opening | Added three drifting cloud layers over a sky-to-land navy gradient. |
| Opening lockup and pillar scene | partial | `src/components/V3HomePage.jsx` `OpeningSequence` | Lockup and Doric SVG pillars render in the opening; cloud layer now visible. |
| Lenis + GSAP scroll engine | done | `src/utils/scrollEngine.js` | Existing engine retained; build confirms imports. |
| Pillars move through the homepage | partial | `src/components/PillarInterlude.jsx` | Added persistent `PillarScrollRail` tied to page-length ScrollTriggers. |
| Full PE plain-English section | partial | `src/components/V3HomePage.jsx` `PrivateEquitySection` | Six PE principles render in order with visible copy. |
| Exact origin story | partial | `src/components/V3HomePage.jsx` `AboutSection` | Replaced shortened copy with the V3 master draft. |
| How we operate | missing | `src/components/V3HomePage.jsx` | Added GM / Operating Managers / Performance Pay ladder. |
| Capital-compounding section | done | `src/components/V3HomePage.jsx` `CompoundingSection` | Scroll formation and fallback steps remain rendered. |
| Seven principles | done | `src/components/V3HomePage.jsx` `PrinciplesSection` | All seven principles render through `ScrollChapters`. |
| Marketplace home gate | done | `src/config/features.js` | `MARKETPLACE_ENABLED=false`; `/market` remains linked. |
| Escrow steps in marketplace flow | done | marketplace drawer files | Home preview removed; marketplace flow retains escrow copy. |
| LP / GP-advisory / exit copy | done | `src/components/V3HomePage.jsx` | Sections render in the lower page sequence. |
| Legacy guard and verify wiring | missing | `scripts/legacy-guard.mjs`, `scripts/verify.mjs` | Added; direct guard PASS. |
| Remote source-of-truth sync | pending | git branch `v3-will` | Local and origin were equal before this pass; push follows verification. |
| Visible sky with scroll-linked horizon | PASS | `src/components/V3HomePage.jsx`, `src/v3-home.css` | Browser capture at 390x844 and 1440x900 shows the navy sky, grain, cloud bands, and horizon/platform descent. |
| Original procession / marching-man stand-in | PASS | `src/components/PillarInterlude.jsx`, `src/v3-home.css` | Browser capture shows five animated navy silhouettes with heads, bodies, and alternating legs between the columns. No attached GIF was copied. |
| Poster-first moving-background slots | PASS | `src/data/backgrounds.js`, `src/components/BackgroundVideo.jsx` | Four navy SVG posters render now; future licensed filenames are documented in `public/video/README.md`. |
| Six-column strategy colonnade | PASS | `src/components/V3HomePage.jsx`, `src/v3-home.css` | Browser accessibility tree exposes all six lanes and desktop capture shows the pinned colonnade. |
| Six-step compounding colonnade | PASS | `src/components/V3HomePage.jsx` | Browser tree exposes Buy, Combine, Grow, Reinvest, Hold, and Decide what's next. |
| No blank stretch at page end | PASS | `src/v3-home.css` | 1440x900 browser capture at End shows contact content and pillars through the closing viewport. |
| Exact V3.4 About rewrite | PASS | `src/components/V3HomePage.jsx` | Browser tree exposes the family-firm headline and three-paragraph origin copy. |
