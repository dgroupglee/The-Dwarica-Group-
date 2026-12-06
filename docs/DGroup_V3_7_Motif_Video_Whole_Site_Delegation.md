# DGroup V3.7 — Motif, Video, Pillars, and Whole-Site Pitch Delegation

## Purpose

Build the website as an institutional private-equity holding-company experience: disciplined, ambitious, family-oriented, and visually grounded in honor, strength, legacy, and long-term ownership. The supplied soldier, knight, battle, and formation GIFs are intentional visual references for that motif. Do not remove them because they contain people; integrate them tastefully into the navy visual system.

This delegation is additive. Preserve authentication, portal data, `/admin`, Supabase schema/RLS, marketplace ownership boundaries, and existing guardrails.

## 1. Public video and GIF-derived pipeline

1. Treat the supplied GIFs as source material, not as raw public assets. Convert them to muted MP4 and WebM through `scripts/prepare-video.mjs`.
2. Grade all outputs into the DGroup navy palette: deep navy shadows, restrained blue-gray highlights, reduced saturation, dark vignette, and readable copy above the motion.
3. Keep each clip short, loopable, poster-first, lazy-mounted, and paused off-screen. Maintain the site-wide limit of two playing videos.
4. Use the motif across the homepage and public pitch-deck sections: opening, About, strategy lanes, private equity, diligence, growth, exit, LP, GP/advisory, principles, and closing. Every section may use a different clip or architectural still, but no section should feel visually disconnected from the DGroup world.
5. The architectural pillar images and soldier/formation motion work together: the sky descends toward the pillars; the pillars move in depth; the video atmosphere sits behind the text and between the columns.
6. Do not ship raw GIF files in `public/` or the build. Record source, transformation, and publication clearance in `docs/credits.md`. If clearance is not confirmed, keep the processed outputs on the preview branch and mark production release blocked.

## 2. Motion language

1. Keep the roof-free Doric pillars, fluting, abacus, echinus, entasis, near/mid/far depth tiers, and navy sky-to-land transition.
2. Use GSAP ScrollTrigger and Lenis as the shared scroll source. The sky, clips, and pillars should progress continuously through the homepage rather than stopping after the opening.
3. Pillars move toward and away from the viewer with restrained CSS 3D or a small pillar-only Three.js scene. Cap visible pillar elements at eight; cap pixel ratio at two; pause off-screen.
4. On touch, use native swipe and scroll snap where appropriate. Never create a pinned scroll trap. Preserve a static `prefers-reduced-motion` experience.
5. Use atmosphere, pacing, and composition to communicate discipline and strength. Avoid cheesy overlays, ungraded clips, visual clutter, or literal text claims about a visitor's identity.

## 3. Pitch-deck narrative

The page must explain what DGroup is, what it acquires, how it improves businesses, and how ownership decisions are made:

- Commercial real estate and residential real estate.
- Private equity acquisitions across businesses such as HVAC, home services, restaurants, jewelry, watches, automotive, healthcare, energy, oil, and other sectors when the opportunity fits the mandate.
- Capital Markets and disciplined liquidity/risk process.
- Roll-ups and platforms: acquire a strong first business, add compatible businesses, improve systems and cash generation, and scale the platform.
- Operating improvement: revenue quality, EBITDA, SDE where relevant, working capital, operating cash flow, people, systems, and repeatable execution.
- Growth: the goal is to make each company stronger and materially larger over time. Any 5x/10x ambition is an internal goal or illustrative standard, never a public promise, forecast, return claim, or multiple guarantee.
- Exit: plan the next owner before the purchase and choose whether to keep building or hand off when the business is ready.

Use plain-English copy beside the appropriate PE terms. Maintain the glossary and define every jargon term in one short line.

## 4. Advisory and consulting

Add a clearly labeled GP/advisory section that explains DGroup's operator perspective on:

- M&A advisory and transaction preparation.
- Deal sourcing and proprietary relationship-building.
- Commercial, financial, operational, legal, and management diligence.
- Structuring, positioning, integration, value creation, and exit planning.
- Perspective for business owners, GPs, emerging funds, and family or operating groups.

Use the words `perspective`, `approach`, and `exploring`. Do not claim that DGroup raises capital for others, places investments, or provides regulated investment advice for a fee. Add `// COUNSEL REVIEW` above the advisory copy and keep all registration/licensing questions internal until counsel clears them.

## 5. Autonomous execution rules

1. At the start of each session, fetch and inspect all remote branches and recent commits. Do not assume Dion's work exists or is complete; document the actual branch state.
2. Work through the delegation in one continuous pass. Do not pause for routine confirmations.
3. Run build, claims, copy, legacy, image, credits, GIF, secret, and UI guards before push.
4. Capture rendered screenshots and performance evidence at mobile and desktop sizes. A visual row is PASS only when the rendered result is actually observed.
5. Push only the working branch until all visual and QA evidence is complete. No merge to `main`, no production deploy, no force-push, no Supabase changes, and no `.env` or keys in commits without explicit deployment approval.

## 6. Completion report

Report one row per requirement with PASS, FAIL, or BLOCKED and attach the command output, screenshot path, recording path, measured metric, commit, or external dependency beside it. List every processed video slot, source filename, output filename, and clearance status.
