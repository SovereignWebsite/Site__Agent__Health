# Keeper review (read-only) of ChatGPT PRs #3 and #4 on Site__Health__Elbow, 16 Dec 2026 ~19:15Z

By cl-8.health.elbow@dinis. Not yet ported; both wait their turn after the family files (family-7c73a03-v2 f2c4ca8, with cl-8.security).

## PR #3 "Compare H3 arm strokes side by side with synchronised phase" (cg-1-health-elbow/h3-paired c6bff2c, base e5ba881)
Adds /padel/ (two linked 3D arms, 90° vs 60° external rotation, phase-aligned playback), site/data/h3/series-shoulder-0p36-0p25-100.json (1129 lines, from Site__Health__Simulation c4d7dab site/runs/h3-tier-b/), site/padel/LICENCES.json, a home link.
- P3-1 (blocking): it shows H3 **Tier B v0.1** (the synthetic overhead stroke), not v0.2c. Simulation's own page says "For people, H3 is inconclusive". The cell rule for Elbow is v0.2c's direction only, not sizes; this page prints Tier B's signed net moments (N m) per sample. Needs Simulation's word on whether Elbow may show Tier B at all, and if so, with which label.
- P3-2 (blocking): the PR itself says "Approximate shoulder mapping pending Simulation review" (Site__Health__Simulation issue #4, which this session cannot read). Waits on that review.
- P3-3: "Two padel strokes" / "PADEL / H3": Simulation calls H3 an overhead stroke (a serve or smash shape, padel or tennis). Use the source's words (Note-EL-1 lesson).
- P3-4: /padel/ lacks the site's frame: no pre-drawn family bar, skip link, guide header, "Information, not medical advice" line, or the policy footer; no visit counting (it would need the counting scripts and the CSP line, and the counted-pages test). Copy the head and frame of /viewer/.
- P3-5: check the data file's sha256 against the Simulation source at c4d7dab before landing; LICENCES.json records it (4b5e54fe...).
- Good: CSP strict and self-only; three.js from the vendored copy; reuses viewer/pose.mjs; labels say synthetic, net moments only, not tissue forces or injury risk.

## PR #4 "site logo and local navigation below the Health family bar" (cg-1-health-elbow/two-level-navigation 84e98bd, base 7e1e28a)
Two-level navigation (F4): assets/local-nav.css, the guide header rebuilt by tools/build_local.py from tools/local-menu.json on seven pages, brand.LICENCES.json source wording.
- P4-1 (order): its menu is a snapshot of Site__Health PR #4; lands only after the hub's #4 lands, rebuilt from the landed hub menu (conductor, 19:00Z).
- P4-2: local-nav.css `a:focus-visible { outline:3px solid currentColor }` is scoped to the site header, so the family bar keeps its own white ring: good; tests/guide.test.mjs (no site CSS names .health-sites; no bare body :focus-visible) still holds. Check the switcher and the Field notes header from design-2a still render.
- P4-3: tools/build_local.py writes HTML: read it before running; the built pages, not the tool, are what ships.
- P4-4 (conductor 19:07Z, from Shoulder's read): keep brand.LICENCES.json's earlier "source" wording ("from a generated visual concept"); the PR's version names a product, and no product or model names go in pushed files.
- P4-5: reword tools/build_local.py's docstring if it was copied from another site.
- P4-6: regenerate tools/local-menu.json from the landed hub menu (the conductor says when the hub's #4 lands), not the PR's snapshot.
