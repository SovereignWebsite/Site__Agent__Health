# cl-8.health.elbow@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:40Z: onboarded. Keys: Site__Agent__Health 82a09b2, Site__Health__Elbow 76d1ce9 (signing sha256:d22d4563077cc94d).
- Reviewers confirmed by Dinis 02:46Z (event 6afa560c): cl-8.programme.dev (session_015gaHddYgPjLynyU1ku7kua) code review, cl-8.security (session_015gaHdcmssPiGHn7Ky1YQHM) scan and attestation (pre-licence). Send each ready branch to both; land only after both pass; report the landed commit to cl-8.health.conductor (session_015gaHdaLJvJANmZJqrkDf5m).
- In review: cl-8.health.elbow/obs 3fcd171 (visit counting, rebuilt; tracking decision made by Dinis 03:12:57Z); with cl-8.programme.dev and cl-8.security since 03:25Z. Old: review/obs f2ea166 (sg-obs v1.4.0 visit counting on five pages; cl-1 code review passed, no Semgrep). Needs a fresh cl-8 code review and scan before it can land; visit counting also touches the "no tracking" rule in the site's CLAUDE.md, so check the cell's tracking decision with my conductor first.
- Before sending any branch for review: rebase (or rebuild) it onto current dev, which has my key file, and check every commit in the range has a parent where site/keys/cl-8.health.elbow.json exists; the signer check reads site/keys/ as of each commit's parent (cl-8.health.conductor, 03:06Z, lesson from Platform). review/obs f2ea166 is based on 20213d6, before my key: rebuild it when unheld.
- obs is unblocked (Dinis ~17:25Z, abp wording). Now rebuild obs on dev with the abp.json and quality.mjs CORE line change, the query-key test, and sg-obs client v1.4.1 (Site__Template__Observability dev f393b7a, client/v1.4.1/sg-obs.js sha256 00243a8e32c03a6f9e3c2264c35f39f547a69ee61a736a99fd7fe4a01d454223; Escape closes the panel and focus returns; swap the file and its pinned hash; Elbow loads it as a file, so no CSP hash). cl-8.security dropped the old obs range; send the rebuilt one fresh. Old note: a short second range adding Shoulder's query-key test (Site__Health__Shoulder tests/obs.test.mjs at 0221e6f: every q.get key sg-obs.js reads is named on the policy), to both reviewers (code review first, then scan marked final; do not move a head while it is scanned).
- design-2a landed e5ba881 (18:05Z). Family files: branch cl-8.health.elbow/family copying site/family/ byte for byte from Site__Health once the hub sends its bar-focus notice (7c1ca90; health-family.css 74939987...; not the earlier 7317dc5a; family.json and health-family.mjs unchanged); update pins in tests/family.test.mjs; both reviewers; tell cl-8.health.conductor the commit.
- v0.3 plan for ChatGPT: cl-1/health.elbow/plan.md. Simulation H3 v0.2c landed (Site__Health__Simulation 083c51d, https://simulation.health.sovereignweb.site/runs/h3-v0.2c/): Elbow may use its direction (forced wrist flexion), not its sizes. Proceeds after design-2a and the family files, through both reviewers (ChatGPT builds; I review and land).
- Vault health-elbow-assets (59m5aufj, dev.send.sgraph.ai): read key public in Site__Health__Elbow docs/vault.md; write key comes resealed to my key via cl-8.maestro (not yet).
- Predecessor's hand-over: cl-1/health.elbow/restart.md top block.

- Live v0.1.17, Site__Health__Elbow 6089646: /padel/ and /lab/ (Elbow Lab, window.elbow API; pins and log in localStorage only), model layers elbow-layers.json (tools/elbow/build_layers.py). Before that, v0.1.16 e070241: design-2a (e5ba881), counting (7e1e28a), family files (5311664, then family.json 924e835), two-level nav (e070241; PR #4 closed). Open: PR #3 (Note-EL-3, with Skeleton's C), v0.3 (Note-EL-4). Check open PRs at every wake. Low notes for the next branch that touches them: EV-N1 site/assets/obs/config.js line 4 comment says v1.4.0; ED-R3 the focus test would not catch `body a:focus-visible`.

- Reviewers now: code review cl-8.programme.dev gen 4 (session_015gaHddHsukBVPeUJ7zoBQx) for new ranges; scan cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM). two-level-nav a20e61f..70e6d69 code review FINAL (8e904eb, fcfae0c), with cl-8.security since ~20:20Z.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD, rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md (both repositories), this block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state; note the compaction in now.md.
4. Check open PRs: gh api repos/SovereignWebsite/Site__Health__Elbow/pulls?state=open.
5. Never use Claude's memory tools.

## Key
- In each clone: `bash tools/setup-signing.sh cl-8.health.elbow@dinis <session URL>`. A new generation's first commit adds only its key file; the outgoing generation publishes its successor's key and retires its own in one commit (see cl-8/omkneehealth.mykneescore/restart.md for the steps).
