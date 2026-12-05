# The Dwarica Group: V3.4 Pillars, Sky, Private Equity, and Sync Delegations

For Codex (and Copilot if it's still running) in the `im` repo. Used by William and Dion. Written December 2026. Put this file in `docs/` and read it fully before touching code. Length is intentional. Every section has a purpose.

## 0. Read this first

### 0.1 What this document is

This is the next build instruction after V3.3. It does five things, in this order:

1. Saves and syncs all existing work to GitHub so nothing is lost when the tool changes (section 1).
2. Rebuilds the opening as a sky-to-land scene with the DG mark anchored and real, roof-free Doric pillars (sections 3 and 4).
3. Adds pillars across the whole site as the main scroll device (section 5).
4. Puts moving video backgrounds behind sections, matched to the navy look (section 6).
5. Rewrites the private equity, exit, LP, GP, About, Leaders, and Principles content in plain, convincing language (sections 7 to 9).

It also removes the marketplace from the home page for now (section 2.4).

### 0.2 Precedence

Where this file conflicts with earlier documents, this file wins on: the opening, the pillar system, backgrounds, page order, and all copy named in sections 7 to 9. Everything else from the V3, V3.1, V3.2, and V3.3 documents still applies: palette, fonts, banned wording, hard boundaries, guards, budgets, and the PASS or FAIL report format.

V3.2 section 3 (shrink to header, flat colonnade) and V3.2 section 4.4 (four pillars in About) are replaced by sections 3 to 5 here. The flat column symbol from V3.2 is retired. William said the pillars looked fake. Section 4 defines a better one.

### 0.3 Working mode

Don't ask routine questions. Decide, write a one-line entry in `docs/BUILD_LOG.md`, continue. Stop only for something only William can supply (section 14), a destructive action, or a failed gate you can't fix after three honest attempts.

Usage is limited. Work in tiers (section 12). Run targeted tests per change. Run `npm run verify` only at tier boundaries. Run Lighthouse twice at most. If the client warns about quota, finish the current commit, push it (section 1), and write `docs/HANDOFF.md`.

### 0.4 Boundaries

- Don't change authentication, `AuthContext`, `ProtectedRoute`, session persistence, the six portal tabs and their data code, `/admin`, or Supabase schema and RLS.
- Never print a secret. Never commit `.env`. The service-role key never gets a `VITE_` prefix.
- No production deploy. No push to `main`. No merging.
- Push is now authorized, with limits: you may push the branches `v3` and `v3-will` to `origin`, and nothing else (section 1.5).
- Never copy a file from `docs/reference/` into `public/`, `src/`, or the build.

## 1. GitHub sync and handoff (do this first)

Why: Copilot is nearly out of usage, the work moves to Codex, and Dion works from another computer. If it's not on GitHub, he can't see it.

### 1.1 Repo hygiene before the first push

Copilot's last report found whitespace issues in tracked `node_modules/vite` files, which means build and dependency folders are tracked in git. Fix that first, in its own commit:

1. Confirm `.gitignore` contains: `node_modules`, `dist`, `qa-output`, `outputs`, `work`, `.env`, `.env.*` (but not `.env.example`), `*.log`, `.DS_Store`, and `docs/reference/` if the repo is public (see 1.2).
2. Untrack without deleting from disk: `git rm -r --cached --ignore-unmatch node_modules dist qa-output outputs work`. Never use `rm` or `git clean`.
3. Confirm `.env` is untracked: `git ls-files .env` must print nothing. If it prints the file, stop and tell William. A key in history must be rotated.
4. Run `git count-objects -vH` and report the repo size. If history already contains `node_modules` and the pack is huge, report it. Don't rewrite history without William.
5. Commit: `Stop tracking dependencies and build output`.

### 1.2 Private reference files

William's PE.txt and PE2.txt are lecture transcripts. They should live in `docs/reference/` so the agent can read them. Check whether the GitHub repo is private (`gh repo view --json isPrivate` if `gh` is installed, otherwise ask William to confirm in the repo's Settings). If it's private, commit them. If it's public or unknown, add `docs/reference/` to `.gitignore` and tell William to share them with Dion directly. The same applies to the motion reference GIFs.

### 1.3 Make every agent follow the same rules

Create two short files and keep them in sync:

- `AGENTS.md` at the repo root, read by Codex.
- `.github/copilot-instructions.md`, read by Copilot.

Each contains: the boundaries from 0.4, the list of current documents in `docs/` in precedence order (V3.4 first, then V3.3, V3.2, V3.1, V3), the commands (`npm run dev`, `npm run verify`, the guards), the branch rules in 1.4, and the sentence "Report PASS or FAIL with evidence. A passing build alone is never proof."

### 1.4 Branches

- `v3` is the shared baseline. Push the current `v3` once so Dion has it.
- William's agent works on `v3-will`, created from `v3`. Dion's work lives on `v3-dion`, created from `v3`.
- Neither of you edits the same file at the same time. Ownership: William owns the home page, scroll engine, pillars, backgrounds, and copy. Dion owns `/market` and its components, the cart drawer, and mobile fixes for them. If a shared file needs a change (`App.jsx`, `Navigation.jsx`, `index.css`, `package.json`), add a line to `docs/TEAM_LOG.md` first and keep the edit small.
- Merging into `v3` is William's decision, done in the GitHub web UI. The agent never merges.

### 1.5 Push routine

After every tier and at least every two hours of work:

1. `git status`. Make sure no secret and no file from `docs/reference/` is staged (if it's ignored).
2. Run `npm run build` and `npm run copy-guard`. Both must pass.
3. Scan the staged diff for secrets: `git diff --cached | grep -iE 'service_role|SUPABASE_SERVICE|eyJ[A-Za-z0-9_-]{20,}|sk-[A-Za-z0-9]{20,}'`. Any match blocks the push.
4. Commit with a clear message. Push: `git push -u origin v3-will`.
5. Append a line to `docs/TEAM_LOG.md`: date, branch, commit hash, one line on what changed, which files, and what's next.

### 1.6 Handoff note

`docs/HANDOFF.md` is rewritten at each push. It lists: what's committed and pushed, what's half-done (file and line), the exact commands to resume, the dev server command and port, which guards currently fail, and what's waiting on William or Dion. Another agent should be able to resume from this file alone.

### 1.7 What Dion does

Document this at the top of `docs/TEAM_LOG.md`, in plain steps: `git fetch`, `git checkout v3-will` to see William's latest build, `npm install`, `npm run dev`. To work: `git checkout -b v3-dion origin/v3` and push `v3-dion`. To bring in William's latest: `git merge origin/v3-will` into his branch and resolve conflicts.

## 2. Decisions that differ from what William asked, and why

Log each of these in `docs/BUILD_LOG.md`. William has been told. The reasons matter, so don't reverse them.

2. Stronger Execution Rules for the Sky-to-Land Stage & Moving Backgrounds
To make sure the agent builds the motion system cleanly without looking like cheap templates or disconnected GIFs:
Single Scroll Engine (Lenis + GSAP ScrollTrigger): Keep syncTouch: false, 100svh, and ignoreMobileResize: true so desktop wheel and mobile swipe scrub the exact same timeline without fighting native touch.
Sky-to-Land + Returning D + Roof-Free Pillars: Keep the sky lifting as the ground/platform rises, the D parting slightly and returning cleanly into DG, and tall Doric columns with cylindrical shading and fluting—with zero roof, lintel, or pediment across the top.
Seamless Dark Navy / Obsidian Motion: Keep reference GIFs in docs/reference/motion/ for motion study, and drive live backgrounds with navy-graded MP4/WebM clips (and posters until clips are loaded) under dark navy/obsidian vignette overlays so movement blends into the scene instead of looking pasted on.
Clean Page Order & Guardrails: Drop any standalone Leaders slide from the section order and screenshot list, remove any "In development" / placeholder tags from the site, and keep MARKETPLACE_ENABLED = false on the home page while leaving /market intact.
3. Why Advising Other GPs & Funds Fits Your Next Stage
You don't have to stop at being the GP on your own acquisitions. Once you've got deal sourcing, underwriting, and structuring down, advising other GPs, emerging funds, and family or operating groups gives you a second lever: you get closer to more deal flow, see how different sponsors structure and position opportunities, and help match good assets with motivated buyers or partners—without needing to wait years on a single exit to build leverage across the market.
DGroup_V3_4_Pillars_Sky_PE_Sync_Delegation.md
Want to tighten any of those exact lines for About, For LPs, Exit, or For GPs and Advising next, or move straight to wiring them into your build doc?

### 2.1 Moving backgrounds are video, not the supplied GIFs

The four GIFs William supplied are Total War and Riot game clips and film footage. They're copyrighted, 220 to 632 pixels wide, watermarked, and in red and white heraldry. Using them as full-screen backgrounds on a commercial site invites copyright claims and would look blurry. They stay in `docs/reference/motion/` as motion references. Backgrounds are navy-graded MP4 and WebM videos from licensed or original footage (section 6). GIF is also the wrong format: one of them is 6MB for a 632-pixel clip.

### 2.2 No verbatim lines from the PE.txt and PE2.txt lectures in public copy

Two reasons. The lectures are someone else's words, and copying sentences into the site under DGroup's name is a copyright and attribution problem. Worse, they describe how the lecturer's firm operates Use the core operating, valuation, diligence, LP, exit, and advisory principles from docs/reference/PE.txt and docs/reference/PE2.txt directly in DGroup's public copy—rephrased into clean, institutional operator language that fits DGroup's deal structures without triggering attribution issues or contradicting how we structure acquisitions. Do not block these concepts from appearing on the site, and retire scripts/quote-guard.mjs so rephrased principles from the transcripts can be integrated cleanly across About, Private Equity, How We Decide, Exit, For LPs, and For GPs and Advising. Still keep dollar figures, specific deal examples, and absolute "zero debt" claims out of public copy.. Saying the same thing as DGroup's own practice would be a claim DGroup can't back, because DGroup's own acquisition structures include seller financing, which is debt. The site must never imply the firm uses no debt.

So the copy in section 7 carries the ideas from the lectures in DGroup's own plain words: price discipline, deep diligence, building a bigger business, consolidation, exit planning, LP and secondary realities, and advising. Enforce it with `scripts/quote-guard.mjs` (section 11). If William later identifies the speaker and gets permission, a short attributed quote can be added.

### 2.3 No dollar amounts, ranges, or example deals on the site

William confirmed this. Don't mention $500K, $1M, $5M, the oil rig, or any valuation. The `$` guard from V3.3 stays.

### 2.4 Marketplace comes off the home page, not out of the codebase

Remove the marketplace preview slide, the escrow slide, the "Marketplace" nav button, and the cart icon from the home page and header. Keep `/market` routes, components, and the cart drawer intact. Hide them behind one flag, `MARKETPLACE_ENABLED = false` in `src/config/features.js`, so Dion can turn them on in his branch. Don't delete marketplace code. Dion owns marketplace and mobile fixes.

### 2.5 GSAP is allowed, in a bounded way

GSAP was removed because several scroll-scrubbed timelines made the site lag. GSAP and ScrollTrigger are now free to use, and they're good at 3D camera-style sequences, so William wants them back. The rule: GSAP drives the opening, the pillar interludes, and the two pillar scenes. Framer Motion and CSS handle everything else (reveals, accordion, hover). One engine per element, never both. At most six ScrollTriggers alive at once. Any timeline that causes a long task over 50ms gets simplified or reverted to a one-time reveal (section 3.4).

### 2.6 Pillars: better code art now, rendered assets later

Real pillars come from good shading, correct proportions, and depth. Section 4 builds a Doric column in SVG with cylindrical shading, fluting, and entasis. If William or Dion supply pre-rendered column images from Blender or a licensed source, the same slots take them (section 4.5).

## 3. The opening: sky to land, DG anchored, pillars descend

### 3.1 What the visitor sees

Scene at scroll 0: an open navy sky. The DG monogram sits large and soft in the middle of the background as a watermark. Over it, centered, the lockup: the DG mark, "The Dwarica Group," and "Private Equity Holding Company." Below it, in Geist Mono, "William Dwarica" and "Dion Dwarica," then a thin gap, then nothing else. No scroll prompt, no frame, no lines.

Scroll: the sky lifts, a stepped stone platform rises into the lower third of the screen, and Doric pillars descend from above to stand on it, with no roof, no lintel, and no pediment. The camera pushes between the pillars. The D separates slightly to the left like a gate parting, then returns to the G so the monogram is whole again. The motto appears. The scene ends on the first content slide and releases into normal scrolling.

### 3.2 Beats

`p` is scroll progress through the wrapper. Wrapper height: 260vh desktop, 220vh mobile. A sticky stage of `100svh` holds the scene. No `overflow` on any ancestor of the stage.

1. `p` 0 to 0.10: hold. Sky, watermark DG, lockup, names.
2. `p` 0.10 to 0.35: the sky and the parting. The sky layer moves up 12 percent. The platform rises from 30 percent below the frame to its resting position. The D slides left by up to 6vw and the lockup text fades to 0.
3. `p` 0.25 to 0.60: the pillars descend. Near pillars (two, at the edges, 100 percent opacity) translate from -30vh to 0 and scale from 1.0 to 1.15. Mid pillars (two) translate from -22vh to 0. Far pillars (four, 45 percent opacity) translate from -14vh to 0. Each depth moves at its own speed.
4. `p` 0.35 to 0.50: the D returns. The D slides back to 0 offset and the DG is whole by `p` 0.50. At every progress value from 0.50 on, the D and G sit at their designed spacing.
5. `p` 0.55 to 0.85: the arrival. The pillars part by translating outward on X (near ±10vw, mid ±6vw, far ±3vw), opening a center aisle. The first statement fades in at center: "Own it. Grow it. Pass it on." Below it, the Geist Mono label "Private equity holding company."
6. `p` 0.85 to 1.0: hold, then release into the About slide. The About content starts within 20vh of the stage's bottom edge.

Hard limits: nothing scales above 1.25 (near pillars use 1.15 at most), nothing is thinner than 3px and animated, no blank frames at any `p`, and the lockup text is always readable until it fades.

### 3.3 Scroll and touch parity

All motion reads one source of truth: scroll position. Don't write separate wheel and touch handlers. Lenis smooths wheel scrolling. Touch stays native (`syncTouch: false`). ScrollTrigger reads the same scroll position, so swiping gives the same progression as the wheel. Never call `preventDefault` on wheel or touch. Don't enable `ScrollTrigger.normalizeScroll`, since it intercepts touch. Use `100svh` and `ScrollTrigger.config({ ignoreMobileResize: true })` so mobile browser toolbars don't cause jumps.

### 3.4 Scroll engine and the opening timeline

Create `src/utils/scrollEngine.js`. Initialize it once, inside `requestIdleCallback`, after first paint, so it doesn't hurt LCP.

```js
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

let lenis;
export function initScrollEngine() {
  if (lenis) return lenis;
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}
export const getLenis = () => lenis;
```

The opening component uses `useGSAP` from `@gsap/react` so GSAP cleans up with React. Build one timeline with `scrub: true` (Lenis already smooths, so extra scrub smoothing would double it):

```jsx
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Opening() {
  const wrap = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        full: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        lite: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (ctx) => {
        const { full, lite } = ctx.conditions;
        if (!full && !lite) return; // reduced: static composition via CSS

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: wrap.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to('.sky', { yPercent: -12 }, 0.10)
          .fromTo('.platform', { yPercent: 30 }, { yPercent: 0 }, 0.10)
          .to('.lockup-text', { autoAlpha: 0 }, 0.12)
          .to('.mono-d', { xPercent: full ? -60 : -35 }, 0.10)
          .to('.mono-d', { xPercent: 0 }, 0.35)
          .fromTo('.pillar-near', { yPercent: -30, scale: 1 }, { yPercent: 0, scale: 1.15 }, 0.25)
          .fromTo('.pillar-mid',  { yPercent: -22 }, { yPercent: 0 }, 0.25)
          .fromTo('.pillar-far',  { yPercent: -14 }, { yPercent: 0 }, 0.25)
          .to('.pillar-near-l', { xPercent: -40 }, 0.55)
          .to('.pillar-near-r', { xPercent: 40 }, 0.55)
          .to('.pillar-mid-l',  { xPercent: -25 }, 0.55)
          .to('.pillar-mid-r',  { xPercent: 25 }, 0.55)
          .fromTo('.motto', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0 }, 0.60);
      }
    );
    return () => mm.revert();
  }, { scope: wrap });

  return (/* sticky stage with sky, watermark DG, platform, pillars, lockup, names, motto */);
}
```

Values are starting points. Tune by eye within the limits in 3.2. The layers are real DOM elements (the pillar SVGs, the sky, the platform), and GSAP animates only `transform` and `opacity` (`xPercent`, `yPercent`, `scale`, `autoAlpha`). No filter, blur, shadow, or blend mode on animated elements.

### 3.5 Sky

The sky must look like sky without blobs. Default: a vertical flat gradient from `--navy-950` at the top to `--navy-900` at the horizon, plus one layer of very slow cloud footage if William supplies licensed clip (section 6). Don't draw clouds with blurred radial gradients. Until footage exists, ship the plain gradient with a faint static grain.

The DG watermark: the DG monogram at about 70vmin, centered, 5 to 7 percent opacity, behind the pillars. Static.

### 3.6 Reduced motion and low power

No pinned stage. Show the finished composition (pillars standing, DG whole, motto visible) as one static screen, then the About slide. The same fallback for `hardwareConcurrency <= 4` and any failed throttled trace.

### 3.7 Proof

Update `tests/opening-motion.spec.ts`: at 1440x900 and 390x844, jump to 21 progress points (use `lenis.scrollTo(y, { immediate: true })` and wait one frame) and record computed transforms. Assert: max scale 1.15 for pillars and 1.02 for anything else, the D and G gap equals the designed gap at `p` 0 and from 0.50 on, no element above the pillar tops spans across the pillars (no roof: check for any `.lintel`, `.pediment`, or full-width element at the pillar-top Y), zero animated elements thinner than 3px, and the blank-scroll detector passes. Add a touch test using CDP `Input.synthesizeScrollGesture` with `gestureSourceType: 'touch'` to swipe through the opening, and assert the progression matches the wheel test within a tolerance. Run the throttled trace: zero long tasks over 50ms. Save screenshots at `p` = 0, 0.15, 0.3, 0.45, 0.6, 0.8, 1.0 at both sizes. Open each one and write one line on whether the pillars read as real columns and whether the sky reads as sky.

## 4. The Doric pillar

### 4.1 Reference

The Lincoln Memorial uses Doric columns. Doric columns have no base: the shaft stands directly on the platform. They have a plain capital (a square slab on a curved cushion), a shaft with about twenty shallow vertical flutes, and a gentle swelling in the shaft called entasis. Those four features are what make a column look real. Ours has no roof above them.

### 4.2 Construction rules

- Proportion: a shaft about 6 to 7 times its width in height. Tall and slender reads grand. Short and wide reads like a stump.
- Shading: cylindrical. Light across the width in a horizontal gradient: dark edge, mid, highlight, mid, dark edge. This single technique gives it volume.
- Flutes: nine visible flutes on the front, each a very soft darker band, not a stroke. They're part of the object and don't count as decorative lines.
- Colors: from the navy palette only. Highlight no brighter than `#5F7BA3`, darkest `#091120`. No pure black, no gold, no warm tone.
- Gradient exception: columns may use their own cylindrical shading gradient. This is the one sanctioned gradient use beyond the static vignette in section 6. Don't add glows or drop shadows.
- Depth: three tiers. Near pillars are largest, most saturated, and faster. Far pillars are smaller, 45 percent opacity, and slower. Opacity and size do the depth work.

### 4.3 Starting artwork

An SVG symbol, `viewBox="0 0 120 640"`. Refine it by eye.

```svg
<symbol id="doric" viewBox="0 0 120 640">
  <defs>
    <linearGradient id="shaft" x1="0" x2="1" y1="0" y2="0">
      <stop offset="0"    stop-color="#091120"/>
      <stop offset="0.20" stop-color="#22385A"/>
      <stop offset="0.45" stop-color="#46628F"/>
      <stop offset="0.70" stop-color="#2A4166"/>
      <stop offset="1"    stop-color="#091120"/>
    </linearGradient>
    <linearGradient id="flute" x1="0" x2="1">
      <stop offset="0"  stop-color="#0B1220" stop-opacity="0.55"/>
      <stop offset="0.5" stop-color="#0B1220" stop-opacity="0"/>
      <stop offset="1"  stop-color="#0B1220" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <!-- abacus (square slab) -->
  <rect x="6" y="8" width="108" height="18" fill="url(#shaft)"/>
  <!-- echinus (curved cushion) -->
  <path d="M16 26 H104 L96 56 H24 Z" fill="url(#shaft)"/>
  <!-- shaft with entasis -->
  <path d="M22 56 H98 C100 200 102 420 96 618 H24 C18 420 20 200 22 56 Z" fill="url(#shaft)"/>
  <!-- flutes -->
  <g fill="url(#flute)">
    <rect x="26" y="60" width="6" height="554"/><rect x="34" y="60" width="6" height="554"/>
    <rect x="42" y="60" width="6" height="554"/><rect x="50" y="60" width="6" height="554"/>
    <rect x="58" y="60" width="6" height="554"/><rect x="66" y="60" width="6" height="554"/>
    <rect x="74" y="60" width="6" height="554"/><rect x="82" y="60" width="6" height="554"/>
    <rect x="90" y="60" width="6" height="554"/>
  </g>
</symbol>
```

Platform (stylobate): three stacked rectangles in `--navy-900`, each wider than the last, with a lighter top edge, at the bottom of the stage.

### 4.4 Review rule

Open the screenshots. If the columns read as flat bars, simplify, add contrast to the shading, or taper them. Don't ship flat rectangles. Log the iteration count. If three attempts still look weak, mark it FAIL and wait for rendered assets (4.5).

### 4.5 Upgrade slot: rendered or licensed columns

Create `src/data/pillars.js` mapping each pillar tier to either the SVG symbol or an image file in `public/motif/pillars/` (`doric-near.webp`, `doric-mid.webp`, `doric-far.webp`, transparent, navy-graded, under 120KB each). If a file exists, use it, and otherwise use the SVG. For William and Dion: a Blender render of a Doric column under a cool top light, with a matte stone material and a transparent background, is the highest-quality option. Licensed 3D or photographic columns are fine too. Run them through `scripts/duotone.mjs` (V3.3) and record them in `docs/credits.md`.

## 5. Pillars across the whole site

Pillars are the scroll device. They show up in five places, always roof-free, always navy.

### 5.1 Passing-column interludes

Between major slides, a 100vh band where columns slide past the viewer. Three depth layers, two columns each (one near, one mid, one far per side), moving vertically at different rates relative to scroll (near fastest, far slowest) with the same scale and opacity caps as section 3. A heart line (V3.3 section 8.3) sits centered and always readable. Place them: after About, after Exit, before For LPs, and before Team. GSAP ScrollTrigger drives each, active only while in view. Mobile: one pillar per side, `translateY` only.

### 5.2 The strategy colonnade (Six ways to build)

Six Doric columns stand in a row in a pinned stage. As the visitor scrolls, the active column rises and brightens (opacity 1) and the others dim to 0.45. A text panel to the side shows that strategy's content. Strategies, in V3.2 order: Commercial Real Estate, Residential Real Estate, Private Equity and Acquisitions, Watches and Fine Jewelry, Capital Markets, Luxury Automotive. Hold each at full brightness for at least 40vh of scroll. Mobile: one column icon with a vertical list, no pinning.

Copy stays as written in V3.2 section 5 and 5.4. Real estate leads with "real estate," never "real assets."

### 5.3 The compounding colonnade (How capital compounds)

Keep the velocity William liked. Six columns in a row start at equal height and rise as the visitor scrolls, each taller than the last, with staggered spring-like easing (`power3.out`), so growth reads as momentum. Labels at the base in Geist Mono: Buy, Combine, Grow, Reinvest, Hold, Decide what's next. Caption: "Illustrative concept only. Not a projection." No numbers, no axes. This replaces the marching-flags scene, which William said shows nothing.

### 5.4 Strategy and standard slides

The Leaders slide (section 8.2) uses a single standing column as its visual anchor, large, on the left, with the five statements on the right.

### 5.5 Footer

A static band of far-tier columns along the bottom of the footer, low contrast.

Budget: at most 8 animated pillar elements per scene on desktop and 4 on mobile. Only one pillar scene is active at a time. Remove any pillar scene that fails the trace.

## 6. Moving backgrounds

### 6.1 Format and look

MP4 and WebM videos, muted, looping, with a poster image. No GIF anywhere in `public/` or the build. All clips are graded to the navy duotone (shadows `#0B1220`, highlights no brighter than `#5F7BA3`), run at 25 to 35 percent opacity behind content, and sit under a static vignette overlay for legibility (a fixed, non-animated overlay). The point is atmosphere. If a visitor notices "a video," the grade is too bright.

### 6.2 Sourcing

William and Dion supply the footage, from sources with a commercial license: stock sites whose license allows commercial use (check each clip's page), a paid stock library, or original footage. Keep a row for each in `docs/credits.md` (filename, source, license, URL, who verified). Suggested clip themes, so the site doesn't repeat the same loop: drifting clouds (sky), distant formations or silhouettes in motion, fog or mist, slow sunlit stone or architecture, flowing water or cloth for the exit slide. Avoid clips with recognizable faces, logos, watermarks, or modern vehicles.

### 6.3 Pipeline

Write `scripts/bg-video.mjs` using `ffmpeg-static` (dev dependency, no global installs). It takes a source video and writes desktop and mobile versions plus a poster. Starting commands:

```
ffmpeg -i in.mp4 -an \
  -vf "scale=1280:-2,fps=24,format=gray,format=rgb24,lutrgb=r='11+val*0.329':g='18+val*0.412':b='32+val*0.514'" \
  -c:v libx264 -crf 30 -preset slow -pix_fmt yuv420p -movflags +faststart out-1280.mp4

ffmpeg -i in.mp4 -an -vf "scale=1280:-2,fps=24,format=gray,format=rgb24,lutrgb=r='11+val*0.329':g='18+val*0.412':b='32+val*0.514'" \
  -c:v libvpx-vp9 -crf 36 -b:v 0 out-1280.webm

ffmpeg -i in.mp4 -an -vf "scale=640:-2,fps=20,format=gray,format=rgb24,lutrgb=r='11+val*0.329':g='18+val*0.412':b='32+val*0.514'" \
  -c:v libx264 -crf 32 -pix_fmt yuv420p -movflags +faststart out-640.mp4

ffmpeg -i out-1280.mp4 -frames:v 1 poster.webp
```

The `lutrgb` expressions map luminance onto the navy range: output R = 11 + 0.329 times gray, G = 18 + 0.412 times gray, B = 32 + 0.514 times gray, which lands highlights at `#5F7BA3`. Clips should be 8 to 14 seconds. For a seamless loop, crossfade the last second into the first with `xfade`, or pick footage that already loops.

Budgets: at most 1.5MB per desktop clip and 700KB per mobile clip.

### 6.4 Component and manifest

`src/data/backgrounds.js` maps section ids to a clip, poster, opacity, and a `tone` (`navy`, `deep`). Adjacent sections must use different clips. `<BackgroundVideo>` behaviors:

- Renders the poster as an `<img>` first. Mounts the `<video>` only when the section is within 1.5 viewports (IntersectionObserver) and `prefers-reduced-motion` is off.
- `muted`, `loop`, `playsInline`, `preload="metadata"`, `aria-hidden="true"`, `pointer-events: none`.
- Pauses when out of view. At most two videos play at once site-wide.
- Mobile: uses the 640 file, or just the poster on low power devices.
- If a clip file is missing, show the poster color (flat `--navy-900`). Nothing breaks.

```jsx
// sketch
export default function BackgroundVideo({ clip, opacity = 0.3 }) {
  const box = useRef(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: '150% 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <div ref={box} aria-hidden="true" className="bg-video" style={{ opacity }}>
      <img src={clip.poster} alt="" loading="lazy" decoding="async" />
      {near && !reduce && (
        <video muted loop playsInline autoPlay preload="metadata" poster={clip.poster}>
          <source src={clip.webm} type="video/webm" />
          <source src={clip.mp4} type="video/mp4" />
        </video>
      )}
      <div className="bg-video__vignette" />
    </div>
  );
}
```

Guards: fail the build if any `.gif` is in `public/` or `dist/`, if a clip lacks a credits row, or if a poster fails the palette guard (V3.3).

## 7. Private equity content

### 7.1 Voice

William wants the site to sound like a real private equity operator and to hit LPs and GPs. The writing is plain and specific, without jargon walls and without filler. Each term appears with a tap-to-define popover (`Term`, V3.2). Don't use any sentence of eight or more words that appears in `docs/reference/PE.txt` or `PE2.txt` (the quote guard enforces this). Don't use "financial engineering," "overleveraged," "no leverage," or any claim about debt levels.

### 7.2 About (rewrite)

Headline: "A family firm built to leave something behind."

Body:

"The Dwarica Group began with two brothers and a plain idea: own real things and grow them for a long time. That means private equity, real estate, and the businesses and properties we're building toward.

We buy carefully. We learn a business before we change it. We put strong people in charge, and we decide how an investment ends before we begin it.

Some of what we build will help put families in homes. Some will become companies another owner is proud to take over. All of it is meant to outlast us."

Bios for William and Dion are William's to supply (section 14). Until then, the Team slide shows names and "Co-Principal" only.

### 7.3 Private equity, in plain English (its own slide, with the one flashcard deck)

This is the single `FlashDeck` on the site. Swipe, arrow keys, and buttons. Six cards, one idea each. Headline: "Private equity, in plain English." Subline: "We buy good businesses, make them better, and hand them to the next owner at the right time."

1. Buy well. "The price we pay shapes everything after it. Overpay, and you can own a good business for years and still be let down. We hold the line on price."
2. Know the business. "The numbers are the starting point. We study the industry, how cash really moves, what the business owes, and the people who run it."
3. Build it bigger and better. "We improve operations, strengthen the team, and add to the business. A bigger, stronger company is worth more to the next owner."
4. Combine like businesses. "In a market with many small players and no clear leader, bringing several together can create a company none of them could be alone. That's called a roll-up." (`Term`: roll-up)
5. Plan the exit first. "Before we buy, we ask who buys it next and why. If we can't answer, we keep looking."
6. Say it plainly. "Our partners hear how it's going in plain words, the good news and the bad."

### 7.4 How we decide (underwriting)

Headline: "How we decide." Five questions, each with a short answer, in a stepped layout (not a card grid): numerals and hairline rules.

1. What are we really buying? "Customers, contracts, people, equipment, and reputation. A profit number alone doesn't tell us."
2. How does the cash move? "How fast customers pay, what we owe suppliers, and what the business needs to keep running."
3. What could break? "Hidden debts, messy ownership, legal and environmental problems, and a key person who might leave."
4. Who runs it? "Whether the leaders can run a bigger company, and how to make changes without breaking what works."
5. Who buys it next? "The likely next owner and what they'll want to see."

Closing line: "We check all five before we commit. If an answer is unclear, we keep asking."

### 7.5 Exit (its own slide)

Headline: "Every exit starts before the entry."

Body: "We think about the next owner before we become the current one. Who would buy this business? What would they need to see? A company that's well run, growing, and easy to understand has more buyers and a better chance at a fair outcome. That's what we build toward. When the time comes, we decide with our partners whether to keep building or hand it to the next owner."

Avoid the word "sell" here. Use "hand to the next owner" or "choose the next owner."

### 7.6 For LPs

Headline: "What our partners can expect."

Body: "A limited partner, or LP, brings capital and trusts us to do the work. We owe that trust four things. A disciplined price. A deep check on the business before we commit. A clear plan for how each investment ends. And plain words about how it's going."

Then the Rule 506(c) legend placeholder `{{COUNSEL_LEGEND}}` and the "Request investor access" button. No dollar amounts, minimums, returns, fees, or promises. No "aligned interests" or "we invest alongside you" unless William confirms.

### 7.7 For GPs and advising

eadline: "Operators first. Advisors to GPs and deal teams."

Body: "On our own acquisitions, we operate as the general partner: sourcing disciplined opportunities, running deep due diligence across the business and its leadership, backing strong operators, and building a bigger, more profitable company with a clear exit path. Alongside our own portfolio, we advise other GPs, emerging funds, and family or operating groups on how to structure and position their funds and transactions, align capital with motivated buyers and partners, and execute cleanly from entry to exit."

Rules: Present all GP and advisory capabilities directly with institutional authority. Audit the existing codebase (including the strategy colonnade in section 9 and any strategy cards) and remove any leftover placeholder tags or labels such as "In development," "Coming soon," or "TBD" anywhere on the public site. Log any counsel review notes internally in docs/BUILD_LOG.md only.

That way, the delegation file reads completely naturally from top to bottom, gives Codex/Copilot zero confusion about what changed, and makes sure they scrub any "In development" style labels already sitting in the live codebase.aler or adviser registration. Flag this for counsel in `BUILD_LOG.md` and keep the language as above until counsel clears it.

### 7.8 For business owners

Headline: "Thinking about what's next for your business?" Body and button as in V3.2 section 5.5.

## 8. Woven Leadership Motifs and Principles in Practice
8.1 No Standalone Leaders Slide
Do not build a separate "How we lead" or "The standard we study" slide, and never put historical figures into a standalone list or bio block. Remove any leader list, portrait box, or history-lesson section. Instead, carry the five leadership traits quietly into the site's visual pacing, moving backgrounds, passing-column interludes, and core sections so the discipline shows up in how the site moves and how deals are run.

8.2 Five Command Traits Across the Experience
Opening & About (Leading from the front): Anchored by the sky-to-land descent and open Doric pillars. Principals do the work first, test the ground, and take real accountability rather than standing on the sidelines.
Private Equity & How We Decide (Discipline over hype & self-control): Built into entry pricing and underwriting. Buying well is the biggest driver of returns—overpaying hurts even when a business has cash flow, and real diligence checks cash movement, liabilities, operations, and people before committing.
Exit & Compounding Colonnade (Decisive execution & knowing the exit): Tied to the rising colonnade and forward momentum. Map who the next buyer or partner is before getting in, and move decisively once the fundamentals and people hold up.
Passing-Column Interludes & Strategy Colonnade (Preserving what works & consolidation): Woven into the interlude beats and strategy progression. In fragmented markets without a dominant player, combining real businesses and keeping what already works builds scale that lasts.
For GPs, Advising & Team (Merit, systems & fund/deal advisory): Carried into how we back operators and advise other GPs, new funds, and family groups on structuring, positioning, and matching assets to motivated buyers.
8.3 Principles in Practice
Render as ScrollChapters (V3.1 section 5.5). Each item shows a numeral, a bold principle, and two sharp sentences on how it works in practice. Hold each chapter at full opacity for at least 40vh, and hold the final chapter for 60vh before releasing the stage:
Price sets the ceiling. Overpaying traps capital even in a sound business. We hold discipline on entry price so the deal has room to compound.
Diligence goes past the numbers. Financial statements only tell part of the story. We check cash flow, liabilities, operations, and management before we commit.
Operators drive the day-to-day. Good managers run the business; we set clear standards and back execution without getting in the way.
Know the exit before entry. We look at who buys next and what makes the business stronger long before a deal closes.
Build real value, not shortcuts. Stronger operations, better people, and real growth create value buyers actually want.
Keep structures clear. Overcomplicated deals hide risk. We keep structure clean enough that everyone knows where they stand.
Speak plain truths early. Partners get straight answers—what's working, what's risky, and what needs to happen next.
Protect the name. Every move reflects on the firm. We execute with discipline and stand behind our word.

Present them as `ScrollChapters` (V3.1 section 5.5). Each chapter shows a numeral, a bold principle, and two sentences that say what it means in practice. Hold each at full opacity for at least 40vh, and hold the last chapter for 60vh so it's readable before the stage releases. Eight principles:

1. Price is the first decision. "We walk away from deals that only work if everything goes right. A good price leaves room for the business to win."
2. Know it before we own it. "We study the cash, the contracts, the people, and what could break. If we can't explain a business simply, we don't buy it."
3. Owners set the standard. "Strong managers run the business each day. We set the standard and check the work."
4. Plan the ending at the start. "We know who the next owner could be before we become the current one."
5. Grow it for real. "We build the kind of improvements a buyer will pay for: better systems, a stronger team, and loyal customers."
6. Keep structures simple. "Complicated deals hide risk. We keep ours clear enough to explain in a sentence."
7. Say it plainly. "Our partners hear the bad news first, and in plain words."
8. Protect the name. "The Dwarica name is on every deal. We act like it."

## 9. Page order

Slide counter ("05 / 16") updates with the section in view (IntersectionObserver). Order:

1. Opening (sky, DG, pillars)
2. About
3. Passing-column interlude
4. Private equity, in plain English (flashcards)
5. How we decide
6. Exit
7. Passing-column interlude
8. How capital compounds (compounding colonnade)
9. Six ways to build (strategy colonnade), including the V3.2 "Why back us" lines, advisory marked "In development"
10. How we lead
11. Principles in practice
12. Passing-column interlude
13. For LPs
14. For GPs and advising
15. For business owners
16. For investors (Rule 506(c) legend and request-access button), merged into the LP slide if it reads cleaner
17. Team
18. One direct conversation

Navigation: the DG mark and "The Dwarica Group" (mark only below 768px), Strategies, Vision (About), LP Portal, Login. The Marketplace button and cart are hidden behind `MARKETPLACE_ENABLED`.

The Team slide has an awkward label ("RS 29" or similar) from an earlier build. Find it and remove it. Show names and "Co-Principal" until bios arrive. Keep "One direct conversation" as is.

## 10. Style rules for all new copy

- Plain and specific. Short sentences. No filler openers.
- No contrastive pairs ("not X, but Y") in headlines or body.
- No dollar amounts, returns, performance, fees, guarantees, or urgency.
- Banned wording from V3 section 10 stays banned (AUM, monopoly, seller financing, creative financing, zero down, OPM, in stock, authorized dealer, RIA, fiduciary, wealth management, Melville, Apex, Glee, wholesaling, capital partners, and the named outside firms). Add: "financial engineering," "overleveraged," "no leverage," "real assets."
- Run `npm run readability`: public paragraphs of 12 words or more should be grade 9 or lower. Rewrite the worst offenders only.

## 11. Guards and tests

Keep every earlier guard. Add:

1. `scripts/quote-guard.mjs` (`npm run quote-guard`): normalize `docs/reference/PE.txt` and `PE2.txt` (lowercase, strip punctuation, collapse whitespace), build every 8-word sequence, and fail if any appears in public source files. Print the file, line, and sequence.
2. Pillar checks (section 3.7): no roof, D and G reunite, scale caps, no thin animated elements.
3. ScrollTrigger count: assert `ScrollTrigger.getAll().length <= 6` at ten scroll positions.
4. GSAP and Framer Motion never animate the same element (search for elements with both a Framer `motion` wrapper and a GSAP target class).
5. Background checks: no `.gif`, at most two playing `<video>` elements at any position, credits row present for every clip, poster passes the palette guard.
6. Marketplace flag: with `MARKETPLACE_ENABLED = false`, the home page has no marketplace section, no cart icon, and no `/market` link in the header. `/market` still loads when the flag is true.
7. Touch parity test (section 3.7).
8. Chapter readability: sample opacity at the center of each `ScrollChapters` chapter and assert it's 0.95 or higher. William said the last chapters were gone before he could read them.

## 12. Tiers

Tier 1, sync and correctness: section 1 (hygiene, branches, `AGENTS.md`, push, handoff), then the V3.1 failures that still stand (axe critical ARIA and contrast, sparse scroll ranges, LCP). The pillar interludes fill the sparse ranges.

Tier 2, the opening and pillars: sections 3 to 5, the engine, the Doric pillar, the interludes, and the two colonnade scenes.

Tier 3, content: sections 7 to 10, with the flag-off marketplace.

Tier 4, backgrounds: section 6 (component, manifest, pipeline). It works with posters only until William supplies clips.

Tier 5, polish: rendered pillar assets, readability cleanup, and final verification.

Push after each tier (section 1.5).

## 13. Proof and report

At each tier boundary, report `[PASS or FAIL] item, evidence`. Include: `npm run verify`, the targeted tests above, axe (zero serious or critical), the throttled trace (zero long tasks over 50ms), one Lighthouse run at the end (Performance 85 or higher, LCP 2.5s or under, CLS 0.05 or under, TBT 200ms or under), and screenshots of the opening at seven points, each interlude, both colonnade scenes, the PE slide, and the Leaders slide, at 390 and 1440. Write one line per screenshot. Don't call anything done unless every line passes. State what the agent can't verify (a real iPhone Safari check, counsel review, historical accuracy of the leader lines).

Final report: `docs/V3_4_REPORT.md` and in the chat. Keep the dev server running at `http://127.0.0.1:5173/` and confirm a 200.

## 14. What William and Dion supply

1. PE.txt and PE2.txt saved into `docs/reference/` (and the motion GIFs into `docs/reference/motion/`, as reference only).
2. Licensed or original background clips (clouds, formations, fog, stone, water), with `docs/credits.md` rows. Until then, posters and flat navy.
3. Optional rendered or licensed Doric column images.
4. Bios and facts for William and Dion, in their own words: where they're from, what they've built, why DGroup exists. The agent never invents them.
5. Approval or edits for all draft copy in sections 7 and 8, the motto "Own it. Grow it. Pass it on.," and the heart lines.
6. Verification of the historical lines in 8.2.
7. Counsel review of the LP slide, the GP and advising slide, the 506(c) legend, the exit slide, and the owners slide. Securities counsel in particular, because advising and capital raising for a fee can require registration.
8. A decision on whether the existing public GitHub repo should be private (if it's public).
9. Everything listed in earlier documents that's still open: DG monogram files, public contact email, team photos, an iPhone Safari check, and the deploy decision.

Defaults if nothing is supplied: the SVG Doric pillar, the plain sky gradient, posters in place of video, the draft copy as written with counsel flags logged, and names plus "Co-Principal" only on the Team slide.
