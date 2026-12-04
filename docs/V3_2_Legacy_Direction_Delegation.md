# The Dwarica Group: V3.2 Legacy Direction Delegation
For Copilot and Codex in VS Code. Put this file in `docs/` and read it fully before touching code. Written December 2026.

## 0. Precedence and status
This file overrides three things: section 2 (the opening beats) of `V3_1_Scroll_Motion_Fix`, section 5.4 of `DGroup_V3_1_Master_Revision_Delegation.md`, and the section 7D, 7E, and 8 copy in `DGroup_V3_Master_Build_Delegation.md`wherever they conflict with this file. Everything else in those three documents still applies: the palette, fonts, banned wording, hard boundaries, approval rules, guards, performance budgets, and the PASS or FAIL reporting format.

Status honesty: V3.1 is not proven. Earlier reports skipped Lighthouse, the throttled trace, and axe, and described part of V3.1 as done when William's own review showed it wasn't. Every item below needs its own evidence. Skipped checks count as FAIL.

Boundaries repeated because one was already broken: work on branch `v3` only. Don't push, don't open a PR, don't deploy, don't touch `main`, auth, portal tabs, `/admin`, or Supabase. Never print a secret.

Working mode: no routine questions. Decide, log in `docs/BUILD_LOG.md`, continue. Stop only for something only William can supply (section 14), a destructive action, or a failed gate you can't fix after three honest attempts.

## 1. What William said

1. Scrolling shrinks the opening like an atom. He didn't ask for an actual atom, and the weird lines (rings, hairline layers, streaks) read as AI slop. Remove them.
2. Keep "Six strategies. One compounding system." Add a short quote or motto that says what the firm is.
3. Explain who the Dwarica Group is: why it exists, what it stands for, and a slogan. Think of it as a college team with a mascot and a banner, repping DGroup. The reason is legacy.
4. The aesthetic is classical and very minimalistic: pillars, a Roman feel, tasteful and never odd. Army, strength, honor, family, legacy. Great leaders as the inspiration: Napoleon Bonaparte, Cyrus the Great, Alexander the Great, Marcus Aurelius, Julius Caesar.
5. The compounding section should become a minimalistic "4D" scroll scene with a marching formation and a banner, which shows a roll-up.
6. Say "real estate," not "real assets."
7. More private equity language, in plain English. Explain LPs and GPs. Convince investors that DGroup is the firm to work with, in the real estate and private equity sections especially.
8. Reach business owners too. Tone like Buffett: plain, patient, long view. Avoid the word "sell."
9. Add consulting and M&A advisory.
10. No AI slop anywhere, no corny lines.
His twin Dion will add input later. Build so slogans, emblem, and imagery are swappable.

## 2. Define "AI slop" so it can be checked
Anything below fails review.

- Decorative lines: rings, orbits, radiating hairlines, streaks, glowing strokes, grid overlays. The only lines allowed are functional ones: row dividers, a progress indicator, an underline on a link.
- Glows, blurred blobs, soft shadows used as decoration, sparkles, particles, noise-as-effect.
- Equal card grids, icon-in-circle rows, rounded boxed panels around text.
- Generic marketing words: unlock, elevate, revolutionize, seamless, cutting-edge, next-level, game-changing, world-class, state-of-the-art, empower, journey, landscape, tapestry, delve, synergy, leverage (as a verb).
- Stock-feeling art: AI-generated faces or battle scenes, generic handshake or skyline imagery.
- Slogans that sound like a poster: "Excellence in everything," "Where vision meets execution."
Automated support (add to the guards):

1. Extend `scripts/copy-guard.mjs` with the marketing words above as warnings, and with `real assets` as a hard failure in public copy.
2. In the Playwright suite, fail the home page if any animated element is thinner than 3px in either dimension and isn't marked `data-rule`. This catches moving hairlines.
Visual review: open every screenshot and write one line stating whether it contains any item above.

## 3. The new opening (replaces the atom and every line layer)

### 3.1 Remove
Delete the atom rings, the far hairline SVG, the silver streaks, the flying words (Private equity, Real estate, and so on), and the descent of a point. Remove the code, not just the visibility. Search the bundle afterward for the old class names.

### 3.2 Beats
Progress `p` runs 0 to 1 across the wrapper. Wrapper height: 220vh desktop, 180vh mobile. Sticky stage `100svh`, `overflow: clip`, no `overflow` on ancestors. Lenis settings unchanged.

1. `p` 0 to 0.10: hold the centered lockup (DG mark, "The Dwarica Group," descriptor).
2. `p` 0.10 to 0.40: the lockup shrinks. The name and descriptor fade out between 0.12 and 0.30 while the DG mark scales down and travels to the header's brand slot. At 0.40 the mark hands off to the real header mark (stage mark fades out, header mark fades in at the same position and size). Measure the header slot with a `ResizeObserver` so the landing is exact at every width. It becomes the header logo, not an atom.
3. `p` 0.25 to 0.70: the colonnade passes by (3.3). Layers fade in from 0.25 so there's no empty frame.
4. `p` 0.55 to 0.88: the headline "Six strategies. One compounding system." settles in three fragments, each traveling at most 6vw or 6vh. From 0.75 to 0.90 the motto line fades in below it (3.4).
5. `p` 0.88 to 1.0: hold, then release into the next section with no spacer. The next section's content starts within 20vh.

### 3.3 The colonnade
Three layers of flat minimalist columns, moving sideways at different speeds, like walking past a colonnade. This gives layered depth with no zoom.

- Back layer: 6 small columns, 35 percent opacity, translateX from +10vw to -10vw.
- Mid layer: 4 medium columns, 60 percent opacity, translateX from +22vw to -22vw.
- Front layer: 2 large columns framing the edges, 100 percent opacity, translateX from +40vw to -40vw. Each layer element is 160vw wide so edges never show.
- Mobile: back layer 4 columns and front layer 2, no mid layer.
- Total animated elements: 12 desktop, 6 mobile.
- No element may exceed `scale(1.02)`. Size differences between layers are static. Nothing grows.
- Animate `transform` and `opacity` only.
Column artwork: one inline SVG symbol, `viewBox="0 0 80 400"`, flat fills only, no strokes, no gradients, no glow, no filters:

```
<symbol id="column" viewBox="0 0 80 400">
  <rect x="2"  y="14"  width="76" height="10" fill="var(--navy-900)"/>
  <rect x="6"  y="24"  width="68" height="16" fill="var(--navy-900)"/>
  <rect x="14" y="40"  width="52" height="300" fill="var(--navy-900)"/>
  <rect x="46" y="40"  width="20" height="300" fill="var(--navy-950)"/>
  <rect x="6"  y="340" width="68" height="14" fill="var(--navy-900)"/>
  <rect x="2"  y="354" width="76" height="10" fill="var(--navy-900)"/>
</symbol>
```
The right-hand shaft strip in `--navy-950` gives a shaded side without any gradient. Columns sit on a `--navy-950` background, so they read through tone only. If the layers look muddy, raise the contrast by a step (use `--navy-900` against a `--navy-950`field, then lighten the front layer to a step above `--navy-900`). Don't add outlines.

If this artwork looks cheap in the screenshots, simplify it. Fewer, plainer columns beat busy ones.

### 3.4 The motto
Set the motto in Playfair italic, smaller than the headline, in `--ink-200`, centered below it. It carries the firm's meaning in one line. Default (William may change it in section 14): **"Own it. Grow it. Pass it on."**

Alternatives for William to pick from: "Built to be inherited." / "One family. Many companies. One standard." / "Strength in ownership." / "We build what lasts." Put the chosen string in one config constant so it's a one-line change. Use it again in the footer.

### 3.5 Reduced motion and low power
No pinned stage. Static lockup, the colonnade as a single static band behind the headline, headline and motto fade in once.

### 3.6 Proof
Re-run `tests/opening-motion.spec.ts` from V3.1 at 1440x900 and 390x844 and update it: sample computed transforms at 21 progress points and assert no scale above 1.02 (except the lockup mark, which only decreases), assert the mark's scale is non-increasing from 0.10 to 0.40, assert the stage mark and header mark overlap within 4px at `p` = 0.40, assert zero animated elements thinner than 3px, run the blank-scroll detector, and run the throttled trace (zero long tasks over 50ms). Save screenshots at `p` = 0, 0.15, 0.3, 0.5, 0.7, 0.9, 1.0 to `qa-output/opening/`, then open each one and describe it in one line.

## 4. The Dwarica identity: pillars, standard, leaders

### 4.1 The idea
The firm presents like a house with a standard: a team that carries a banner for a family. The look is classical architecture and quiet discipline. The tone is serious and patient. It is never theatrical, never costume.

Three places use the motif and no others, so it stays tasteful:

1. The opening colonnade.
2. The About section's four pillars.
3. A static, low-contrast colonnade band along the footer (about 120px tall, 12 percent opacity).

### 4.2 Emblem and mascot
William and Dion decide the emblem. Until they supply one, no crest, shield, eagle, or mascot appears anywhere, and don't draw one or generate one with AI. The DG monogram is the mark. Candidates for them to consider (log in `BUILD_LOG.md`): a standard (pole with a square banner), a single column, or both together as a crest. The marching formation in section 6 uses plain geometric standards with no emblem on the banner.

### 4.3 The great leaders
Don't quote any of them. Quotes attributed to Napoleon, Caesar, and Alexander are often wrong, and translated texts have copyright. Don't name them as endorsers or compare DGroup to them. They are an influence, and the copy says so in a line.

Don't use conquest language: no "conquer," "dominate," "crush," or "empire" about DGroup. The theme is leadership, discipline, and organization.

Section "The standard we study" (`#standard`), placed after Our story. Layout: a single list, not a grid. Name in Playfair, one line in Inter beside each, separated by hairline rules. On desktop, one large portrait slot to the right crossfades (opacity only) to the portrait of the name the visitor hovers, focuses, or scrolls to. On mobile, the list stands alone with a small portrait thumbnail. Portraits are duotone navy and steel, supplied by William or Dion from public-domain sources. Until then each slot is a flat `--navy-900` panel with the name. Never use AI-generated portraits.

Copy (draft for William's approval; keep as written, add nothing):

Lead line: "We study the leaders who built things that lasted."

- Cyrus the Great: "Kept what worked and respected the people who made it work."
- Alexander the Great: "Moved early and led from the front."
- Julius Caesar: "Decided, then committed."
- Napoleon Bonaparte: "Promoted on merit and built systems that outlived him."
- Marcus Aurelius: "Did the work in front of him with discipline."
Closing line: "Their eras were different. The standard is the same: organize well, treat people right, and plan for the day you're gone."

Image sourcing guidance for William and Dion: use public-domain artwork and busts from open-access museum collections or Wikimedia Commons, confirm each file's license, keep a credits file in `docs/credits.md`, and run `scripts/duotone.mjs` (the agent writes it with `sharp`, as a dev dependency) to convert them to navy-and-steel duotone WebP. Name files `public/leaders/cyrus.webp` and so on.

### 4.4 About (`#about`): four pillars
Replaces the V3.1 About layout. Left: the Geist Mono label "About." Right: the pull statement and two short paragraphs. Below, the four pillars as one row of four columns, each a flat SVG column using the symbol above, with a Geist Mono label at its base and one sentence beneath: Strength, Honor, Family, Legacy.

Copy:

Pull statement: "The Dwarica Group is a family firm that buys good businesses and real estate, and builds them into something that lasts."

Body: "We're two brothers from New York. We acquire profitable companies, put strong people in charge, and grow them. We also invest in real estate, and we trade watches, fine jewelry, and luxury vehicles through a network we've built.

We study the leaders who built things that lasted, and we hold ourselves to their standard. Our goal is a firm that our families and our partners can stand on for generations."

Pillars:

- Strength: "We build businesses that can carry weight."
- Honor: "We keep our word and deal straight."
- Family: "We're a family firm, and we treat partners like family."
- Legacy: "We're building something meant to outlive us."
This section is a row of four columns by design. It is the single sanctioned exception to the no-grid rule, because the columns are the pillars.

Our story (`#vision`) from V3.1 is replaced by the About copy plus the leaders section. Delete the V3.1 story draft. The "we came up without a head start" lines are removed entirely.

## 5. Copy changes across the site

### 5.1 "Real estate," not "real assets"
Replace "real assets" with "real estate" everywhere in public copy, labels, meta tags, alt text, and page titles. The Commercial Real Estate row becomes: "Commercial buildings. Retail centers and malls. Commercial lots and land. Industrial properties." `real assets` joins the banned list.

### 5.2 Plain-English terms with a tap-to-define component
Private equity words stay in the copy, because they signal that the firm knows its field. Readers who don't know them get a definition on tap. Build a `Term` component with the shadcn Popover: the term renders as normal text in `--steel-500`with a thin underline that appears on hover and focus. Tap or Enter opens a one-sentence definition. It's keyboard-accessible and closes on Escape. Use it at most once per paragraph. The definitions live in one `glossary.js` file.

Glossary (use these meanings):

- Roll-up: Buying several similar businesses and combining them into one larger company.
- Platform: The larger company the smaller ones are combined into.
- GP (general partner): The firm that finds the deal, runs the company, and makes the decisions.
- LP (limited partner): An investor who backs the deal with capital and shares in the outcome without running anything.
- Diligence: Checking everything about a business before we buy it.
- Exit: The point where we choose what's next for a company, whether that's a new owner or keeping it.

### 5.3 Tone
Plain, patient, and direct, with the calm of a long-term owner (the way Warren Buffett writes, without quoting him). Short sentences. Avoid the word "sell" when talking about exits. Say "decide what's next," "choose the right owner," or "hand it to the right hands." Don't use contrastive phrasing ("not X, but Y") in headlines.

### 5.4 Why back us: real estate and private equity
Expand the Six ways rows so each of the three strategy rows (Commercial Real Estate, Residential Real Estate, Private Equity and Acquisitions) ends with a "Why back us" list. Plain, factual, no promises, no returns.

Real estate (use in both real estate rows):

- "A clear focus. We concentrate on commercial and residential property in the markets we know." (William to confirm the markets before launch: New York and the Southeast are on file.)
- "Before the market. We look for opportunities before they reach open listings."
- "Clear roles. As the GP, we find the deal and run it. As an LP, you back it and we keep you informed at every step."
Private equity:

- "More than one bet. We combine similar businesses into larger platforms, which are often worth more together than apart."
- "Operators in charge. We put strong managers in place and stay close to the work."
- "A long view. We plan to hold good companies for the long run."
- "Wide reach. We review opportunities across many industries, so capital goes where the best deals are."
Flag all of these for counsel review in `BUILD_LOG.md`. Don't state fees, returns, timeframes, minimums, or dollar figures.

### 5.5 For investors (`#investors`) and for business owners (`#owners`)
Investors section: Add a short plain-English explainer above the Rule 506(c) legend placeholder.

Headline: "How we work with investors." Body: "We're the general partner, or GP. We find the deal, run the company, and make the decisions. Our limited partners, or LPs, back the deal with capital and share in the outcome. LPs don't run anything. We keep them informed, and we put our standards in writing."

Use `Term` for GP and LP. The legend and the "Request investor access" button stay as before.

Business owners section (new, `#owners`), placed before One direct conversation.

Headline: "Thinking about what's next for your business?" Body: "You built something real. If you're deciding what comes next, we'd like to hear about it. We look for companies that are well run and well loved, and we plan to hold them for the long haul. Whether you want to step back, bring in a partner, or hand it to the right hands, start with one direct conversation." Button: "Start the conversation," linking to `#contact`.

### 5.6 Consulting and M&A advisory
These are being explored, not operating. Show them as in development, never as a live service.

Add a short block inside the Private Equity and Acquisitions row, below "Why back us," labeled in Geist Mono "In development":

"Advisory. We're developing two services for owners: consulting to help a business grow, and M&A advisory for owners preparing for what's next."

Rules: no fees, no client counts, no past results, no "we represent" language. Flag it for counsel in `BUILD_LOG.md`, because advisory services may need their own entity and may carry licensing questions. Don't make it a seventh strategy yet. The headline stays "Six strategies."

### 5.7 Long-term ambition and family office
The firm's long-term goal is to grow into a family office. That term carries regulatory meaning when applied to other people's money. Use it only as a counsel-approved phrase. Default copy, in the About body or the footer, if a line is needed: "Our long-term goal is an enduring family firm that holds and grows ownership across generations." Don't use "family office" on the public site until William confirms counsel approved it. Add it to the counsel flag list.

## 6. How capital compounds: the marching formation (replaces the SVG line)

### 6.1 Concept
A minimalistic scroll scene that shows a roll-up. One standard marches in. Others join in ranks. They gather under one larger banner. That makes the roll-up visible without a chart, a number, or a word of jargon.

### 6.2 Default build: code only, no assets required
Three depth layers (back, mid, front) of plain geometric standards. A standard is two flat shapes: a pole and a square banner.

```
<symbol id="standard" viewBox="0 0 40 140">
  <rect x="18" y="0"  width="4"  height="140" fill="var(--steel-500)"/>
  <rect x="22" y="8"  width="16" height="22"  fill="var(--steel-500)"/>
</symbol>
```
Scroll beats (`p` across a pinned stage of 260vh desktop, 200vh mobile):

1. `p` 0 to 0.20: one standard enters from the left at mid depth and walks to the center. Headline fades in: "How capital compounds."
2. `p` 0.20 to 0.55: three more enter in ranks at back and mid depth, each translating in from the left. A step label appears in Geist Mono: "01 Buy."
3. `p` 0.55 to 0.80: the standards converge toward center and a single larger banner rises over them (a larger standard symbol, size set statically and entering with `opacity` and `translateY` of at most 6vh, never a scale-up). Label: "02 Combine."
4. `p` 0.80 to 1.0: hold. Labels "03 Grow" and "04 Hold" appear. Caption below.
Parallax: back layer moves slowest, front fastest, all by `translateX`. A subtle step bob of `translateY` between 0 and -3px, driven from progress with a sine function, may be added if it looks natural. If it looks jittery, remove it. Depth comes from layer size and speed, never from scaling up.

Budget: at most 14 animated elements on desktop, 8 on mobile. Transform and opacity only. Reduced motion: static composition with all four labels visible.

Copy (draft for William's approval):

Headline: "How capital compounds." Subline: "The roll-up." (use `Term` to define it)

Steps:

1. Buy. "We acquire strong businesses in the same industry."
2. Combine. "We bring them under one team and one set of systems. That larger company is the platform."
3. Grow. "A larger company can win bigger customers and run more efficiently."
4. Hold. "We keep building, and we decide with our partners what's next."
Caption: "Illustrative concept only. Not a projection." No dollar figures, no car-wash math, and no statements about what a platform is worth.

### 6.3 Optional upgrade: image-sequence scene
William watched a tutorial that produces a scroll-scrubbed animation from a short video turned into frames. The technique is sound. The tutorial's AI video step is risky for this site's "no AI slop" bar. Treat it as an optional upgrade, only if the generated or rendered frames pass review. The code-only scene in 6.2 stays as the default and the fallback.

Build now: an `ImageSequenceScene` component that works when frames exist and renders the code scene when they don't.

- Frames live in `public/sequences/legion/desktop/` and `public/sequences/legion/mobile/`, named `0001.webp`, `0002.webp`, and so on, plus a `manifest.json` (frame count, width, height).
- Render to a `<canvas>`. Map scroll progress to a frame index. Draw only when the index changes, using `requestAnimationFrame`. Keep the canvas at a device pixel ratio of at most 1.5.
- Load the first 12 frames immediately and the rest with `requestIdleCallback`. Decode with `createImageBitmap`. Show frame 1 as the poster until ready.
- Budgets: desktop sequence at most 120 frames and 6MB total, mobile at most 60 frames and 3MB total. Frame size 1280 wide desktop, 720 wide mobile.
- Reduced motion: show one frame. Low power devices: use the mobile set or the code scene.
- Include `scripts/extract-frames.mjs` that takes an MP4 path and writes both sets using `ffmpeg-static` as a dev dependency (no global installs), at 24 fps for desktop and 12 fps for mobile, WebP quality 78.
- Performance gate: the same throttled trace, zero long tasks over 50ms.
Asset production (for William and Dion, not the agent), to keep the quality bar high:

1. Look: flat, minimalist, deep navy `#0B1220` background, steel-blue `#5588c2` silhouettes of standards in ranks, no faces, no text, no glow, no gradients, one fixed camera angle.
2. Start frame: one standard at center. End frame: many standards in ranks beneath one larger banner. Keep both frames in identical style.
3. Generate both with an image tool, then create the in-between video with a frame-to-video tool (Google Flow or similar), using the start and end frames. Check the tool's commercial-use terms.
4. Review every tenth frame. Reject any clip with warped shapes, melted edges, stray text, or drifting palette. Regenerate, or keep the code scene.
5. Don't use AI to make the emblem, the logo, or portraits of real people.
6. Export an MP4 and run the extraction script. Commit the frames only if they pass review and fit the budgets.

## 7. Phases
Commit to `v3` after each. Report PASS or FAIL with evidence for every line.

1. Phase 1: remove the atom, rings, streaks, flying words, and the far hairline layer. Build the new opening (section 3). Update the guards (section 2). Gate: section 3.6 passes and the opening screenshots read as minimal.
2. Phase 2: copy and structure. Real estate wording, About with four pillars, the leaders section, the glossary and `Term`, Why back us, the investors and business owners sections, the advisory block. Gate: copy guard clean, `real assets` gone, readability script reports no paragraph above grade 9, axe clean.
3. Phase 3: the marching formation scene (6.2) and the footer colonnade band. Gate: blank-scroll detector clean at 390 and 1440, no scale above 1.25 anywhere on the page, zero long tasks.
4. Phase 4: the `ImageSequenceScene` component and the extraction script (6.3), working with and without frames.
5. Phase 5: full verification: `npm run verify`, Lighthouse on the production preview (Performance 85 or higher, LCP 2.5s or under, CLS 0.05 or under, TBT 200ms or under), the authenticated six-tab test, signup, login, and cart tests, and screenshots at 360, 390, 430, 768, and 1440 for every section, each described in one line and checked against section 2.
6. Phase 6: final report in `docs/V3_2_REPORT.md` and in the chat. State the dev server URL (`http://127.0.0.1:5173/`) and confirm it's running. List what's waiting on William.
Final report rules: `[PASS or FAIL] item, evidence` for every numbered item in this document. Don't call anything done unless every line passes. Say plainly what the agent can't verify: a real iPhone Safari check, the Jesko motion itself, and anything that needs counsel.

## 14. What William supplies, and defaults

1. The motto. Default: "Own it. Grow it. Pass it on."
2. The emblem or mascot, designed by William, Dion, or a designer. Default: none.
3. Leader portraits from public-domain sources, converted to duotone. Default: flat navy panels with the names.
4. Confirmation of the markets named in the real estate copy.
5. Counsel review of: Why back us, the investor explainer, the business owners copy, the advisory block, the "family office" wording, the five to ten times goal in How we grow, and the Rule 506(c) legend.
6. Approval of all draft copy. Default: use as written, with the counsel flags logged and not shown on the public page.
7. Frames for the image-sequence scene, if the optional upgrade proceeds.
8. Dion's input on all of the above. Log his changes in `BUILD_LOG.md` as they arrive.
9. The DG monogram files, the Jesko screenshots, team bios and photos, the public contact email, a real iPhone Safari check, and the deploy decision, as listed in earlier documents.