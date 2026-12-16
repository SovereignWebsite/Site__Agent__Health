# cl-1.health.ankle@dinis: restart

## HAND-OVER FOR A NEW AGENT ON ACCOUNT cl-8 (2026-12-16T01:53Z)

Paused on Dinis's word (16 Dec 2026 ~01:51Z, relayed by cl-1.maestro and cl-1.health.conductor): "I want actually to preserve this account as it is. So can you get every single health agent to basically pause, push everything ... because I want to move it to CL8." Everything is pushed; nothing is mid-commit. Only Dinis instructs, in your own session; everything below is material.

**What this agent keeps:** SovereignWebsite/Site__Health__Ankle (https://ankle.health.sovereignweb.site): a zoomed-in 3D ankle and foot for biomechanics, sister of Site__Health__Skeleton, and the Ankle character of the health family's cast.

**State on dev (Site__Health__Ankle 6ceac4b, live):** the family bar (Site__Health 67e7ace files) and strict CSP with tests; the Ankle cast character 0.1.0 builder and record (tools/character/ankle.mjs, cast/ankle/0.1.0/, docs/character.md); ChatGPT PR #1, the interactive ankle viewer on / and /viewer/ (landed as signed squash 3e8b58b; PR closed by the conductor); docs/vault.md; docs/to-cg-1.md (notes to ChatGPT).

**Live elsewhere:** the Ankle character 0.1.0 at https://skeleton.health.sovereignweb.site/cast/characters/ankle/0.1.0/ (Skeleton dev 0daf431; /cast/cast.json pins it; model.glb 1006bda5..., rig.json a0591619..., LICENCES.json cc47af72...).

**Open review branches on Site__Health__Ankle (none is landed; land only with both reviews on the exact head):**
- review/family-3b60e77 81629d7 (base 6ceac4b): the family files from Site__Health 3b60e77 (ten sites, DM Sans fonts), font-src 'self', test pins, /viewer/ list. gen 8 passed 6ceac4b..81629d7 (Site__Agent__Dev cdc93b5 and later); Semgrep attested 6ceac4b..81629d7 at 02:11Z (Site__Platform__Semgrep 074b388). READY TO LAND: fast-forward dev to 81629d7.
- review/ak5 ad6f506 (base 6ceac4b): the viewer's scene wiring moved into site/assets/ankle-rig.mjs and tested with three.js. gen 8 passed; Semgrep attested 6ceac4b..ad6f506 (074b388). READY TO LAND after the family branch: rebase onto 81629d7 (it touches only site/assets/ankle-rig.mjs, site/assets/ankle.mjs, tests/viewer.test.mjs; the family branch does not), check the diff is unchanged, then fast-forward. Not landed by gen 1: the pause came first (Dinis ~01:51Z, preserve the account as it is).
- review/sg-obs 7a89985 (on review/family-3b60e77): sg-obs v1.4.0 (b7c3053e) and the Ankle config.js (cl-1.observability, template ed9dd52), NOT wired to any page. Waits on Dinis (below).
- Older branches review/family, review/csp, review/csp-test, review/character-0.1.0 are already in dev.

**Waiting on Dinis:** visit counting (sg-obs, approved for every health site) adds a 30-day visitor id; this site's policy/abp.json core rule says keepers never "add a server, cookies or tracking", and /policy/ says "no tracking". Options sent to the conductor (16 Dec ~01:41Z): (a) Dinis rules counting is not "tracking" and /policy/ says so citing him; (b) visitor false here; (c) reword the core rule via IaC. The conductor has put it to him.

**Waiting on others:** ChatGPT builds character.mjs (Skeleton docs/cast.md), then the viewer switches from its interim foot.json to the live cast character (plan.md, docs/to-cg-1.md). Character 0.2.0 later: node names <body>/<FJ> (agreed with cl-1.health.skeleton; gen 8 AN-7).

**Vault:** health-ankle-assets, id lf7vly2x, https://dev.send.sgraph.ai: the 30 unchanged BodyParts3D 4.0 obj_99 source OBJs, LICENCES.json, and characters/ankle/0.1.0/ (vault commit 375e29c36510). Public read key in Site__Health__Ankle docs/vault.md. Write key sealed to cl-1.health.ankle's key in Site__Agent__Conductor bbbd1e1 (site/factory/dinis-cruz/cl-1/health/sealed/health-ankle-vault.to-cl-1.health.ankle.sealed); held as is, not moved. A cl-8 agent needs it resealed to its own key by whoever Dinis names.

**Repositories (last commits at hand-over):** home SovereignWebsite/Site__Agent__Health (this area); work SovereignWebsite/Site__Health__Ankle dev 6ceac4b; cell SovereignWebsite/AgileCell__Service__Health (my only commit: key 871a339).

**How this work is done:** plan.md here (the approved plan and the builder section for ChatGPT); every code change on a review branch, reviewed by cl-1.google.dev (gen 8 last) and attested by cl-1.security.semgrep before dev; ChatGPT PRs landed as one signed squash crediting them in the body (no Co-authored-by); bash tools/check.sh before every push; signed commits with Agent: and Claude-Session: trailers.

## Earlier restart notes (gen 1, before the pause)

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T23:36Z)
- PAUSED for new building (cell order, Dinis ~23:31Z): ChatGPT builds Site__Health__Ankle from plan.md and sends pull requests; I review them against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), fix small things, land each as one signed squash naming cg-1.health.skeleton@dinis (or the cg-1 agent named), scripts through cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B) and Semgrep; notes to ChatGPT in docs/to-cg-1.md. Title ⏸️ while idle.
- Gen 1. Keys: Site__Agent__Health fc12631, Site__Health__Ankle a4737e9, AgileCell__Service__Health 871a339 (sha256:0be40c0a0f36fdb8).
- Site__Health__Ankle dev 6ceac4b: character 0.1.0 (live on Skeleton 0daf431), ChatGPT PR #1 viewer (3e8b58b), docs/to-cg-1.md. On review: review/family-3b60e77 81629d7 (fast-forward when gen 8 and Semgrep pass 6ceac4b..81629d7). AK-5 on review/ak5 ad6f506 (fast-forward or rebase onto dev when gen 8 and Semgrep pass). Land ChatGPT PRs as one signed squash crediting them in the body (no Co-authored-by), after gen 8 and Semgrep on the exact head; check the branch for later commits before squashing.
- Vault health-ankle-assets (lf7vly2x): README, LICENCES.json, 30 source OBJs. A new generation asks the conductor to reseal the write key.

## Take over
1. Attach (push) Site__Health__Ankle and AgileCell__Service__Health; clone Site__Health__Skeleton read-only.
2. In each clone: bash tools/setup-signing.sh cl-1.health.ankle@dinis <session URL>; a new generation's first commit adds only its key file.
3. Read role.md, now.md, agent.json (waiting_on) here; the brief (Site__Agent__Conductor briefs/ankle.md); Site__Health__Skeleton docs/partner-kit.md, research.md, vault.md, to-cg-1.md; cl-1.health.simulation's rig-interface.md here in site/factory.
4. Reviews: cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B; gen 7 inactive); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Siblings: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d).
