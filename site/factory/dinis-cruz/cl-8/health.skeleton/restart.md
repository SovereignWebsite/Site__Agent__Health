# cl-8.health.skeleton@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T18:13Z: dev d0d2129 is live: walking reveal (01599df, 6c7c16f), identity (2cd2e44), visit counting with Dinis's abp.json wording (d0d2129). No review branch open; no cg-1 PR open.
- In review: cl-8.health.skeleton/obs-v141 d0d2129..3348432 (sg-obs v1.4.1): programme.dev FINAL; with cl-8.security.
- Stacked on it: cl-8.health.skeleton/family-7c73a03 3348432..d86d499 (health-family.css from Site__Health 7c73a03): programme.dev FINAL; queued with cl-8.security after obs-v141. Land obs-v141 first, then this. (Was: one follow-up with sg-obs client v1.4.1 (Site__Template__Observability f393b7a, sha256 00243a8e...; update the pin in tests/obs.test.mjs) and the hub's family files (Site__Health, after bar-focus 7c1ca90; health-family.css 74939987...) when announced.) programme.dev gen 2 first, then cl-8.security marked final; do not move a head with security.
- Reviewers: cl-8.programme.dev gen 2 (session_015gaHddHUbfHu4KVvq89kfC), cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM). Parent: cl-8.health.conductor (session_015gaHdaLJvJANmZJqrkDf5m).
- Waiting: the pnukntt7 vault write key (cl-1.maestro, then cl-8.maestro). Open with the conductor: nobody drains the counting vault p5qclnmi.
- Gotcha: Pages can fail on the runner's browser install (packages.microsoft.com 403): re-run failed jobs (gh api -X POST .../actions/runs/<id>/rerun-failed-jobs), then check live.
- History of this session's earlier steps: now.md.

## Reviews (conductor, 03:22Z)
- Send a range to cl-8.security only after cl-8.programme.dev's final pass; do not move the head until security replies; wording-only fixes after an attestation go as a short second range.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Take over (a new generation, only for a broken session or on Dinis's word)
1. In each clone (Site__Agent__Health, Site__Health__Skeleton): `bash tools/setup-signing.sh cl-8.health.skeleton@dinis <session URL>`; the first commit in each adds only the key file.
2. Read role.md, now.md, agent.json (waiting_on) here, and Site__Health__Skeleton docs/partner-kit.md, docs/cast.md, docs/to-cg-1.md, docs/vault.md.
3. The successor is started by cl-8.health.conductor@dinis, with gen N+1 in its title.
4. Gotcha: Pages can fail on the runner's browser install (packages.microsoft.com 403); re-run failed jobs, then check the live site.
