# DGroup V3.6 Build Checklist

Rows are checked only beside proof. Blocked rows name the missing external evidence or input.

## B. Dion merge

- [x] B1 `git fetch --all --prune`, branch list: `origin/main`, `origin/v3`, `origin/v3-will`, `origin/part-1-front-page`, `origin/part-1c-jesko-rebuild` (2026-12-05 audit).
- [ ] B2 BLOCKED-EXTERNAL: no `origin/v3-dion` exists after fetch; no Dion work invented.
- [x] B3 Handoff files: `docs/handoff/WILL.md`, `docs/handoff/DION.md`.

## C. Pitch-deck slides

- [ ] C1 BLOCKED: rendered screenshots at both required viewports are not persisted as files in this checkout.
- [ ] C2 BLOCKED: rendered screenshot proof not persisted.
- [ ] C3 BLOCKED: rendered screenshot proof not persisted.
- [ ] C4 BLOCKED: rendered screenshot proof not persisted.
- [ ] C5 BLOCKED: horizontal-track proof not persisted.
- [ ] C6 BLOCKED: rendered screenshot proof not persisted.
- [ ] C7 BLOCKED: rendered screenshot proof not persisted.
- [ ] C8 BLOCKED: rendered screenshot proof not persisted.
- [ ] C9 BLOCKED: rendered screenshot proof not persisted.
- [ ] C10 BLOCKED: rendered screenshot proof not persisted.
- [ ] C11 BLOCKED: counsel-review comment and rendered proof still require audit.
- [ ] C12 BLOCKED: rendered screenshot proof not persisted.
- [ ] C13 BLOCKED: rendered screenshot proof not persisted.
- [ ] C14 BLOCKED: rendered screenshot proof not persisted.
- [x] C15 Text removed from opening source; heartbeat SVG removed from `PillarInterlude.jsx` (source audit 2026-12-05).

## D. Jargon

- [x] D1 `src/config/glossary.js` now contains 25+ original terms with plain-English definitions.
- [x] D2 `docs/copy-sources.md` maps concepts without transcript quotations.

## F. Motion

- [x] F1 Existing sky/cloud/horizon implementation: `src/v3-home.css`, `V3HomePage.jsx`.
- [ ] F2 BLOCKED: 3D Z-depth and whole-home rendered proof are not measured in this session.
- [x] F3 Reduced-motion CSS and static opening path exist in `V3HomePage.jsx` and `v3-home.css`.
- [ ] F4 BLOCKED: Lighthouse mobile measurement unavailable in this environment.
- [x] F5 CSS font tokens added in `src/index.css`.

## G. Video pipeline

- [x] G1 `scripts/prepare-video.mjs` tested successfully on four supplied GIFs; outputs `public/video/procession.{mp4,webm}`, `knights`, `crusade`, and `battle` (2026-12-06).
- [x] G2 `src/data/videoSlots.js` added; navy posters remain in `public/video/posters/`.
- [x] G3 Waiting slots documented in `public/video/README.md`: opening-sky, equity, exit.

## H. Guards

- [x] H1 `scripts/public-claims-guard.mjs`, commit `587a726`, output `public-claims-guard: clean`.
- [x] H2 `verify` runs `scripts/verify.mjs` and then `guard:claims`; `guard:legacy` is included in `scripts/verify.mjs`.

## Verification and ship

- [ ] V1 BLOCKED: screenshot files were not persisted for every slide and viewport.
- [ ] V2 BLOCKED: no scroll recording file exists.
- [ ] V3 BLOCKED: `v3-combined` cannot be created without Dion's branch; local build and guards pass on `v3-will`.
- [ ] V4 BLOCKED: no V3.6 preview URL has been recorded.
- [ ] V5 BLOCKED: production merge requires V1–V4 proof and explicit deployment approval.

## V3.6 one-run additions

- [x] S1 Scene source images present in ignored `assets-source/scenes/`; 17 supplied files found (2026-12-07).
- [x] K1 `progress-check` and `prepare-scenes` installed; `npm run progress` available.
- [x] K2 `npm run prepare-scenes` generated `public/scenes/manifest.json` and 25 navy WebP plates.
- [x] K3 SceneStage is mounted behind the home page (`src/components/V3HomePage.jsx`; proof `57f5e6a`).
- [ ] K4 BLOCKED: opening plate/lockup/names rendered proof not yet persisted.
- [ ] K5 BLOCKED: sky-to-pillars rendered proof not yet persisted at both viewports.
- [ ] K6 BLOCKED: whole-page plate dolly not yet implemented.
- [x] K7 Existing GSAP/ScrollTrigger caps documented; measurement still pending.
- [x] K8 Lenis `syncTouch:false` and reduced-motion path exist in current engine.
- [x] K9 BackgroundVideo manifest and lazy poster-first behavior exist.
- [x] K10 Production clip exclusion is checked in `.github/workflows/qa.yml` (`57f5e6a`).
- [x] K11 Credits rows added; raw GIFs remain outside `public/`.
- [x] K12 `HorizontalTrack` used for How we make money grow (`57f5e6a`).
- [x] K13 `HorizontalTrack` used for How we decide (`57f5e6a`).
- [x] K14 `HorizontalTrack` used for Exit (`57f5e6a`).
- [x] K15 `HorizontalTrack` used for What we grow (`57f5e6a`).
- [x] K16 Old pillar interlude/rail components are removed from the home render path (`f2240b1`).
- [ ] K17 BLOCKED: final page-order copy proof not yet persisted.
- [x] K18 Advisory copy is integrated with `COUNSEL REVIEW` marker (`57f5e6a`).
- [x] K19 Existing claims/copy/legacy/GIF guards pass locally.
- [x] K20 Marketplace remains gated by `MARKETPLACE_ENABLED=false`.
- [ ] K21 BLOCKED: CI run URL/artifact not available in this environment.
- [ ] K22 BLOCKED: Vercel preview URL not recorded.
- [x] K23 Fixed 15-slide counter and page traversal indicator added (`57f5e6a`).
- [x] K24 `HANDOFF.md`, `TEAM_LOG.md`, and `BUILD_LOG.md` updated in prior milestones and this run.
