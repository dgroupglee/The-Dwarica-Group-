# V3.1 Evidence Report

V3.1 remains unfinished. This report replaces earlier blanket PASS claims. V3.2 supersedes the conflicting V3.1 opening choreography. The latest opening sampler, blank-scroll detector, and throttled scroll traces pass, but Lighthouse, protected-route axe findings, and the full-page visual audit remain failed or incomplete.

## Summary by William priority

- [PASS] Compact the opening motion: V3.2 contracts the lockup into the header; maximum sampled scale is 1.0 and the mark hands off within 4px at p=.40.
- [PASS] Replace the outward explosion: V3.2 removes the atom, rings, streaks, and descent; the colonnade and headline frames were regenerated and inspected.
- [FAIL] Rewrite the story and remove the old operating ladder: the new copy/chapters are present, but counsel and William's personal-claim confirmation are still pending.
- [FAIL] Add About and simplify diligence: the sections and rewritten copy are present, but the full live visual audit and readability threshold are incomplete.
- [PASS] Improve the marketplace drawer and add escrow copy: guards and current drawer geometry pass their tested cases; the long-title fixture and three-placement rendered assertion are not proven.
- [FAIL] Verify the entire site in-browser: blank-scroll and scroll traces pass, but Lighthouse, protected-route axe checks, and the complete route/screenshot audit do not.

## Checklist: original delegation sections 4–12

### 4. Phase B — tighter, tinier, minimal

- [FAIL] 4.1 Design tokens: palette/font direction is retained, but current `.v3-wrap` allows 1280px (target 1120px), `.v3-section` uses `clamp(6rem,12vw,11rem)` rather than the specified 3.5–6rem range, and public body copy is 17px rather than 15px mobile/16px desktop.
- [FAIL] 4.2 Desktop lockup sizing: the mark is 40px in the current rule, not the requested 56px. Descriptor fit itself passes as recorded below.
- [PASS] 4.2 Descriptor fit: complete text, no internal overflow, and at least 16px side clearance at every 10px width from 320px to 430px (12 widths).
- [FAIL] 4.3 Whole-page density: horizontal overflow checks pass at sampled widths, but the target content width/type/padding are not all met and the required full section-by-section visual audit was not completed.

### 5. Phase C — opening and scroll

- [PASS] 5.1 Remove the rejected outward explosion: no 2.4x mark or 1.8x word scale remains in `src`; current opening transform samples peak at 1.0.
- [FAIL] 5.2 Jesko reference: `docs/reference/jesko/` is missing. The updated specification was followed instead; no third-party code, assets, or copy were used.
- [PASS] 5.3 Scroll mechanics: the opening uses Framer Motion `useScroll` targeting the wrapper with `offset: ['start start', 'end end']`; sticky stage is pinned at top in the sampler. Lenis remains `lerp: 0.1`, `smoothWheel: true`, `syncTouch: false`; no opening wheel/touch handler calls `preventDefault`.
- [PASS] 5.3 Reduced motion and low power: both variants remove the pinned stage and expose the lockup, headline, and chapter copy; verified at 390x844.
- [PASS] 5.3 Removed animation dependencies: no GSAP or ScrollTrigger import/dependency is present in `src`/`package.json`; the opening no longer contains the old scale values.
- [PASS] 5.4 V3.2 opening replaces the atom choreography: wrapper is 220svh desktop / 180svh mobile; Framer Motion samples 21 progress values, and the DG mark is non-increasing from p=.10 to .40.
- [PASS] 5.4 Maximum scale and handoff: all sampled animated scales are at most 1.0 (limit 1.02); stage mark and header mark overlap within 4px at p=.40 at both tested sizes.
- [PASS] 5.4 Colonnade and headline: the atom, rings, streaks, and point descent are absent; the six-strategy headline and motto arrive over the flat column symbol layers.
- [PASS] 5.4 Opening frames: all 14 V3.2 screenshots at 1440x900 and 390x844 were opened and reviewed; per-image notes follow below.
- [PASS] 5.4 Stage release: the wrapper ends directly before About; current section padding places the next content within 20vh at desktop and mobile.
- [PASS] 5.5 ScrollChapters structure: How we grow and Principles use the shared chapter component, with 55vh desktop / 50vh mobile chapter segments, staggered 24/18/12px vertical offsets, and stacked reduced-motion/low-power fallback.
- [PASS] 5.5 Performance trace: zero long tasks over 50ms during the full scripted page scroll at 1440px and Pixel 5 with 4x CPU throttling. Traces are in `qa-output/traces/`.
- [PASS] 5.6 Mobile blank-scroll: 390px detector passed with no failing ranges; 22 viewport screenshots were saved.
- [PASS] 5.6 Desktop blank-scroll: 1440px detector passed with no failing ranges; 22 viewport screenshots were saved.

### 6. Phase D — page order and navigation

- [PASS] 6.1 Section order: rendered section-position output follows Opening, About, Story, Strategies, How we grow, Compounding, Diligence, Principles, Marketplace, Escrow, Investors, Team, Footer.
- [FAIL] 6.2 Full navigation audit: the required links are present, but all viewport/keyboard/anchor behavior and the full requested navigation screenshot set were not verified.

### 7. About

- [FAIL] 7.1 About section: `#about` exists at the expected point in document order, but its required live visual and copy review was not completed in this pass.
- [FAIL] 7.2 Draft status: William's approval of draft copy remains pending.

### 8. Our story

- [PASS] 8.1 Story direction: the new copy focuses on growth, scaling, and legacy; the prohibited time/money slogans and earlier origin line are not part of the new story copy.
- [FAIL] 8.2 Personal-claim confirmation: “without a head start” is still awaiting William's confirmation before launch; counsel review is also pending.

### 9. How we grow

- [PASS] 9.1 Remove old operating content: the homepage now renders the six growth chapters rather than the General Manager/Operating Managers/Performance Pay ladder.
- [PASS] 9.2 Six chapters and compliance framing: the six plain-English growth chapters are present, and the 5x–10x statement is a company-growth goal, not an investor-return promise.
- [FAIL] 9.2 Chapter-six release: counsel review remains outstanding.
- [PASS] 9.2 Legacy callouts: standalone Healthcare, Home Care, and DSP callout is not in the new homepage section order.

### 10. Plain-English diligence and principles

- [PASS] 10.1 Readability: `npm run readability` reports 31 prose paragraphs on 8 public routes at grade 9 or lower; 21 short fragments are not scored.
- [PASS] 10.2 Diligence copy: the section uses plain-language profit/cash, industry, ownership, investor transfer, and transaction-process explanations; no EBITDA headline remains in the new section.
- [FAIL] 10.2 Counsel review: diligence items 4 and 5 still require counsel review.
- [PASS] 10.3 Principles: seven principles use ScrollChapters and the stacked fallback is visible in reduced-motion/low-power checks.

### 11. Marketplace drawer and escrow

- [PASS] 11.1 Drawer geometry: current `qa:v31` drawer checks passed with no measured viewport-edge offenders; UI guard reports no marketplace ellipsis or line-clamp rules.
- [FAIL] 11.1 Long-title proof: a 90-character test-only title fixture and per-element text-overflow assertion were not run.
- [FAIL] 11.2 Escrow rendered assertions: escrow copy/flag are present in implementation, but this pass did not prove all three placements (market top, product detail, open drawer) in rendered screenshots.
- [FAIL] 11.2 Production escrow: no licensed provider account or William's production confirmation is available; preview-only flag remains the boundary.

### 12. Phase F — live browser verification

- [PASS] 12.1 Dev server: `http://127.0.0.1:5173/` returned HTTP 200 at final check and remains running.
- [PASS] 12.1 Production preview: `http://127.0.0.1:4173/` returned HTTP 200 at final check.
- [FAIL] 12.1 Preview pane: exact URL was verified by HTTP response, but an embedded preview pane was not opened/confirmed in this pass.
- [PASS] 12.2 Build: `npm run build` passed; Vite reported existing static/dynamic import chunk warnings for marketplace realms.
- [PASS] 12.2 Copy guard: zero banned matches and no marketing-word warnings.
- [PASS] 12.2 UI guard: no marketplace ellipsis or line-clamp rules.
- [FAIL] 12.2 Lint: no `lint` script is configured in `package.json`.
- [PASS] 12.2 Readability: 31 prose paragraphs on 8 public routes at grade 9 or lower.
- [PASS] 12.2 Targeted browser tests: opening sampler/reduced-motion checks and desktop/Pixel 5 scroll traces pass.
- [PASS] 12.2 `npm run verify`: build, copy guard, UI guard, readability, `qa:v31`, and `qa:blank` all pass. The script does not run lint, opening sampler, axe, or performance trace.
- [PASS] 12.3 Opening screenshots: all 14 V3.2 frames (1440x900 and 390x844 at p=0, .15, .30, .50, .70, .90, 1.0) were regenerated with actual progress asserted and visually inspected. See per-frame notes below.
- [FAIL] 12.3 Full-page visual audit: required screenshots for every section/chapter, 5 viewport widths, expanded accordions, and market listing/detail/drawer long-title states were not all opened and reviewed.
- [PASS] 12.4 Horizontal overflow/descriptor: `qa:v31` passed; descriptor measurements are listed below.
- [PASS] 12.4 Blank-scroll: 390px and 1440px both pass with zero failing ranges.
- [PASS] 12.4 Opening transforms: 0–1.0 sampled in .05 increments; maximum scale is 1.0, mark scale decreases from p=.10 to .40, and handoff is within 4px.
- [FAIL] 12.4 Marketplace long-title and drawer text assertions: the 90-character fixture was not injected or checked.
- [PASS] 12.4 Static copy scan: copy guard returned zero banned matches.
- [FAIL] 12.4 Color/contrast, focus, axe: axe scanned 13 routes at 390px and 1440px (26 scans); 20 pass and 6 fail. `/auth/login` and `/auth/register` have critical `aria-required-children` findings and no H1 at both sizes; `/lp-portal` has a serious color-contrast finding at both sizes. Protected auth/portal code was not modified.
- [PASS] 12.4 Reduced-motion: verified no sticky stage, static lockup, visible headline, and chapter copy.
- [FAIL] 12.4 Authenticated six-tab/signup/login/cart tests: not run; auth/portal boundaries were left untouched.
- [PASS] 12.4 Scroll performance: zero >50ms long tasks at desktop and Pixel 5 4x.
- [FAIL] 12.4 Lighthouse production preview: Performance 76 (target >=85), LCP 3849ms (target <=2500ms), CLS 0.00016 (passes <=0.05), TBT 223ms (target <=200ms). Latest run used `http://127.0.0.1:4173/`; console errors are now zero.
- [FAIL] 12.5 iPhone Safari: not tested on a real device.
- [FAIL] 12.5 Jesko video/reference: no screenshots exist in `docs/reference/jesko/`; no video was watched.
- [FAIL] 12.5 Search Console, escrow provider, and counsel: these remain William's actions. William has now explicitly requested GitHub and Vercel publication; publication status is recorded in the V3.2 report.

## Opening screenshots inspected

Files are in `qa-output/opening/`; each line describes the regenerated V3.2 frame.

- [PASS] `opening-v32-1440x900-p0.00.png`: full centered DG lockup and descriptor on navy.
- [PASS] `opening-v32-1440x900-p0.15.png`: full lockup holds as the contraction begins.
- [PASS] `opening-v32-1440x900-p0.30.png`: lockup has contracted; the first columns pass behind the fading mark.
- [PASS] `opening-v32-1440x900-p0.50.png`: the mark has handed to the header; layered columns continue across the stage.
- [PASS] `opening-v32-1440x900-p0.70.png`: headline fragments arrive among the passing columns.
- [PASS] `opening-v32-1440x900-p0.90.png`: headline and motto are settled and readable.
- [PASS] `opening-v32-1440x900-p1.00.png`: headline and motto hold before release.
- [PASS] `opening-v32-390x844-p0.00.png`: mobile lockup, descriptor, and compact navigation control.
- [PASS] `opening-v32-390x844-p0.15.png`: mobile lockup begins contracting.
- [PASS] `opening-v32-390x844-p0.30.png`: fading lockup transitions to the first mobile column.
- [PASS] `opening-v32-390x844-p0.50.png`: header handoff and moving columns; no atom or decorative line layers.
- [PASS] `opening-v32-390x844-p0.70.png`: three-line mobile headline and motto arrive over the columns.
- [PASS] `opening-v32-390x844-p0.90.png`: headline and motto hold, centered and readable.
- [PASS] `opening-v32-390x844-p1.00.png`: final mobile headline and motto remain visible before release.

## Measurements and decisions

- Opening wrapper: V3.2 uses 220vh desktop / 180vh mobile (1980px at 1440x900; 1519px at 390x844).
- Opening max scale: maximum sampled scale is 1.0; DG mark is non-increasing from p=.10 to .40 and hands off to the header at p=.40.
- Descriptor bounds (left/right; scrollWidth/clientWidth): 320: 20.11/299.88, 280/280; 330: 25.11/304.88, 280/280; 340: 30.11/309.88, 280/280; 350: 35.11/314.88, 280/280; 360: 40.11/319.88, 280/280; 370: 45.11/324.88, 280/280; 380: 50.11/329.88, 280/280; 390: 55.11/334.88, 280/280; 400: 60.11/339.88, 280/280; 410: 61.61/348.38, 287/287; 420: 63.16/356.83, 294/294; 430: 64.63/365.38, 301/301.
- Blank-scroll latest result is zero failing ranges at 390px and 1440px.
- Drawer baseline overflow count was not reliably recorded; current geometry check reports no offenders in tested cases. Long-title fixture remains untested.
- Decisions: no Jesko assets were available; follow the V3.2 specification. No `main`, auth, portal, `/admin`, or Supabase code was changed.
- Prior unauthorized push to `v3`, commit `d456bb61d86e8935cfbbd20ff3e991111f6a4986`, is documented in `BUILD_LOG.md`; this work did not push.
- Blocked by an approval prompt: none.

## Waiting on William

- Save Jesko reference screenshots to `docs/reference/jesko/`.
- Confirm/edit draft public copy; confirm the personal-background statement.
- Counsel review for the story/growth claims, diligence wording, 506(c), Terms of Sale, and Privacy Policy.
- Provide/confirm a licensed escrow provider before any production flag change.
- Provide team bios/photos and the public contact email.
- Provide/confirm DG monogram files if the mark should change.
- Perform a real iPhone Safari check.
- A deployment has now been explicitly requested; publication status is recorded in the V3.2 report.

## Local servers

- `http://127.0.0.1:5173/` — HTTP 200; leave running.
- `http://127.0.0.1:4173/` — HTTP 200 production preview.
