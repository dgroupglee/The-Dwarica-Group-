# The Dwarica Group: V3.6 One-Run Build Delegation

For Codex in the `im` repo (GitHub `dgroupglee/The-Dwarica-Group-`, branch `v3-will`). Put this file in `docs/`, commit it, and read all of it before touching code. Written December 2026. William is not available to answer questions during this run.

## 0. How this run works

This is one run. Don't stop and wait for William. Build everything below in order, push after every milestone, and keep going until `npm run progress` exits 0. The run is finished only when it does, or when the only open rows are the three external ones (B2, G1, S1).

Why this document exists: earlier runs reported "finished" after doing support files (docs, scripts, glossary, handoff notes) while the visible work William asked for was missing: the sky, the 3D pillars, the horizontal slides, and the moving backgrounds. A screenshot that fails to save is not a reason to skip a visible feature. The proof is the Vercel preview of the pushed commit plus the CI artifacts, not a local screenshot.

Milestones, each pushed to `v3-will` as soon as it builds:

1. M1: scene plates and the sky-to-pillars opening (section 3).
2. M2: the dolly through the whole page and the moving backgrounds (section 4).
3. M3: horizontal sections and the deletions (section 5).
4. M4: the core story copy (section 6).
5. M5: verification, CI, preview, report (section 7).

If a usage limit is close, finish the current commit, push it, and rewrite `docs/HANDOFF.md`. A pushed, visible M1 beats a half-built M3.

### Allowed without asking

Editing source, adding dependencies under 100KB gzipped (`sharp` dev dependency, `ffmpeg-static` dev dependency, `gsap`, `@gsap/react`, `lenis`, `framer-motion`), adding scripts, regenerating assets, committing, and pushing `v3-will`, `v3-integration`, and `v3`.

### Never, even if it seems helpful

Pushing or merging to `main`, `vercel --prod`, `git push --force`, `git clean`, deleting a remote branch, touching authentication, `AuthContext`, `ProtectedRoute`, the six portal tabs' logic, `/admin`, or Supabase schema and RLS, printing or committing any secret, committing `.env`, or committing a raw `.gif`. Color-only edits inside protected areas are allowed.

### Questions

Don't ask routine questions. When something is ambiguous, choose the conservative default, write one line in `docs/BUILD_LOG.md`, and continue. Only three rows can be marked blocked: B2 (Dion's branch doesn't exist), G1 (a licensed source clip is missing), and S1 (the scene source images are missing from `assets-source/scenes`). A BLOCKED mark on any other row counts as open. Reopen every row earlier runs marked BLOCKED except those three.

## 1. Setup (first ten minutes)

1. Add `scripts/progress-check.mjs` and `scripts/prepare-scenes.mjs` exactly as given in Appendix A and B. Make one change to the progress script: `const EXTERNAL_OK = new Set(['B2', 'G1', 'S1']);`.
2. Add npm scripts: `"progress": "node scripts/progress-check.mjs BUILD_CHECKLIST.md"` and `"prepare-scenes": "node scripts/prepare-scenes.mjs"`. Install `sharp` as a dev dependency.
3. Append the rows in section 8 to `BUILD_CHECKLIST.md` (unchecked). Keep the existing rows.
4. Check `assets-source/scenes/` for William's 17 `Gemini_Generated_Image_*.jpg` files. If they're missing, mark S1 blocked with `BLOCKED-EXTERNAL: scene images not in repo` and build everything else using flat navy plates so every milestone still ships.
5. Confirm the GitHub repo is private (`gh repo view --json isPrivate` if `gh` exists). If it's public or unknown, don't commit anything under `assets-source/`; note it in `HANDOFF.md`.

## 2. What William wants

- The site opens on a visible navy sky, and the sky comes down to Doric pillars. The pillars keep moving toward the viewer through the whole page, like a 3D walk through a memorial with no roof, and the DG mark stands where the statue would be.
- A moving background clip on every public page and section, graded dark navy, rotating so the same one never repeats back to back.
- The private equity cards, the decision steps, and the exit all run horizontally.
- The "one compounding system" text and the up-and-down heartbeat line are deleted. The flat rectangular pillars are gone.
- The site explains who the firm is and how it grows money: real estate and private equity across HVAC and home services, restaurants, jewelry, healthcare, energy, and more, with advisory and consulting in development.
- Everything stays dark navy.

## 3. M1: scene plates and the sky-to-pillars opening

### 3.1 Prepare the plates

Run `npm run prepare-scenes`. It crops the two contact sheets (the six-frame journey sheet and the four-frame portal sheet) and writes light WebP plates to `public/scenes/` with a `manifest.json`.

Add one step to the script: a final navy duotone so no warm tone remains. After cropping and resizing, convert to grayscale and map luminance through three stops, shadows `#0B1220`, midtones `#1B2B47`, highlights `#5F7BA3`:

```js
const A = [11, 18, 32], B = [27, 43, 71], C = [95, 123, 163];
const mix = (p, q, t) => p.map((v, i) => Math.round(v + (q[i] - v) * t));
const { data, info } = await img.clone().greyscale().raw().toBuffer({ resolveWithObject: true });
const out = Buffer.alloc(info.width * info.height * 3);
for (let i = 0; i < data.length; i++) {
  const t = data[i] / 255;
  const [r, g, b] = t < 0.5 ? mix(A, B, t * 2) : mix(B, C, (t - 0.5) * 2);
  out[i * 3] = r; out[i * 3 + 1] = g; out[i * 3 + 2] = b;
}
img = sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
```

Run `npm run image-guard` on `public/scenes/`. It must pass. Record the plates in `docs/credits.md` (source: William's own Gemini generations).

If you can view images, open each plate and write one line on what it shows in `docs/SCENES.md`. If not, work from the slugs.

### 3.2 The stage

Create `SceneStage`, a `position: fixed; inset: 0; height: 100svh; z-index: 0; contain: strict` layer behind all content. It holds at most three plate `<img>` elements at a time (current, next, and the one being preloaded). Use `srcset` with the 800 and 1600 files, `decoding="async"`, and `fetchpriority="high"` on the first plate only. Content sits above it at `z-index: 10`.

Readability: text blocks sit on a flat navy panel at 72 percent opacity (`rgba(11,18,32,0.72)`), max 1120px wide. Interludes are transparent so the plates show through at full strength.

### 3.3 The opening

First paint: the plate `sky-pillar-tops` (looking up at pillar tops against the sky) fills the screen, with a very slow horizontal cloud drift (`translateX` between -1.5vw and 1.5vw, 60 seconds, transform only). Centered over it: the DG mark, "The Dwarica Group," "Private Equity Holding Company," and below it in Geist Mono "William Dwarica" and "Dion Dwarica." The DG mark also sits large (about 70vmin) at 6 percent opacity behind the lockup. The DG stays whole and centered at every scroll position. Nothing else is on screen, with no scroll prompt and no frame.

The sky comes down to the pillars: over the first 260vh of scroll (220vh on mobile), the sky plate translates up 18vh and scales 1.0 to 1.08 while the next plate (`temple-frame-dusk`, pillars in frame) rises from 18vh below to 0 and fades in. That reads as the camera tilting down from the sky onto the pillars. Then the next plate (`colonnade-low-floor`) takes over for the About slide.

First statement under the lockup once the pillars land: "Own it. Grow it. Pass it on." The About slide follows with the V3.4 About copy and the line "A family firm built to leave something behind."

### 3.4 Engine

GSAP ScrollTrigger drives the stage with one timeline scrubbed over the whole document, initialized inside `requestIdleCallback` after first paint. Lenis smooths wheel scrolling with `syncTouch: false`, so touch stays native and uses the same scroll position. Never call `preventDefault` on wheel or touch. Don't enable `normalizeScroll`. Use `100svh`.

```js
gsap.registerPlugin(ScrollTrigger);
const tl = gsap.timeline({ defaults: { ease: 'none' } });
scenePlan.forEach((s, i) => {
  const el = `.plate-${i}`, len = s.end - s.start;
  tl.fromTo(el, { autoAlpha: 0, scale: 1.0, yPercent: s.enterY ?? 0 },
                { autoAlpha: 1, scale: 1.04, yPercent: 0, duration: len * 0.3 }, s.start)
    .to(el, { scale: 1.12, duration: len * 0.4 }, s.start + len * 0.3)
    .to(el, { autoAlpha: 0, scale: 1.15, duration: len * 0.3 }, s.start + len * 0.7);
});
ScrollTrigger.create({ trigger: document.documentElement, start: 0, end: 'max', scrub: true, animation: tl, invalidateOnRefresh: true });
```

`scenePlan` maps plates to page progress windows measured from the actual section positions on `ScrollTrigger.refresh`. Limits: animate only `transform` and `opacity`, no plate scale above 1.15, no filter, blur, or blend mode on animated elements, and at most six ScrollTriggers alive.

Reduced motion and low power (`hardwareConcurrency <= 4`): show the pillars plate as one static background with no scroll linking.

Don't rebuild the flat rectangular SVG pillars or any DOM pillar rail. The plates replace them.

## 4. M2: the dolly through the whole page and the moving backgrounds

### 4.1 Dolly

The same timeline carries the camera through every section: a fresh plate for each, each pushing in 4 to 15 percent as its section passes and crossfading into the next, so the page feels like one continuous walk forward. Suggested assignment (adjust after viewing the plates, but never repeat a plate in adjacent sections):

- Opening: `sky-pillar-tops` then `temple-frame-dusk`
- About: `colonnade-low-floor`
- Interlude: `temple-base-steps`
- How we make money grow (7 panels): the six `journey-frame-1` to `journey-frame-6` plates, one per panel, then `pillar-ring-dusk`
- How we decide: `navy-corridor-dark`
- Exit (3 panels): `portal-frame-1` to `portal-frame-3`
- What we grow (8 panels): `fog-temple-corner`, `pillar-base-closeup`, `storm-colonnade-steps`, `moonlit-corridor`, `single-pillar-figures`, `guards-corridor`, `banner-fog-corridor`, `riders-in-fog`
- How we lead, Principles, LPs: `looking-up-dark`, `portal-frame-4`, `temple-base-steps` variants
- Team and contact: `navy-corridor-dark`

### 4.2 Moving backgrounds

William supplied four GIFs: procession, knights, crusade, and battle. Codex converted them into navy-graded videos. Keep that pipeline. A clip should appear on every public page and every home section band, graded dark navy, at 22 to 32 percent opacity over the plates, rotating so the same clip never plays in adjacent sections. Public routes: `/` (every band), `/lp-portal`, `/house-view`, and any public landing page. Not the authenticated portal or `/admin`.

Rules:

1. Format is MP4 and WebM, muted, looping, `playsInline`, poster-first, `aria-hidden`, `pointer-events: none`.
2. Mount the `<video>` only when its section is within 1.5 viewports. At most two videos play at once. Pause when out of view. Mobile uses the 640-wide file. Reduced motion shows the plate only.
3. Static vignette overlay for legibility (non-animated).
4. `src/data/backgrounds.js` maps each page and section to a clip. If a clip file is missing, show the plate with no video. Nothing renders broken.
5. Budgets: 1.5MB per desktop clip, 700KB per mobile clip. Re-encode if over.

### 4.3 Where the supplied clips show up

The four supplied clips are copyrighted game and film footage (Total War, Riot, and film clips). Color grading doesn't change that. So they appear in local development and in Vercel preview deployments, and they're stripped from production builds. Everything else is identical, and a licensed clip dropped into the same slot works with no code change.

Implement it like this:

- Keep the source GIFs and the converted clips in `assets-source/clips-supplied/` (never `public/`). This folder is only committed if the repo is private (step 1.5 above).
- `scripts/stage-supplied-clips.mjs` runs as `prebuild` and `predev`. If `process.env.VERCEL_ENV === 'production'` it deletes `public/video/supplied/`. Otherwise it copies the clips there. `public/video/supplied/` is gitignored.
- In `vite.config.js`: `define: { __APP_ENV__: JSON.stringify(process.env.VERCEL_ENV || 'development') }`. In `src/config/features.js`: `export const SUPPLIED_CLIPS_ENABLED = __APP_ENV__ !== 'production';`.
- `BackgroundVideo` order of preference: a licensed clip in `public/video/licensed/` if it exists, then the supplied clip if `SUPPLIED_CLIPS_ENABLED`, then the plate alone. Posters from supplied clips are also excluded from production.
- Add a CI check: run `VERCEL_ENV=production npm run build` and assert `dist/video/supplied/` doesn't exist and no `.gif` anywhere.
- Log this in `docs/BUILD_LOG.md`: supplied clips are preview-only; production needs licensed or original footage.

Licensed footage path: William drops licensed clips into `assets-source/clips-licensed/`, `scripts/bg-video.mjs` (from V3.4 section 6.3) grades them to the same navy duotone and writes `public/video/licensed/`, and `docs/credits.md` gets a row for each (credits guard).

## 5. M3: horizontal sections and the deletions

### 5.1 Horizontal tracks

Build one `HorizontalTrack` component and use it for four sections: "How we make money grow" (7 panels), "How we decide" (5), "Exit" (3), and "What we grow" (8).

Desktop (768px and up): a tall wrapper with a `position: sticky; top: 0; height: 100svh` stage and no `overflow` on any ancestor of the stage. Inside, a flex track of panels, each 70vw wide with the next panel's edge peeking in. GSAP ScrollTrigger maps vertical scroll progress to `x` (`translateX` from 0 to -(trackWidth - viewportWidth)) with `scrub: true`. Wrapper height = `trackWidth - viewportWidth + 100svh`. Hold the first and last panel for 30vh. A small Geist Mono counter ("03 / 07") sits in the stage.

Mobile: no scroll pinning. A native horizontal row with `overflow-x: auto; scroll-snap-type: x mandatory`, panels 85vw wide, snap alignment start, with the same counter. Keyboard arrows move between panels.

Panels are large numeral plus title plus two or three short lines, on a navy panel over the plate. No grid of cards. A thin divider between panels is allowed.

### 5.2 Delete

- The text "One compounding system" and the headline "Six strategies. One compounding system." everywhere.
- The up-and-down heartbeat line: any `<polyline>`, ECG-style `<path>`, or line-chart SVG in the compounding area.
- The flat rectangular pillar rail, `PillarScrollRail.jsx`, the DOM pillar interludes, the pillar colonnade scenes, and the rising-columns compounding scene.
- The vertical stacks for the PE cards, the plain-English cards, and the exit. They're replaced by the tracks.
- The "Six ways to build" accordion. "What we grow" replaces it.
- Any leftover marching-person artwork (already removed), any visible "placeholder," "pending," "counsel," or "TODO" text, and any "Operating Managers" or commission text.

### 5.3 Final page order

1. Opening
2. About
3. Interlude (transparent, with heart line 1)
4. How we make money grow (horizontal)
5. How we decide (horizontal)
6. Exit (horizontal)
7. Interlude (heart line)
8. What we grow (horizontal)
9. How we lead
10. Principles in practice (ScrollChapters with the 40vh hold, and 60vh on the last)
11. Interlude (heart line)
12. For LPs and investors
13. Advisory and consulting (in development), and For business owners
14. Team (names and "Co-Principal" until bios arrive)
15. One direct conversation

Slide counter ("05 / 15"). Navigation: the DG mark and "The Dwarica Group" (mark only below 768px), Strategies (links to What we grow), Vision (About), LP Portal, Login. Marketplace, cart, and escrow stay hidden behind `MARKETPLACE_ENABLED = false`.

## 6. M4: core story copy

Use the V3.4 and V3.3 copy for: About, the heart lines, the PE cards, How we decide, Exit, For LPs, For business owners, How we lead, and the eight Principles. The changes and additions below win where they differ. The banned wording, no-dollar-amounts, no-returns, and plain-English rules all still apply. Nothing may match an 8-word sequence from the PE transcripts (quote guard).

### 6.1 How we make money grow (7 panels)

Headline: "How we make money grow." Subline: "We buy good businesses, make them better, and decide with our partners what comes next."

1. Buy well. "The price we pay shapes everything after it. We hold the line on price."
2. Know the business. "The numbers are the starting point. We study the industry, how cash moves, what the business owes, and the people who run it."
3. Grow what it earns. "Owners measure a business by what it earns: EBITDA for larger companies and SDE for smaller ones. We grow that number by adding customers, tightening costs, and strengthening the team." (`Term`: EBITDA, SDE)
4. Combine like businesses. "In a market with many small players and no clear leader, bringing several together can create a company none of them could be alone. That's called a roll-up. A larger, steadier company is often valued higher than small ones." (`Term`: roll-up)
5. Plan the exit first. "Before we buy, we ask who buys it next and why. If we can't answer, we keep looking."
6. Say it plainly. "Our partners hear how it's going in plain words, the good news and the bad."
7. Aim high. "Our goal is to grow each company we own five to ten times its original size over time. It's a standard we hold ourselves to, not a forecast." (counsel flag; no timeframe, no returns, never say "10x multiple" or "returns")

### 6.2 What we grow (8 panels)

Headline: "What we grow." Subline: "Real estate and operating businesses, from the local trades to the industrial."

1. Commercial real estate. "Commercial buildings, retail centers, and commercial land. We look for strong locations and room to improve."
2. Residential real estate. "Single-family homes, duplexes, and larger residential properties. We look for homes that can be improved and held, or handed to the next owner."
3. HVAC and home services. "Trades with steady local demand and repeat customers. We add systems, sales, and management so the business can grow beyond its founder."
4. Restaurants and hospitality. "Concepts with loyal guests and room to grow. We tighten operations, protect quality, and expand with care."
5. Jewelry and luxury retail. "Stores and sources with trusted reputations. We grow the customer base and the supply behind it."
6. Healthcare and care services. "Practices and providers with steady demand. We strengthen operations and staffing."
7. Automotive and transportation. "Dealers, limousine services, and fleets with reliable cash flow. We improve utilization and service."
8. Energy and industrial. "Industrial and energy businesses where steady operations and sound equipment create lasting value. We study them closely before we commit."

These are sectors we look at. Don't state that any is owned or operating. Don't name pipeline businesses, brokers, or deals.

### 6.3 Advisory and consulting (in development)

Label: "In development." Headline: "Advisory and consulting."

"We're developing two services for owners and operators: consulting to help a business grow, and M&A advisory for owners preparing for what's next. We help owners get ready, find the right next owner, and structure the transaction."

Rules: no fees, no clients, no results, no "we represent," no fundraising, no placement, no secondary-market brokerage, and no naming of any other firm. Advising on transactions or raising capital for a fee can require broker-dealer or adviser registration. Flag for counsel in `BUILD_LOG.md` and keep this wording until counsel clears it.

### 6.4 Why the work matters

Use heart lines 1, 2, 3, and 6 from V3.3 section 8.3 in the interludes. The "Why partner with us" content from V3.2 5.4 isn't needed. The LP slide covers it.

## 7. M5: verification, CI, preview, report

1. Run `npm run build`, `npm run guards`, and `npm run progress`. All must pass or show only B2, G1, and S1 open.
2. Confirm the V3.5 workflow `.github/workflows/qa.yml` exists and runs on the push. Add checks for this run: the scene plates exist in the build, `dist` contains no `.gif`, the production build excludes supplied clips (4.3), no `polyline` or "compounding system" text on public pages, the horizontal tracks exist, and the opening plate is the first image requested. CI uses software WebGL and slow rendering, so judge speed by main-thread long tasks only (zero over 50ms).
3. After the push, wait for the Actions run and read it. Fix failures that are in scope.
4. Find the Vercel preview for the latest `v3-will` commit (the commit status on GitHub, or the Vercel dashboard Deployments page). Report the URL, or the exact deployment name to look for. Check that the Preview environment has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, and note it if not.
5. Update `docs/HANDOFF.md`, `docs/TEAM_LOG.md`, and `docs/BUILD_LOG.md`. Push.
6. Final report in the chat: one line per K row, `[PASS or FAIL] item, evidence`, the CI run URL, the preview URL, the commit hash, and what couldn't be verified (a real iPhone Safari check, counsel review).

## 8. Rows to append to BUILD_CHECKLIST.md

```
- [ ] S1 Scene source images present in assets-source/scenes (only blockable row besides B2 and G1)
- [ ] K1 progress-check and prepare-scenes scripts installed; npm run progress works
- [ ] K2 prepare-scenes run with navy duotone; public/scenes manifest written; image-guard passes
- [ ] K3 SceneStage mounted behind the whole home page, at most 3 plates mounted
- [ ] K4 Opening: sky plate visible at first paint, DG whole and centered, lockup, names, statement
- [ ] K5 Sky comes down to the pillars on scroll (tilt crossfade) at 1440 and 390
- [ ] K6 Plate dolly carries the camera through every section, no repeat in adjacent sections
- [ ] K7 Scale cap 1.15, transform and opacity only, at most 6 ScrollTriggers
- [ ] K8 Touch and wheel use the same scroll progress; no preventDefault; reduced-motion static
- [ ] K9 BackgroundVideo component and backgrounds.js manifest; clip on every public page and home band; no adjacent repeats
- [ ] K10 Supplied clips present in dev and preview, absent from production build (CI proves it)
- [ ] K11 credits.md rows for plates and clips; no raw .gif anywhere
- [ ] K12 HorizontalTrack: How we make money grow (7 panels) horizontal on desktop and mobile
- [ ] K13 HorizontalTrack: How we decide (5 panels)
- [ ] K14 HorizontalTrack: Exit (3 panels)
- [ ] K15 HorizontalTrack: What we grow (8 panels)
- [ ] K16 Deleted: "One compounding system" text, heartbeat line, flat pillar rail and DOM pillar scenes, Six ways accordion
- [ ] K17 About, heart-line interludes, How we lead, Principles, LPs, owners copy in place
- [ ] K18 Advisory and consulting block labeled In development, no fees or fundraising language
- [ ] K19 Copy guard, quote guard, no dollar amounts, no visible placeholder text, no Operating Managers or commission text
- [ ] K20 Marketplace, cart, escrow hidden behind MARKETPLACE_ENABLED=false
- [ ] K21 CI run on the pushed commit read; failures listed or fixed
- [ ] K22 Vercel preview URL for the latest v3-will commit reported
- [ ] K23 Slide counter and final page order as in section 5.3
- [ ] K24 HANDOFF, TEAM_LOG, BUILD_LOG updated and pushed
```

## 9. Waiting on William (don't wait for these)

1. The 17 scene images in `assets-source/scenes/` (push them if the repo is private).
2. Confirm the GitHub repo is private. If it's public, make it private before the supplied clips are committed.
3. In Vercel, confirm Deployment Protection (Vercel Authentication) is on for preview deployments, so the preview-only clips aren't public.
4. GitHub Actions repository variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, and the same two values in Vercel's Preview environment.
5. Licensed or original clips for production, bios and photos, DG monogram files, counsel review of the LP, advisory, exit, and legend copy, and the Dion branch (`origin/v3-dion`).
6. His explicit "approved to deploy" before any production change.

## Appendix A: scripts/progress-check.mjs

```js
// progress-check: prints open checklist rows and exits 1 while any remain.
// Only rows listed in EXTERNAL_OK may be blocked, and only with "BLOCKED-EXTERNAL: reason".
// Anything else marked BLOCKED still counts as OPEN. Visible build work can never be blocked.
import { readFileSync, existsSync } from 'node:fs';
const EXTERNAL_OK = new Set(['B2', 'G1']); // needs Dion's push, or a source clip from the Principal
const file = process.argv[2] || 'BUILD_CHECKLIST.md';
if (!existsSync(file)) { console.error(`progress-check: ${file} not found`); process.exit(2); }
const rows = readFileSync(file, 'utf8').split('\n').filter(l => /^- \[[ xX]\]/.test(l));
const idOf = l => (l.match(/^- \[[ xX]\]\s+([A-Z]\d+)/) || [])[1];
const done = rows.filter(l => /^- \[[xX]\]/.test(l));
const unchecked = rows.filter(l => /^- \[ \]/.test(l));
const blockedOk = unchecked.filter(l => /BLOCKED-EXTERNAL:/.test(l) && EXTERNAL_OK.has(idOf(l)));
const open = unchecked.filter(l => !blockedOk.includes(l));
const misuse = open.filter(l => /BLOCKED/.test(l));
console.log(`progress-check: ${done.length}/${rows.length} done, ${blockedOk.length} externally blocked, ${open.length} open`);
blockedOk.forEach(l => console.log('  EXTERNAL ' + l.slice(6)));
misuse.forEach(l => console.log('  REJECTED BLOCK (buildable work) ' + l.slice(6)));
open.filter(l => !misuse.includes(l)).forEach(l => console.log('  OPEN     ' + l.slice(6)));
process.exit(open.length ? 1 : 0);

```

## Appendix B: scripts/prepare-scenes.mjs

```js
// prepare-scenes: turns the 17 Gemini pillar images into light, web-ready scene assets.
// Usage: node scripts/prepare-scenes.mjs [sourceDir=assets-source/scenes] [outDir=public/scenes]
// Needs:  npm i -D sharp
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const SRC = process.argv[2] || 'assets-source/scenes';
const OUT = process.argv[3] || 'public/scenes';
const P = 'Gemini_Generated_Image_';

// source file -> slug. "sheet" files are contact sheets cropped into frames.
const SCENES = [
  { f: `${P}ou7bafou7bafou7b-3.jpg`, slug: 'sky-pillar-tops' },
  { f: `${P}ou7bafou7bafou7b-2.jpg`, slug: 'temple-base-steps' },
  { f: `${P}ou7bafou7bafou7b.jpg`,   slug: 'colonnade-low-floor' },
  { f: `${P}bf2h4cbf2h4cbf2h.jpg`,   slug: 'journey-sheet', sheet: { cols: 3, rows: 2 } },
  { f: `${P}9swfu29swfu29swf-4.jpg`, slug: 'temple-frame-dusk' },
  { f: `${P}9swfu29swfu29swf-3.jpg`, slug: 'storm-colonnade-steps' },
  { f: `${P}9swfu29swfu29swf-2.jpg`, slug: 'moonlit-corridor', warm: true },
  { f: `${P}9swfu29swfu29swf.jpg`,   slug: 'single-pillar-figures', warm: true },
  { f: `${P}upj7hyupj7hyupj7-3.jpg`, slug: 'pillar-ring-dusk' },
  { f: `${P}upj7hyupj7hyupj7-2.jpg`, slug: 'fog-temple-corner' },
  { f: `${P}upj7hyupj7hyupj7.jpg`,   slug: 'pillar-base-closeup', warm: true },
  { f: `${P}358t4t358t4t358t-3.jpg`, slug: 'riders-in-fog' },
  { f: `${P}358t4t358t4t358t-2.jpg`, slug: 'guards-corridor' },
  { f: `${P}358t4t358t4t358t.jpg`,   slug: 'banner-fog-corridor' },
  { f: `${P}rxtqwarxtqwarxtq.jpg`,   slug: 'navy-corridor-dark' },
  { f: `${P}qnu1bvqnu1bvqnu1.jpg`,   slug: 'looking-up-dark' },
  { f: `${P}8ixfu48ixfu48ixf.jpg`,   slug: 'portal-sheet', sheet: { cols: 2, rows: 2 } },
];

// Find bright gutters between frames, return [start,end) segments of real content.
function segments(means, minLen) {
  const segs = []; let s = null;
  means.forEach((m, i) => {
    const content = m < 238;
    if (content && s === null) s = i;
    if ((!content || i === means.length - 1) && s !== null) {
      const e = content ? i + 1 : i;
      if (e - s >= minLen) segs.push([s, e]);
      s = null;
    }
  });
  return segs;
}

async function frameBoxes(file, cols, rows) {
  const { data, info } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const colMean = Array.from({ length: W }, (_, x) => { let t = 0; for (let y = 0; y < H; y++) t += data[y * W + x]; return t / H; });
  const rowMean = Array.from({ length: H }, (_, y) => { let t = 0; for (let x = 0; x < W; x++) t += data[y * W + x]; return t / W; });
  const cs = segments(colMean, W / (cols * 3)), rs = segments(rowMean, H / (rows * 3));
  if (cs.length !== cols || rs.length !== rows) throw new Error(`${file}: found ${cs.length}x${rs.length} frames, expected ${cols}x${rows}`);
  const boxes = [];
  for (const [t, b] of rs) for (const [l, r] of cs) boxes.push({ left: l + 2, top: t + 2, width: r - l - 4, height: b - t - 4 });
  return boxes;
}

async function emit(input, slug, warm, manifest) {
  const base = typeof input === 'string' ? sharp(input) : sharp(input.buf);
  let img = base.clone();
  if (warm) {
    // Cool warm stone toward slate-navy so no tan or gold reads in the scene.
    const { width, height } = await img.metadata();
    const wash = await sharp({ create: { width, height, channels: 3, background: '#9db3d8' } }).png().toBuffer();
    img = sharp(await img.modulate({ saturation: 0.55 }).png().toBuffer()).composite([{ input: wash, blend: 'multiply' }]);
  }
  const meta = await img.clone().metadata();
  const files = {};
  for (const [tag, w, q] of [['1600', 1600, 72], ['800', 800, 70]]) {
    const name = `${slug}-${tag}.webp`;
    await img.clone().resize({ width: w, withoutEnlargement: true }).webp({ quality: q }).toFile(join(OUT, name));
    files[tag] = name;
  }
  manifest.push({ slug, width: meta.width, height: meta.height, ...files });
  console.log('ok', slug);
}

mkdirSync(OUT, { recursive: true });
const manifest = [];
for (const s of SCENES) {
  const file = join(SRC, s.f);
  if (!existsSync(file)) { console.error('missing', file); process.exitCode = 1; continue; }
  if (s.sheet) {
    const boxes = await frameBoxes(file, s.sheet.cols, s.sheet.rows);
    for (let i = 0; i < boxes.length; i++) {
      const buf = await sharp(file).extract(boxes[i]).png().toBuffer();
      await emit({ buf }, `${s.slug.replace('-sheet', '')}-frame-${i + 1}`, false, manifest);
    }
  } else await emit(file, s.slug, !!s.warm, manifest);
}
writeFileSync(join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2));
console.log(`prepare-scenes: ${manifest.length} scenes written to ${OUT}`);

```

