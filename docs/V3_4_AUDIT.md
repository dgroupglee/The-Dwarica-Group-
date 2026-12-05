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
