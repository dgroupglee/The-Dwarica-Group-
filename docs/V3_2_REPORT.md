# V3.2 Evidence Report

V3.2 supersedes the earlier atom-and-lines opening. This report records the newest local evidence. It does not claim release readiness while Lighthouse, protected-route axe checks, and the complete visual audit are failing or incomplete.

## 0. Precedence and status

- [PASS] Precedence: V3.2 opening and copy requirements were used where they replace V3.1. The earlier unauthorized push remains documented in `BUILD_LOG.md` as commit `d456bb61d86e8935cfbbd20ff3e991111f6a4986`.
- [PASS] Branch and boundaries: work is on `v3`; no `main`, auth, portal tabs, `/admin`, or Supabase code was changed.
- [PASS] Publication authorization: William explicitly requested GitHub and `dwaricagroup.vercel.app`; both have now been published from `v3`.

## 1. William's direction

- [PASS] 1. Shrink the opening into the header; the V3.2 sampler confirms non-increasing mark scale and handoff.
- [PASS] 2. Keep "Six strategies. One compounding system." and the default motto; both appear in the opening and footer.
- [PASS] 3. Explain the firm's identity, purpose, values, and legacy through About, pillars, and the motto.
- [PASS] 4. Use restrained columns and leader references without costume imagery, conquest claims, or endorsements.
- [PASS] 5. Show the roll-up with the code-only marching formation and plain standards.
- [PASS] 6. Public copy uses "real estate"; the copy guard has no `real assets` matches.
- [PASS] 7. Explain LP, GP, diligence, roll-up, platform, and exit terms with the glossary popover.
- [PASS] 8. The business-owner section uses direct, patient language and does not use "sell" for exits.
- [PASS] 9. Advisory copy is labeled "In development" and does not present it as an operating service.
- [PASS] 10. The emblem, portraits, and sequence imagery remain swappable; no AI-generated people or emblem were added.

## 2. AI-slop guard and visual review

- [PASS] 2.1 Copy guard: banned marketing terms are warnings and `real assets` is a hard failure; `npm run copy-guard` reports zero banned matches and zero marketing-word warnings.
- [PASS] 2.2 Thin-element guard: `tests/opening-motion.spec.ts` samples animated elements and fails elements below 3px unless marked `data-rule`; all sampled opening elements pass.
- [FAIL] 2.3 Full visual review: all 14 opening screenshots were opened and reviewed, but screenshots for every section at all five required widths and all expanded/drawer states were not completed.

## 3. Opening

- [PASS] 3.1 Removed elements: atom rings, far hairlines, silver streaks, flying words, and point descent are absent from the V3.2 opening.
- [PASS] 3.2 Progress and stage: desktop wrapper is 220vh, mobile is 180vh; stage is sticky at top with `overflow: clip`; sampler finds no trapping overflow ancestor.
- [PASS] 3.2a Hold: the full centered DG mark, name, and descriptor are visible at p=0 to .10.
- [PASS] 3.2b Shrink and handoff: the name and descriptor fade as the mark contracts to the real header slot; p=.40 overlap is within 4px at 1440x900 and 390x844.
- [PASS] 3.2c Colonnade timing: the back, mid, and front column layers enter from p=.25, with the mobile mid layer removed and back layer reduced to four columns.
- [PASS] 3.2d Headline and motto timing: the three headline fragments arrive from p=.55 and the motto fades in below; p=.90 and p=1.0 frames hold the settled copy.
- [PASS] 3.2e Release: the headline holds through the stage end and the next section starts without an added spacer.
- [PASS] 3.3 Column artwork: one inline SVG symbol renders flat columns; the front and mid colors are raised one step where the navy-on-navy contrast was too low. Motion uses transform and opacity only.
- [PASS] 3.4 Motto: `V3_MOTTO` is the single source for "Own it. Grow it. Pass it on."; the footer reuses it.
- [PASS] 3.5 Reduced motion/low power: both variants remove the pinned stage and show the lockup, static columns, headline, motto, and chapter copy.
- [PASS] 3.6 Transform and handoff proof: 21 progress values run at both sizes; maximum sampled scale is 1.0, mark scale is non-increasing from p=.10 to .40, no sampled animated item is under 3px, and the p=.40 handoff is within 4px. The opening contains 9 visible animated groups on desktop and 8 on mobile.
- [PASS] 3.6 Blank-scroll and trace: blank-scroll passes at 390px and 1440px with zero failing ranges; desktop and Pixel 5 at 4x CPU throttling report zero long tasks over 50ms.
- [PASS] 3.6 Screenshots: 14 screenshots are saved in `qa-output/opening/` and each was opened:
  - [PASS] `opening-v32-1440x900-p0.00.png`: full centered DG lockup and descriptor on navy.
  - [PASS] `opening-v32-1440x900-p0.15.png`: full lockup holds as contraction begins.
  - [PASS] `opening-v32-1440x900-p0.30.png`: lockup contracts while the first columns pass behind it.
  - [PASS] `opening-v32-1440x900-p0.50.png`: mark has handed to the header; layered columns continue.
  - [PASS] `opening-v32-1440x900-p0.70.png`: headline fragments arrive among the columns.
  - [PASS] `opening-v32-1440x900-p0.90.png`: headline and motto are settled and readable.
  - [PASS] `opening-v32-1440x900-p1.00.png`: headline and motto hold before release.
  - [PASS] `opening-v32-390x844-p0.00.png`: mobile lockup, descriptor, and compact navigation control.
  - [PASS] `opening-v32-390x844-p0.15.png`: mobile lockup begins contracting.
  - [PASS] `opening-v32-390x844-p0.30.png`: fading lockup transitions to the first mobile column.
  - [PASS] `opening-v32-390x844-p0.50.png`: header handoff and moving columns; no atom or decorative line layers.
  - [PASS] `opening-v32-390x844-p0.70.png`: three-line mobile headline and motto arrive over the columns.
  - [PASS] `opening-v32-390x844-p0.90.png`: headline and motto hold, centered and readable.
  - [PASS] `opening-v32-390x844-p1.00.png`: final mobile headline and motto remain visible before release.

## 4. Identity

- [PASS] 4.1 Motif: opening columns, About pillars, and a low-contrast footer colonnade carry the classical motif.
- [PASS] 4.2 Emblem: only the DG monogram appears; no crest, eagle, shield, or mascot was invented. Candidate forms are logged in `BUILD_LOG.md`.
- [PASS] 4.3 Leaders: the five requested leaders appear as flat name panels; no portraits, invented quotations, endorsements, or comparisons were added.
- [PASS] 4.4 About: the four pillars and draft identity copy are present in the requested sequence.

## 5. Public copy and interaction

- [PASS] 5.1 "Real estate": copy guard confirms no public `real assets` wording.
- [PASS] 5.2 Glossary: definitions live in `src/config/glossary.js`; the `Term` popover is keyboard operable. Enter opens it and Escape closes it. Steel text contrast passes on the home route.
- [PASS] 5.3 Tone: generic marketing-word warnings are clear; owners and exits use direct language.
- [PASS] 5.4 "Why back us": real-estate and private-equity rationale is present without fees, return promises, or invented results.
- [FAIL] 5.4 Counsel: the "Why back us" copy still needs counsel review.
- [PASS] 5.5 Investors and owners: GP/LP explanation, Rule 506(c) placeholder, owner copy, and contact CTA are present.
- [FAIL] 5.5 Counsel: investor, business-owner, and Rule 506(c) copy is still awaiting review.
- [PASS] 5.6 Advisory: consulting/M&A copy is marked in development and the counsel concern is logged.
- [FAIL] 5.6 Counsel: advisory entity and licensing questions remain open.
- [PASS] 5.7 Family-office claim: the homepage does not use "family office"; the longer-term ambition is phrased as an enduring family firm.
- [FAIL] 5.7 Protected copy: a legacy "family office" option remains in the auth gateway form. Auth code was left untouched under the repository boundary.

## 6. Compounding scene and optional sequence

- [PASS] 6.1 The compounding section uses a marching formation and banner instead of the prior SVG line.
- [PASS] 6.2 The code scene shows Buy, Combine, Grow, and Hold; its pinned-stage timing and reduced-motion static copy are implemented.
- [PASS] 6.3 Optional sequence: `ImageSequenceScene` loads a valid manifest, preloads frames, maps progress to frames, and falls back to the code scene when no manifest exists. `tests/image-sequence.mjs` passes both fallback and synthetic-frame cases.
- [PASS] 6.3 Extraction tools: `scripts/extract-frames.mjs` uses `ffmpeg-static`; the prior synthetic MP4 extraction check produced valid desktop/mobile manifests and dimensions. No user-provided frames were added.

## 7. Phase gates

- [PASS] 7.1 Phase 1: opening and guards pass the automated transform, handoff, descriptor, and blank-scroll checks; all opening frames were reviewed.
- [FAIL] 7.2 Phase 2: copy guard and readability pass, and normal public routes pass axe, but the complete axe set fails on protected auth and LP-portal routes.
- [PASS] 7.3 Phase 3: blank-scroll passes at both widths, page-wide sampled transforms peak at 1.0 (limit 1.25), and both scroll traces have zero long tasks.
- [PASS] 7.4 Phase 4: optional sequence tests pass with and without supplied frames.
- [FAIL] 7.5 Phase 5 Lighthouse: preview scores are Performance 76 (minimum 85), LCP 3849ms (maximum 2500ms), CLS 0.00016 (maximum 0.05), and TBT 223ms (maximum 200ms). Console errors are zero.
- [FAIL] 7.5 Protected workflow tests: authenticated six-tab, signup, login, and cart flows were not run; auth/portal boundaries were left untouched.
- [FAIL] 7.5 Full visual set: per-section screenshots at 360, 390, 430, 768, and 1440px, expanded accordions, and market drawer long-title states remain unverified.
- [PASS] 7.6 Report and local server: this report exists; `http://127.0.0.1:5173/` and the production preview `http://127.0.0.1:4173/` returned HTTP 200.
- [FAIL] 7.6 Human-only checks: iPhone Safari, counsel review, and Jesko-motion comparison cannot be verified in this environment.

## 14. Waiting on William and Dion

- [PASS] 14.1 Motto default: "Own it. Grow it. Pass it on." is in use.
- [PASS] 14.2 Emblem default: none; William and Dion can choose a standard, a column, or both.
- [PASS] 14.3 Portrait default: flat navy leader panels; no sourced portraits were supplied.
- [FAIL] 14.4 Confirm the real-estate markets named in public copy.
- [FAIL] 14.5 Counsel review of investment, owner, advisory, family-office, growth, and Rule 506(c) wording.
- [FAIL] 14.6 Approval of all draft public copy.
- [FAIL] 14.7 Optional sequence frames: none were supplied.
- [FAIL] 14.8 Dion's input has not been received.
- [FAIL] 14.9 Jesko screenshots, DG monogram files, team bios/photos, public email, and real iPhone Safari check remain pending. Publication was verified separately below.

## Verification commands and open issues

- [PASS] `npm run verify`
- [PASS] `node --experimental-strip-types tests/opening-motion.spec.ts`
- [PASS] `node tests/image-sequence.mjs`
- [PASS] `node tests/scroll-performance.mjs`
- [PASS] `npm run copy-guard`, `npm run readability`, and `node tests/public-accessibility.mjs` for ordinary public routes.
- [FAIL] `node tests/public-accessibility.mjs` overall: 20/26 scans pass; `/auth/login` and `/auth/register` each fail with critical `aria-required-children` and no H1 at both viewports; `/lp-portal` fails serious color contrast at both viewports.
- [FAIL] `BASE_URL=http://127.0.0.1:4173 npm run qa:lighthouse`: Performance 76, LCP 3849ms, CLS 0.00016, TBT 223ms.
- [PASS] `http://127.0.0.1:5173/` answers HTTP 200; keep the dev server running.
- [PASS] GitHub publication: commit `e6f36763abf256c63ed5be97bb1a97e340384518` was pushed to `origin/v3` and verified with `git ls-remote`; no PR was opened and `main` was untouched.
- [PASS] Vercel production: deployment `dpl_7o4ghyyFpxXk3jFT1uPRpjA4LrwH` is READY and aliased to `https://dwaricagroup.vercel.app/`; it returns HTTP 200 and serves `index-X8bwEvhd.js` / `index-B2UFl1Qp.css`, matching the local production build.
- [PASS] Protection cleanup: the temporary automation bypass created by authenticated verification was removed in the Vercel dashboard; production was redeployed afterward, with Deployment Protection retained.
- [FAIL] Live Lighthouse: Performance 71 (target >=85), LCP 5082ms (target <=2500ms), CLS 0 (passes <=0.05), and TBT 176ms (passes <=200ms).

## 8. Publication status

- [PASS] GitHub: V3.2 source, deployment configuration, and evidence are on branch `v3` at `f55d00c9dc1dcb090ebf6d4615c9566ac422cf76`.
- [PASS] Vercel: production deployment `dpl_7o4ghyyFpxXk3jFT1uPRpjA4LrwH` is READY and aliased to `https://dwaricagroup.vercel.app/`.
- [PASS] Live content: production responds HTTP 200; its JS/CSS fingerprints match the V3.2 production build, and the deployed opening was visually checked in a browser.
- [PASS] Deployment configuration: Vercel builds with `npm run build` and publishes `dist`; Vercel's configured production branch remains `main`, but the explicit CLI production deploy used local `v3` without changing `main`.
- [PASS] Protection: the automatically-created automation bypass was removed, followed by a fresh production deploy; Vercel Authentication protection remains enabled.
- [PASS] Local service: `http://127.0.0.1:5173/` and `http://127.0.0.1:4173/` return HTTP 200.
- [FAIL] Production Lighthouse: Performance 71 and LCP 5082ms miss targets; CLS 0 and TBT 176ms pass.
- [FAIL] Protected-route axe: auth and LP-portal findings remain; those protected areas were not changed.
