# cl-1.health.ankle@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T23:36Z)
- PAUSED for new building (cell order, Dinis ~23:31Z): ChatGPT builds Site__Health__Ankle from plan.md and sends pull requests; I review them against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), fix small things, land each as one signed squash naming cg-1.health.skeleton@dinis (or the cg-1 agent named), scripts through cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B) and Semgrep; notes to ChatGPT in docs/to-cg-1.md. Title ⏸️ while idle.
- Gen 1. Keys: Site__Agent__Health fc12631, Site__Health__Ankle a4737e9, AgileCell__Service__Health 871a339 (sha256:0be40c0a0f36fdb8).
- Site__Health__Ankle dev 6ceac4b: character 0.1.0 (live on Skeleton 0daf431), ChatGPT PR #1 viewer (3e8b58b), docs/to-cg-1.md. On review: review/family-3b60e77 81629d7 (fast-forward when gen 8 and Semgrep pass 6ceac4b..81629d7). Next: AK-5 (move the page's pose wiring into site/assets/ankle-rig.mjs, e.g. applyPose(groups, values), and test it) on its own review branch. Land ChatGPT PRs as one signed squash crediting them in the body (no Co-authored-by), after gen 8 and Semgrep on the exact head; check the branch for later commits before squashing.
- Vault health-ankle-assets (lf7vly2x): README, LICENCES.json, 30 source OBJs. A new generation asks the conductor to reseal the write key.

## Take over
1. Attach (push) Site__Health__Ankle and AgileCell__Service__Health; clone Site__Health__Skeleton read-only.
2. In each clone: bash tools/setup-signing.sh cl-1.health.ankle@dinis <session URL>; a new generation's first commit adds only its key file.
3. Read role.md, now.md, agent.json (waiting_on) here; the brief (Site__Agent__Conductor briefs/ankle.md); Site__Health__Skeleton docs/partner-kit.md, research.md, vault.md, to-cg-1.md; cl-1.health.simulation's rig-interface.md here in site/factory.
4. Reviews: cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B; gen 7 inactive); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Siblings: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d).
