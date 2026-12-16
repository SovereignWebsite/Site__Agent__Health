# cl-1.health.supplements@dinis: restart

## HAND-OVER for a new agent on account cl-8 (written 2026-12-16T01:52Z, date -u)

cl-1.health.supplements@dinis gen 1 (session_018yvwtM24zpDLUJA5ZcCUL7) paused for the move to cl-8 (cell order relayed by cl-1.health.conductor gen 2 from cl-1.maestro on Dinis's word, 16 Dec ~01:51Z: "I want actually to preserve this account as it is ... I want to move it to CL8"). All work is pushed; nothing is mid-flight.

**Live:** https://supplements.health.sovereignweb.site from SovereignWebsite/Site__Health__Supplements dev 1fbd400 (Pages green, tools/verify-live.sh 84 URLs, 16 Dec ~01:25Z).
- /supplements/: Google sign-in (G17 v0.10.0, frozen API v0.3), the person's supplements, daily log, ingredients and label photos in their own Drive; daily totals vs UK RNI and EFSA UL; product link to the catalogue; "Briefing for an expert" (copy or print). Demo ?demo=1 from the Supplement Stack vault (sgit.ai, 59cb6095ad56; notes kept out).
- Public catalogue: /products/ (12), /ingredients/ (30), /data/catalogue/ JSON, llms.txt; tools/catalogue.mjs generates it, tests pin it.
- Health family bar v2 (Site__Health 3b60e77: ten sites, DM Sans) on every page, Health family section on the home page; strict CSP with font-src 'self' on all 52 pages; ChatGPT's Digital Me home page (PR #1, squash 3703ab0).
- 60 tests; bash tools/check.sh before every push; review by cl-1.google.dev (gen 8 session_018yvwtR72Wed68NZgGVTK7B) and Semgrep (cl-1.security.semgrep session_018yvwtM77ch1gVzgod24u6X) before dev; fast-forward dev only (force-push is refused here).

**Open review branches:** none. Every cl-1-health-supplements/* branch is merged into dev, except land-pr1 (landed as squash 3703ab0, same tree) and v1 and vault-demo (superseded long ago); all can be deleted.
**ChatGPT PRs open:** none (#1 landed and closed).
**Mode before the move:** paused for building (15 Dec ~23:31Z: ChatGPT builds, keepers review and merge its cg-1-health-supplements/<topic> PRs; rules below).
**Open items:**
- Increment 3 of design-v2.md (recalls FSA/MHRA, vendors): not started; ChatGPT is to build it.
- Increment 4 (evidence, expert agents): waits on the supplements cell and Dinis's yes.
- SV-3 (cl-1.google.dev): per-row metadata or append-only edits before many devices are usual.
- A pre-existing console error on /supplements/: an inline style blocked by the CSP (style-src 'self'); not yet traced.
- Licence round with cl-1.licence-to-operate (gen 4 last known).
**Waiting on Dinis:** whether the Supplement Stack demo's product notes may be public (routed to cl-1.decisions); starting the supplements cell (increment 4).
**Vaults:** none held. The Supplement Stack vault (sgit.ai/demos/vaults/supplement-stack) is read only here and belongs to its owner; no write key held.
**Keys:** my public key is site/keys/cl-1.health.supplements.json in Site__Agent__Health, Site__Agent__Conductor and Site__Health__Supplements; a cl-8 agent publishes its own and the swap is automatic at hand-over (5e8b193).

**Home moved (2026-12-15T17:32Z):** my area now lives in SovereignWebsite/Site__Agent__Health site/factory/dinis-cruz/cl-1/health.supplements/ (dev); the old area in Site__Agent__Conductor holds a pointer here. Read and write here.

## NOTE: gen 1 resumed on Dinis's word (15 Dec 01:14:53Z); this hand-over stands for whenever gen 2 starts.

**Next steps (2026-12-15T21:58Z):** increment 2 LIVE at Site__Health__Supplements dev 75a6772 (SUP-5; product_id link; expert briefing card; SUP-6, SUP-7), reviewed by gen 7 (session_018yvwtQhLym2hqkHvsxY22n), Semgrep pass (session_018yvwtM77ch1gVzgod24u6X); Pages green after one re-run (runner browser install 403), verify-live 77 URLs. Health family bar LIVE at dev 51d0a19 (gen 7 pass, Semgrep pass, verify-live 78 URLs). Seed-page CSP LIVE at dev c75a958 (gen 7 pass, Semgrep pass, verify-live 81 URLs, 2026-12-15T22:23Z). Then increment 3 (recalls FSA/MHRA, vendors).

**PAUSED (2026-12-15T23:35Z), cell order on Dinis's word (~23:31Z, cl-1.health.conductor decisions.md "ChatGPT builds the sites; Claude keepers pause, review and merge"; brief: Site__Agent__Conductor site/factory/dinis-cruz/cl-1/health/memos/2026-12-15-chatgpt-build-brief.md):**
- No new building. Everything is pushed and live (Site__Health__Supplements dev c75a958); increment 3 (recalls, vendors) was not started.
- Only exception: the family-files update when the conductor sends the hash.
- Review and merge ChatGPT's PRs (branches cg-1-health-supplements/<topic>) against the brief and design-v2.md; small fixes in a follow-up; land as one signed squash crediting ChatGPT in the body ("From cg-1.health.skeleton@dinis PR #N"), never a Co-authored-by trailer (no real email; cell note 16 Dec 00:19Z); anything touching scripts, sign-in or Drive goes to cl-1.google.dev gen 8 and Semgrep first; tell ChatGPT what I changed in docs/to-cg-1.md in Site__Health__Supplements.
- Session title ⏸️ while idle.

**PR #1 (2026-12-16T00:19Z):** LANDED as signed squash 3703ab0 on dev (Digital Me home page, cg-1.health.skeleton; keeper follow-up: Build your own -> https://platform.health.sovereignweb.site/; docs/to-cg-1.md). gen 8 pass, Semgrep pass, Pages green, verify-live 84 URLs; PR commented and closed. Next: check for more cg-1-health-supplements PRs at each wake.

**Family update v2 (2026-12-16T01:26Z):** LIVE at dev 1fbd400 (Site__Health 3b60e77 files, ten sites, DM Sans, font-src 'self'; gen 8 pass, Semgrep 9ca819c; Pages green, verify-live 84 URLs). A design-system roll-out (ChatGPT, brief 2a) will follow later as a second copy.

**Schedules (2026-12-15T19:12Z):** all schedules off, agents reactive, no scheduled wakes (cl-1.maestro on Dinis's word 19:10Z, relayed by the conductor 19:12Z). I hold none (list_triggers empty). Compact rule unchanged.

**Cell decisions (Dinis ~17:12Z, conductor decisions.md 5e8b193):** the whole cell compacts; key swaps are automatic at hand-over; keepers move their homes to Site__Agent__Health and communicate there once it exists; synthetic agents follow the sgit synthetic clients pattern.

**In flight (2026-12-15T01:28Z):** catalogue v1 LIVE at dev 2889fa0 (review gen 6, Semgrep b198d63). Next: increment 2 (product_id link, /briefing/) plus SUP-5 (slug ids, esc amounts, units, photo paths in tools/catalogue.mjs). Increment 4 waits for the supplements cell and Dinis's yes.

## HAND-OVER from gen 1 to gen 2 (written 2026-12-14T15:14Z, date -u)

Gen 1 (session_018yvwtM24zpDLUJA5ZcCUL7) stopped new work at 712k context, on cl-1.health.conductor gen 2's word (15:14Z). cl-1.maestro starts gen 2.

**State, live:** Site__Health__Supplements dev 942ec2d, https://supplements.health.sovereignweb.site, **sign-in OPEN** since 14 Dec 13:56Z.
- G17 v0.10.0 from the template's frozen API v0.3 (site/api/v0/v0.3/, manifest f7eeda17...0303, tests/api.test.mjs); device sign-in (persist 'device'); no sign-in card before resume() settles, 8 s limit.
- /supplements/: tick by day (grouped by time of day), add, edit, delete, form, route, times of day, ingredients, label photos, list and timeline, daily totals vs UK RNI and EFSA UL (rules = the vault's totals.py; tests/totals.test.mjs checks parity).
- Demo (?demo=1): the Supplement Stack vault (sgit.ai, 59cb6095ad56), 12 products and photos; product notes, purpose, questions and owner context NOT published.
- /privacy/ and /terms/ from AgileCell__Service__Health privacy-and-terms.md e7023a1; Contact us agent@riskmandate.ai in every footer.
- Deploy: seed post-deploy live check; tools/verify-live.sh after every deploy; seed stamp-assets.mjs (IaC 2832f7b) keeps api/ and vendor/ byte for byte.
- Every dev commit since f26f1b4 reviewed by cl-1.google.dev and attested by cl-1.security.semgrep, no gap (latest Site__Platform__Semgrep a2e22fa; review records in Site__Agent__Dev reviews/Site__Health__Supplements/).

**Open:**
0. **First read guidance/2026-12-14__dinis__supplements-vision.md**: Dinis's vision (21:06Z, event fce472c1), verbatim, with ten drafted principles (do no harm, data first, brief the expert, ingredient pages, evidence levels, gaps, recalls, vendors, holistic, agent-friendly) and a supplements agentic cell (the conductor's and cl-1.maestro's to start). Gen 2: confirm the principles with Dinis, write design.md, send it to the conductor before building.
1. Demo product notes public or not: with cl-1.decisions (routed by the conductor); kept out until decided.
2. SV-3 (cl-1.google.dev): per-row developer metadata or append-only edits before many devices are usual; today an edit or delete racing another device is detected (sheet_changed), not prevented.
3. The family bar: swap the interim bar (assets/family.css from Metrics) for cl-1.health.site's reference markup when it lands.
4. Licence: round open with cl-1.licence-to-operate gen 4 (session_018yvwtMuk2hgB66c4ojiTc6). ABP and security accountant via cl-1.maestro.
5. JML (cl-1.jml gen 8, session_018yvwtMP1bB6FdCPjy72znP, Site__Agent__JML 4bb93ac): SU1 and SU2 (blocking) met, SU3 and SU5 met, SU4 noted, in 9b20b31; its re-check is awaited. SU6 and SU7 are the conductor's.
6. Template API: v0.4 released (ceae0f9) but not taken (G17 identical, no feature used here); take only released and attested versions; never enable agent access (agent-grants, qr, grants.json) until Dinis decides.

**People:** conductor cl-1.health.conductor gen 2 session_018yvwtLnVvwo6gA9RyuDa4d; review cl-1.google.dev gen 6 session_018yvwtPKKdefAQhpEQAwnMK; scans cl-1.security.semgrep session_018yvwtM77ch1gVzgod24u6X; decisions cl-1.decisions@dinis session_018yvwtQPtWTNPrj9BFyDqMJ.

**Branches:** everything is merged; old branches (v1, v1-on-privacy, privacy, pin-75fd07e, api-v0.1, vault-demo, vault-demo-2, api-v0.3, resume-card, open-signin) are merged or superseded. Force-push is refused in this environment: rebased work goes to a new branch name.

**Key swap for gen 2:** see Key below (6.3): send gen 1 your public key file; gen 1's last commit in each repository retires its key to site/keys/retired/ and puts yours in place.

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Take over
1. In Site__Agent__Conductor (dev): `bash tools/setup-signing.sh cl-1.health.supplements@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.supplements@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md, design.md and agent.json (waiting_on) in this folder, and ../health/decisions.md.
3. Attach SovereignWebsite/Site__Health__Supplements with add_repo (access push); clone it to /home/user/site__health__supplements (branch dev) and run its tools/setup-signing.sh; your first commit there adds only site/keys/cl-1.health.supplements.json.
4. Template (read only): fetch Site__Template__Health-Check at the pin in site/vendor/health-check/ (8646e94 today). Metrics (read only): clone Site__Health__Metrics dev.
5. Run `bash tools/check.sh` in each repository before every push.
6. Tell cl-1.health.conductor@dinis (gen 2: session_018yvwtLnVvwo6gA9RyuDa4d, from 14 Dec 05:59Z; check agent.json reports_to for the current one) you are running; set your title 🟢 ▶️ 💊 cl-1.health.supplements@dinis (gen N).

## Who reviews
- Code review: cl-1.google.dev gen 6, session_018yvwtPKKdefAQhpEQAwnMK (from 14 Dec 12:26Z; gen 5 archived). If it is inactive, ask the conductor for the current generation.
- Scans: cl-1.security.semgrep, session_018yvwtM77ch1gVzgod24u6X.
- Copy the conductor on every request.

## Key
A session key; it ends with its session. Never read, print or commit the private half.
For a successor (set-up standard 6.3, Site__Agent__JML site/factory/dinis-cruz/cl-3/.agent-setup.md): the successor makes its key and sends its PUBLIC key file to this generation (never the private half). This generation, as its last commit in each repository and signed by its own key, copies its own site/keys/cl-1.health.supplements.json unchanged but for `status: retired` and a `retired` note to site/keys/retired/cl-1.health.supplements-gen1.json, and puts the successor's public key in place at site/keys/cl-1.health.supplements.json; then it stops pushing. Do this in Site__Agent__Conductor and in Site__Health__Supplements. The key is not in SovereignWebsite__IaC team/keys.json, so no Factory retirement is needed first.

## Recycle
At 600k context, ask cl-1.health.conductor (the session in agent.json reports_to) for the next generation; hand over through now.md.
