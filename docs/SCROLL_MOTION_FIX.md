# The Dwarica Group: V3.1 Scroll Motion Fix and Status Correction

For Copilot and Codex in VS Code. This file overrides section 5 (the opening beats) of `DGroup_V3_1_Master_Revision_Delegation.md`. Everything else in that file still applies and is still unfinished unless proven otherwise.

## 0. Status correction, read first

1. The V3.1 work is not finished. Part of the V3.1 delegation was reported as done and was not. William reviewed it and the scroll still explodes outward. Do not describe any part of V3.1 as done, complete, or part N done. Report per item: PASS or FAIL with evidence.
2. The last report skipped checks the delegation required: Lighthouse, the 4x CPU throttled scroll trace, and the axe accessibility scan. Skipped checks count as FAIL until they are run. Run them now.
3. Check `docs/reference/jesko/`. If images exist, read every one. If the folder is missing or empty, log it in `BUILD_LOG.md`, follow this file, and list it under "Waiting on William."
4. The delegation said never push without William. A push to the `v3` branch on GitHub happened anyway. Do not push again. Do not open a PR. Do not touch `main`. Log the push in `BUILD_LOG.md` as a boundary violation, with the commit hash.
5. Work only inside the repo, on branch `v3`. Same hard boundaries as before: no auth, portal, `/admin`, or Supabase changes, no secrets printed, no deploy.

## 1. What William wants

The current opening looks like an explosion. Everything flies outward and gets huge. That is wrong.

The correct motion is the opposite. The Dwarica Group lockup shrinks as the visitor scrolls. It gets smaller and smaller until it is a tiny point, like an atom. Then that point moves down and the next scene arrives, with the layered, flowing movement of the Jesko Jets site. Elements move at different speeds, text slides in layers, smooth and controlled.

Build original work. Do not copy Jesko code, assets, imagery, or copy. Match the feeling only.

## 2. The new opening, beat by beat

Progress `p` runs 0 to 1 across the pinned wrapper. Wrapper height: 220vh desktop, 190vh mobile. Stage: `position: sticky; top: 0; height: 100svh; overflow: clip`. No `overflow` on any ancestor of the sticky stage.

1. `p` 0 to 0.08: hold. Navy field, centered lockup (DG mark, "The Dwarica Group," the descriptor line). Full size as already tightened.
2. `p` 0.08 to 0.50: the collapse. The whole lockup scales down from 1 to about 0.08. The two text lines fade out between `p` 0.20 and 0.38 while the DG mark keeps shrinking toward the center. By `p` 0.50 only a tiny white point (the DG mark at about 8 percent size) remains at screen center.
3. `p` 0.18 to 0.52: the atom. Three thin 1px silver ellipse rings (one inline SVG, rings tilted at different angles) fade in around the shrinking mark and scale down with it. The rings rotate slowly, about 40 to 60 degrees total across the range, using transform only. At `p` 0.50 the rings and the point read as a small atom at screen center, with a lot of calm navy around it.
4. `p` 0.50 to 0.62: settle. The atom holds still for a beat. Rings fade to 0 by 0.62.
5. `p` 0.58 to 0.86: the descent and the arrival. The point travels down about 38vh and fades out as it reaches the lower third. At the same time the next scene rises from below in three layers moving at different speeds: a far layer of faint hairlines (slowest), a mid layer with the small label and the headline fragments, a near layer with two or three thin silver streaks (fastest). The headline "Six strategies. One compounding system." arrives as three fragments sliding in from the sides and from below, each traveling no more than 8vw or 8vh, and settling in the center.
6. `p` 0.86 to 1.0: hold the headline, then the stage releases directly into the next section. The next section's content must start within 20vh of the stage's bottom edge. No spacer, no empty tail.

Tune timing by eye, but keep this order and the direction of motion: shrink inward, then descend, then layered arrival.

## 3. Hard rules

- Nothing grows. During the opening no element may exceed `scale(1.02)`. Anything that scales up is a bug.
- Animate `transform` and `opacity` only. No `filter`, `backdrop-filter`, `box-shadow`, `mix-blend-mode`, `clip-path`, or layout properties. A glow on the atom is not allowed; use opacity and the ring lines.
- Framer Motion `useScroll` with the wrapper as target, `offset: ['start start', 'end end']`, and `useTransform`. No GSAP, no ScrollTrigger, no Three.js.
- Lenis stays: `lerp: 0.1`, `smoothWheel: true`, touch native. Never call `preventDefault` on wheel or touch. Keyboard scrolling must work.
- Real DOM text. H1 is "The Dwarica Group." The final headline is an H2 built from the three fragments. Decorative layers get `aria-hidden="true"`.
- Element budget: at most 16 animated elements on desktop and 8 on mobile.
- `prefers-reduced-motion`: no pinned stage, static lockup, headline fades in once. Low power devices (`navigator.hardwareConcurrency <= 4`): same reduced variant.
- No blank stretches at any scroll position. Every viewport shows visible content.
- Remove the old explosion code entirely: the 2.4x mark scale, the 1.8x word scale, and the old layer definitions. Do not leave them in the bundle commented out.

## 4. Jesko style movement for the sections after the opening

Apply the same layered feeling to every section after the opening, using one-time entrance animations (not scroll-scrubbed) unless the section already uses `ScrollChapters`.

- Large headline lines slide in from alternating sides (24 to 48px) with a 60ms stagger and a fade. They never scale up.
- Small mono labels drift in slightly slower than the headline, so the layers separate.
- Hairlines draw from left to right with `scaleX` from 0 to 1 (transform only).
- In the `ScrollChapters` sections (How we grow, Principles): the active chapter's numeral, headline, and body move at three slightly different speeds as the chapter changes, with a 24px vertical offset and crossfade. Hold each chapter at full opacity for at least 40vh of scroll.
- Everything stays readable. At no scroll position is text mid-fade at less than 90 percent opacity for longer than about 15vh of scroll.

## 5. Proof required before anything is called fixed

Create `tests/opening-motion.spec.ts` and run it at 1440x900 and 390x844.

1. Transform sampler: step progress through 0, 0.05, 0.1, ... 1.0. At each step record the computed scale of every animated element. Assert the maximum is 1.02 or less. Assert the lockup's DG mark scale at `p` 0.5 is 0.12 or less. Print the full list of values.
2. Direction check: assert the DG mark's scale is strictly non-increasing from `p` 0.08 to 0.50.
3. Screenshots at `p` = 0, 0.15, 0.3, 0.5, 0.65, 0.8, 1.0 for both sizes, saved to `qa-output/opening/`. Open and look at every image. In the report, write one line per image saying what it shows. The atom frame at 0.5 must show a tiny mark with thin rings and mostly empty navy. If it shows anything large, it fails.
4. Blank-scroll detector from the V3.1 delegation, run across the whole page at 390 and 1440. Report the Y ranges of any failure.
5. Long tasks: Playwright trace of a scripted scroll through the opening and the full page at 1440 and at a Pixel 5 profile with 4x CPU throttling. Zero long tasks over 50ms.
6. Lighthouse on the production preview (`npm run build && npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`): Performance 85 or higher, LCP 2.5s or under, CLS 0.05 or under, TBT 200ms or under.
7. axe-core on every public route: zero serious or critical issues.
8. Reduced-motion run: no pinned stage, all content visible.
9. Descriptor fit: "PRIVATE EQUITY HOLDING COMPANY" fully visible with 16px clear on each side at every width from 320 to 430.
10. `npm run verify` (build, copy-guard, ui-guard, lint, Playwright) passes.

## 6. Reporting rules

- Re-open `DGroup_V3_1_Master_Revision_Delegation.md` and go through every numbered requirement in sections 4 to 12. For each, write `[PASS or FAIL] item, evidence` in `docs/V3_1_REPORT.md`. Items never verified are FAIL.
- Do not summarize with phrases like "part 1 is done." List items.
- Keep the dev server running on `http://127.0.0.1:5173/` in its own terminal and confirm it answers with a 200 before reporting.
- When the opening frames are saved, report the folder path in plain words.
- If something fails after three honest attempts, say so, leave it FAIL, and move on. Do not work around a failure silently.

## 7. Waiting on William

- Jesko screenshots saved into `docs/reference/jesko/`.
- Counsel review of the story and growth wording.
- An escrow provider before the production escrow flag.
- Team bios and photos.
- The public contact email.
- An iPhone Safari check.
- The decision on whether to open a PR and deploy.
