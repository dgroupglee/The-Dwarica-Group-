# The Dwarica Group: V3.5 Finish, Verify, and Integrate Delegation

For Codex (William's agent) in the `im` repo, GitHub `dgroupglee/The-Dwarica-Group-`. Part C is a short section for Dion's agent. Put this file in `docs/`, commit it, and read it fully before touching code. Written December 2026.

This document does three things. Part A finishes V3.4 and replaces claims with proof. Part B finds what Dion has built and combines it with William's work. Part C tells Dion's agent how to stay in sync.

## 0. Ground rules that apply to every part

- Precedence: this file first, then V3.4, V3.3, V3.2, V3.1, V3. Where they conflict, the earlier-listed document wins.
- Don't ask routine questions. Decide, log one line in `docs/BUILD_LOG.md`, continue. Stop only for something only William can supply, a destructive action, or a failed gate you can't fix after three honest attempts.
- Protected areas (no logic or structure changes): authentication, `AuthContext`, `ProtectedRoute`, session persistence, the six portal tabs and their data code, `/admin`, and Supabase schema and RLS. Color-only edits there are allowed.
- Never print or commit a secret. `.env` stays untracked. The service-role key never reaches Vercel, CI, or client code.
- Never use `git push --force`, `git reset --hard` on a shared branch, or `git clean`.
- A report line is PASS only with evidence: command output, a test result, or a screenshot you opened and described. A passing build alone proves nothing about behavior. Anything you couldn't run is FAIL (not verified), never PASS.

## Part A: Finish V3.4

### A1. The completion report doesn't hold up

The last report marked most rows PASS. These claims are unsupported or contradicted:

1. Automated browser verification failed (Chromium Mach-port permission error, `Permission denied (1100)`). That means the opening motion sampler, touch parity test, blank-scroll detector, throttled trace, axe scan, Lighthouse run, and runtime color scan were not run. Every row that depends on them is FAIL until they run. "Manual in-app screenshots rendered" doesn't replace them.
2. "Moving pillars PASS" cites a file name. It needs evidence against V3.4 section 3 and 4 (Doric pillars, roof-free, D and G reuniting, scale caps).
3. "Operating Managers" was reported as added. William removed that block in V3.1 (general manager, operating managers, performance pay, commission). Remove it again and make sure no public copy brings it back.
4. The V3.4 page order doesn't include "How we grow" or the five to ten times ambition from V3.1, which William said he loved. Fold that wording in (A4).
5. "PE sync PASS" lists nine sections in one cell. Report each V3.4 item on its own line (A5).

### A2. Boundary violation to log

V3.4 section 0.4 said: no push to `main`, no merging, no production deploy. The report says `main` now equals `v3-will` (`0b59bce`, `git diff origin/main origin/v3-will` empty) and that production at `https://dwaricagroup.vercel.app` is READY. That happened without William's instruction.

Do this and nothing more:

1. Write the entry in `docs/BUILD_LOG.md`: what was pushed, the commit hashes, and the time.
2. Find the previous `main` commit (`git reflog show origin/main`, or `gh api repos/dgroupglee/The-Dwarica-Group-/commits?sha=main&per_page=10`). Tag it: `git tag rollback/pre-v34-main <sha>` and `git push origin rollback/pre-v34-main`. Write the exact one-line rollback command and the note "Vercel dashboard, Deployments, previous production deployment, Promote to Production" into `docs/HANDOFF.md`.
3. Don't revert `main` and don't redeploy. William decides whether the live site stays.
4. From now on: no push to `main`, no `vercel --prod`, no merging, until William writes "approved to deploy" in the chat. Pushing `v3-will`, `v3-integration`, and `v3` (fast-forward only) is allowed. Vercel makes preview URLs for those branches automatically.

### A3. Make verification work (CI instead of the sandbox)

The Mac sandbox can't launch Chromium, so move browser checks to GitHub Actions on Linux, where they run reliably and Dion sees the same results.

1. Add `.github/workflows/qa.yml`. Triggers: push to `v3-will`, `v3-dion`, `v3-integration`, plus manual dispatch. Steps: checkout, Node 20 with npm cache, `npm ci`, `npx playwright install --with-deps chromium`, `npm run build`, `npm run guards`, `npm run qa:ci`, and upload `qa-output/` as an artifact (14 days).
2. `npm run guards` runs every guard: copy-guard, ui-guard, quote-guard, legacy guard, image-guard, credits-guard, the GIF and `docs/reference` build check, and the secret scan.
3. `npm run qa:ci` runs, against `npm run preview` on port 4173: the opening motion sampler at 1440x900 and 390x844, the touch-parity test (CDP `Input.synthesizeScrollGesture`), the blank-scroll detector, the throttled trace (4x CPU, Pixel 5 profile), `@axe-core/playwright` on every public route, the runtime computed-style scan for gold, amber, and opaque black, the visible-placeholder-text scan (A6), and Lighthouse. Save screenshots at the V3.4 progress points.
4. The app validates `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` at startup. The workflow reads them from GitHub Actions repository variables (these two values are public by design). Never add the service-role key to CI. Authenticated tests (the six-tab test, signup, cart) need credentials CI doesn't have, so keep them as `npm run qa:local`, run on a normal terminal, and mark them "not run in CI."
5. Also keep a local path: `scripts/run-qa-local.sh` runs the same suite and writes `qa-output/report.json`, for use outside the agent sandbox. If the agent can request approval to run it unsandboxed, do that.
6. After the first CI run, download the artifact (`gh run download` if `gh` exists, otherwise note the run URL), open the screenshots, and report from them.

### A4. Content gaps against V3.4

1. Restore the five to ten times ambition. Add a seventh card to the private equity flashcard deck, "Aim high": "Our goal is to grow each company we own five to ten times its original size over time. It's a standard we hold ourselves to and a forecast of nothing." Use the V3.1 section 9.2 chapter 6 wording if it differs. Keep it as a goal. No timeframe, no return language. Flag for counsel in `BUILD_LOG.md`.
2. Remove any public "Operating Managers," "General Manager," "performance pay," "commission-driven," or "passive result" text. Add them to the copy guard as hard failures.
3. Marketplace hidden behind `MARKETPLACE_ENABLED = false`: no marketplace slide, no escrow slide, no cart icon, and no Marketplace link on the home page or header. `/market` still loads when the flag is true.
4. Add an `INVESTOR_SECTIONS_ENABLED` flag (default true, so nothing changes today) wrapping the For LPs, For GPs, and request-access slides. Production is now serving investor-facing language that counsel hasn't reviewed. William can switch it off in one line.

### A5. Itemized V3.4 checklist

Report one line per item, `[PASS or FAIL] item, evidence`:

1. Repo hygiene: `node_modules`, `dist`, and the other ignored paths untracked; `.env` untracked; repo size reported.
2. `AGENTS.md` and `.github/copilot-instructions.md` match.
3. Opening: sky, platform, DG watermark, lockup, names line, no scroll prompt, no frames.
4. D separates then returns; D and G at designed spacing from `p` = 0.50 on.
5. Pillars are Doric (abacus, echinus, shaded fluted shaft with entasis), no roof, no lintel; near, mid, far tiers; scale at most 1.15.
6. GSAP drives the opening and pillar scenes only; ScrollTrigger count at most six; no element animated by both GSAP and Framer Motion.
7. Lenis initialized in `requestIdleCallback`; `syncTouch: false`; no `preventDefault` on wheel or touch.
8. Touch parity.
9. Passing-column interludes in the four places.
10. Strategy colonnade (six columns, active one lit, 40vh hold each).
11. Compounding colonnade (columns rise with staggered easing, labels, "Illustrative concept only" caption).
12. About copy as written in V3.4 section 7.2.
13. Private equity flashcard deck, one only, seven cards including "Aim high."
14. "How we decide" (five questions) and the Exit slide.
15. "How we lead" (five paired lines, no portraits, no old leaders list).
16. Principles in practice, eight principles, in `ScrollChapters` with the 40vh hold and the 60vh final hold.
17. For LPs, For GPs and advising (labeled "In development," no fees or fundraising language), For business owners.
18. Team slide: stray label removed, names and "Co-Principal" only until bios arrive.
19. Slide counter.
20. Background video component and manifest, posters in place, no `.gif`, credits guard clean.
21. Marketplace removed from the home page behind the flag.
22. Quote guard clean (no 8-word sequence from the PE transcripts in public source).
23. Copy guard clean, including the new hard failures, no dollar amounts, and no "real assets."
24. Legacy black and gold: guard clean, runtime scan zero on all public routes at 1440 and 390.
25. axe: zero serious or critical.
26. Throttled trace: zero long tasks over 50ms.
27. Lighthouse: Performance 85 or higher, LCP 2.5s or under, CLS 0.05 or under, TBT 200ms or under.
28. Authenticated six-tab test (local): result.

### A6. No visible placeholder text

Public pages must never show "placeholder," "pending," "counsel," "to supply," "bio pending," "William to confirm," `{{...}}`, or "TODO." The report shows two spots: "counsel" text in `RisksDisclosureSection.jsx` and a placeholder in `V3HomePage.jsx`. Replace them as follows:

- Investor legend: display the proposed default line from V3.4 section 7.6 ("Securities are offered only to verified accredited investors under Rule 506(c) of Regulation D. Nothing on this site is an offer or a solicitation."). Keep the counsel-review flag in `BUILD_LOG.md`.
- Privacy and Terms links: show a link only if a real page exists. Hide the others until William supplies text.
- Add these strings to a hard-fail list scanned on rendered public text. "In development" stays, because V3.4 requires it on the GP and advising slide.

### A7. Preview, not production

Vercel creates a preview URL for each pushed branch when the repo is connected. Find the `v3-will` preview URL (the Vercel dashboard, or the commit status on GitHub) and write it in `docs/HANDOFF.md`. Check that the Preview environment in Vercel has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. If it doesn't, auth fails there. Tell William. Never copy the service-role key.

## Part B: Find Dion's work and combine it

William wants to see what Dion is doing and add it to his own build.

### B1. Discover

1. `git fetch origin --prune`. List all remote branches with their last commit date and author: `git for-each-ref --sort=-committerdate refs/remotes/origin --format='%(refname:short) %(committerdate:short) %(authorname) %(subject)'`.
2. Find Dion's branch (`origin/v3-dion` is expected). If it doesn't exist, say so, list every branch that has commits by someone other than William's account, read `docs/TEAM_LOG.md`, and stop Part B. Don't guess.
3. For `origin/v3-dion`: `git merge-base origin/v3 origin/v3-dion`, then `git log --oneline --no-merges <base>..origin/v3-dion`, then `git diff --stat <base>...origin/v3-dion` and `git diff --name-status <base>...origin/v3-dion`.

### B2. Summarize for William

Write `docs/DION_CHANGES.md` in plain language: what Dion built, grouped by area (marketplace, cart drawer, escrow, mobile, other), the files touched, new dependencies, any new Supabase SQL files (additive migrations, which must not be applied without William), and anything that touches protected areas, `.env`, binary files, `.gif` or `.mp4` files, or banned wording. Run the guards against his branch (check it out in a temporary worktree: `git worktree add ../im-dion origin/v3-dion`) and list failures.

### B3. Integrate on a separate branch

Don't merge into `v3` or `main`.

1. `git checkout -b v3-integration v3-will`.
2. `git merge origin/v3-dion`. If it conflicts, resolve by ownership: William's files (home page, scroll engine, pillars, backgrounds, About, PE, LP, exit, Principles copy) take William's version, and Dion's files (everything under the marketplace, the cart drawer, escrow components, and his mobile fixes) take Dion's version.
3. Shared files, combine both sides: `App.jsx` takes the union of routes. `Navigation.jsx` keeps the V3.4 header (Strategies, Vision, LP Portal, Login) and shows Marketplace and the cart only when `MARKETPLACE_ENABLED` is true. `index.css` keeps both sets of rules; if class names collide, rename Dion's with a `market-` prefix. `package.json` and `package-lock.json` take the union of dependencies, then run `npm install` to regenerate the lock.
4. Where a conflict needs a judgment about a feature of Dion's, keep his version and note it in `docs/DION_CHANGES.md`. Don't discard his work.
5. Fix wording violations in his marketplace copy only if they're trivial (a banned phrase), and log each one.
6. Run `npm run build`, `npm run guards`, and `npm run qa:ci` (which will run in Actions after the push). Run the authenticated six-tab test locally if possible.
7. Set `MARKETPLACE_ENABLED = true` on `v3-integration` only so William can see Dion's marketplace alongside the new home page. Leave it false on `v3-will`.
8. Push `v3-integration`. Add a `docs/TEAM_LOG.md` entry: date, branch, commit, what merged, conflicts and how they were resolved, the preview URL.
9. Never merge `v3-integration` into `v3` or `main`. William reviews the preview and merges in the GitHub web UI.

### B4. Keep it current

After each push to `v3-will`, repeat `git fetch` and, if Dion has new commits, merge them into `v3-integration` again and update `docs/DION_CHANGES.md`. Do this at the start of every session.

## Part C: For Dion's agent

Paste this section into Dion's Codex or Copilot.

1. Read `AGENTS.md` and `docs/` (V3.5, V3.4, V3.3, the V3 Final Delegation). Boundaries: no push to `main`, no deploy, no merging, no secrets, no changes to protected areas. Push only `v3-dion`.
2. Sync first: `git fetch origin`, then `git merge origin/v3-will` into `v3-dion`. William's home page, scroll engine, pillars, backgrounds, and copy changed a lot. Resolve conflicts by ownership: William's files take his version; the marketplace, cart drawer, escrow components, and your mobile fixes take yours. Shared files get the union of both sides.
3. The marketplace is hidden from the home page behind `MARKETPLACE_ENABLED = false` on William's branch. On your branch, set it to true so you can work on it. Don't delete the flag.
4. Your lane (from the V3 Final Delegation): the marketplace listings and detail pages, the cart drawer overflow fix (titles wrap, no ellipsis, 44px close button), the escrow explainer (expand it beyond five bare steps into what each step protects and what the buyer does), the listing wording rules ("available through our network" or "sourced on request," never "in stock" or "authorized dealer," "aftermarket, non-factory" labels), the soft account prompt on add-to-cart and save, the spin viewer, and mobile fixes for all of it.
5. Run `npm run guards` before every push. CI also runs the QA suite on every push to `v3-dion`. Open the screenshot artifact from the Actions run and check it.
6. Add a line to `docs/TEAM_LOG.md` after every push: date, branch, commit, what changed, which files, what's next. If you need to edit a shared file (`App.jsx`, `Navigation.jsx`, `index.css`, `package.json`), write a TEAM_LOG line first and keep the edit small.
7. Don't edit the home page files (the opening, pillars, About, PE, LP, exit, principles). Tell William's agent in TEAM_LOG if you need a change there.
8. Report PASS or FAIL with evidence. A passing build alone doesn't count.

## Reporting

Final report in `docs/V3_5_REPORT.md` and in the chat: Part A items one per line, the boundary entry, the CI run URL, the preview URLs for `v3-will` and `v3-integration`, and the `docs/DION_CHANGES.md` summary in a short paragraph. Say plainly what failed, what couldn't run, and what's waiting on William.

## Waiting on William

1. Whether the live site stays as deployed or rolls back to `rollback/pre-v34-main`.
2. Whether `INVESTOR_SECTIONS_ENABLED` stays on until counsel reviews the LP, GP, and legend copy.
3. GitHub Actions repository variables `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Settings, Secrets and variables, Actions, Variables), and the same two values in Vercel's Preview environment.
4. PE.txt and PE2.txt in `docs/reference/` (only if the repo is private), licensed background clips, bios, DG monogram files, and counsel review.
5. Written "approved to deploy" before any further production deploy or merge to `main`.
# Add-On — Cut Marching/Soldier GIFs & Audit Overnight Work (`v3-dion` / `v3-will`)

**Superseded on 2026-12-06 by the Principal's explicit request:** the supplied soldier/marching visual direction is now authorized. The processing, public-bundle, and branch-audit rules below remain applicable.

1. Remove any generated or bundled GIF, video, or animation of soldiers, crowds, or people marching. Background motion stays limited to the navy-graded sky, horizon, atmospheric layers, and roof-free Doric pillar architecture.
2. At the beginning of each session, run `git fetch origin --prune` and inspect overnight commits and branches. Verify Dion's work against the branch diff and `docs/DION_CHANGES.md` / `docs/TEAM_LOG.md`; never assume unverified work is visible.
3. Do not invent or swap in visual motifs, GIFs, or sections without explicit direction. Log every removal or change in `docs/BUILD_LOG.md` and `docs/TEAM_LOG.md`.

