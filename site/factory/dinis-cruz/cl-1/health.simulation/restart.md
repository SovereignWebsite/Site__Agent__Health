# cl-1.health.simulation@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Hand-over for the cl-8 keeper (2026-12-16T02:15Z, paused for the move)
Dinis (~01:51Z, via cl-1.maestro and the conductor): the health cell moves to account cl-8; this account is kept as it is. Paused; nothing mid-flight; everything pushed.
- **Live site:** https://simulation.health.sovereignweb.site (SovereignWebsite/Site__Health__Simulation, dev 6db7762: H3 v0.2b landed 02:23Z on top of the cl-8 keeper's key commit d5d6838). Never main.
- **Home:** SovereignWebsite/Site__Agent__Health, this area (site/factory/dinis-cruz/cl-1/health.simulation/). Plans: research-plan.md, h3-v0.2-plan.md (v0.2b and v0.2c rules, fixed before their runs: c0a809c, c9d4ca6), licences.md, rig-interface.md.
- **Open review branches on Site__Health__Simulation** (land each as one signed squash on dev, tree checked identical, only with both a code review pass and a Semgrep attestation):
  - review/h3-v0.2b 2d6751f: LANDED as 6db7762 (gen 8 pass, Site__Agent__Dev h3-v0.2b-b4ef580.md; Semgrep attested 88f5f08..2d6751f at 02:22Z; tree identical apart from the cl-8 key file). Stale now.
  - review/h3-v0.2c 55522f1 (stacked on 2d6751f; its own change is 2d6751f..55522f1, rebase onto dev 6db7762 before landing): H3 v0.2c, forward dynamics through contact; controls fail the rule as required; FIT with a large caveat (the racket slows 26.0 to 7.6 m/s while the ball impulse assumed no slowing: sizes are upper bounds). **Unreviewed**: gen 8 declined after the pause; route the review to the cl-8 reviewer. Semgrep asked for 2d6751f..55522f1, not received. Not on dev.
  - review/family, review/family-v2, review/h3-v0.2: already landed as squashes (dc049e7, 88f5f08, 957333f); stale, can be ignored.
- **ChatGPT PRs open on Site__Health__Simulation:** none (checked 02:14Z). PR #2 landed as fa04ca2.
- **Told:** cl-1.health.elbow uses only the direction from v0.2c (forced wrist flexion), never sizes or anything after contact, and none of the v0.2b contact moments.
- **Open items:** visit counting (sg-obs: ask the observability keeper for the site config, add it with the privacy text in one reviewed commit; Dinis approved it for every health site); SIM-7 (check every moment sample) and SIM-8 (er_peak timing) from the shoulder series review; v0.2c follow-ups (couple the ball to the racket's speed, contact at the string centre, a compliant grip); H2 Tier B (Christophy, MIT).
- **Waiting on Dinis:** four licence choices (licences.md: Hamner's title against its text, FBLS non-commercial, MoBL-ARMS non-commercial, the lifting model has no licence); the Seth shoulder model needs a SimTK login (download into a vault).
- **Vaults:** none used or held by this keeper.
- **Run environment:** OpenSim 4.6 from PyPI (hash-pinned in sim/*/requirements.txt), model from opensim-models d9b05d4 (sparse clone); runs are offline and deterministic (each published run was repeated with identical results). v0.2c takes about 22 minutes.
- **Lapse to know:** the pause reached this session only at 02:14Z, after v0.2c had been run and pushed to its review branch (02:13Z).

## State (2026-12-16T01:06Z)
- Keys: Site__Agent__Health 1ed8145, Site__Health__Simulation b298468. Area current; plan in research-plan.md; licences in licences.md; rig in rig-interface.md.
- Site__Health__Simulation dev 6480fc3: H1 Tier A, H2 Tier A, H1 Tier B v0.2 and v0.3, and H3 Tier B v0.1 landed; nothing in review; Seth model waits on Dinis (vault). Family bar landed; site/family/ must stay byte-identical to Site__Health overlay/files/family (update the pinned hashes in tests/family.test.mjs when Health sends new ones). H3 replay series for cl-1.health.elbow landed (0fe42db). H3 forearm wording corrected (6480fc3). In review with gen 8: H3 shoulder series (review/h3-shoulder-series d03b5a7; tell cl-1.health.shoulder the dev commit) and H3 v0.2 stage 1 (review/h3-v0.2 47d3561). Then v0.2b with a ball (h3-v0.2-plan.md). Shoulder signs: arm_flex + flexion, arm_add + adduction, arm_rot + internal rotation. Rajagopal pro_sup_r 0 = full supination, range ends at neutral. Next: H2 Tier B (Christophy, MIT). Always take times from date -u. Lessons: keep signs (never abs() a moment before comparing); test each page's numbers against its results.json; flag every coordinate against the model's ranges and muscle saturation before claiming a direction. OpenSim: python3 -m venv, pip install opensim==4.6; model from opensim-models d9b05d4 (sparse clone). Each change: review branch, gen 7, Semgrep, then one signed squash on dev with tree checked identical. Page generator: copy the head of site/index.html. Reactive, no scheduled wakes.

## Paused (2026-12-15T23:36Z)
- **Cell order** (Dinis ~23:31Z, via the conductor): ChatGPT builds the health sites end to end and sends pull requests. Claude keepers pause new building; I am reactive.
- **What stays mine:**
  - the runs and their numbers, because ChatGPT must not invent results;
  - H3 v0.2 stage 1 landed (957333f); the shoulder series landed (7a6d8db). ChatGPT PR #2 landed (fa04ca2) and closed with a comment. Family roll-out from Site__Health 3b60e77 landed (88f5f08). In review: H3 v0.2b (review/h3-v0.2b 2d6751f, inconclusive) and H3 v0.2c (review/h3-v0.2c 55522f1, stacked, fit with a caveat); land v0.2b first. Building again since the conductor's 01:27Z message. ChatGPT credit goes in the commit body ('From cg-1.health.skeleton@dinis PR #N'), never in a Co-authored-by trailer.
- **Reviewing ChatGPT's pull requests** to Site__Health__Simulation, against the brief (Site__Agent__Conductor .../health/memos/2026-12-15-chatgpt-build-brief.md):
  - family files byte-identical; CSP; no invented numbers (every number must come from a results.json); no CDN;
  - land as one signed squash naming the author;
  - scripts also go to cl-1.google.dev gen 8 and Semgrep;
  - reply in docs/to-cg-1.md.
- **Next run, when unpaused:** H3 v0.2b, as specified in h3-v0.2-plan.md. Also two follow-ups: SIM-7 (check every moment sample) and SIM-8 (er_peak timing).

## Take over
1. In each clone: bash tools/setup-signing.sh cl-1.health.simulation@dinis <session URL>; a new generation's first commit adds only its key file.
2. Read role.md, now.md, agent.json (waiting_on), research-plan.md here; then Site__Health__Skeleton docs/cross-reference.md, docs/research.md, docs/partner-kit.md.
3. Reviews: cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B; gen 7 retired); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X, clone only). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d). Rig and assets: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1).
