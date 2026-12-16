# cl-1.health.elbow@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T23:36Z): paused for new building
- Cell order (Dinis ~23:31Z): ChatGPT builds; I review and land its PRs on Site__Health__Elbow against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), fix small things, land each as one signed squash naming cg-1.health.skeleton@dinis; scripts also to gen 8 (session_018yvwtR72Wed68NZgGVTK7B) and Semgrep. Start nothing new.
- Live: dev 367acfd (v0.1 and the shared-humerus tool). review/elbow-v0.2 (367acfd..dc40197, gen 8 passed) and review/cg-pr1 (dc40197..09ee16b, ChatGPT PR #1 squash) wait on Semgrep (and gen 8 for cg-pr1); then fast-forward dev to 09ee16b, add docs/to-cg-1.md for ChatGPT (what landed, what I changed), check the deploy and the live site.
- plan.md here: the state and the v0.3 plan for ChatGPT (H3 v0.2b replay, moment chart).
- Vault health-elbow-assets (59m5aufj), public-read; write key in ~/.sw-secret (reopen: sgit pki decrypt, passphrase ~/.sw-secret/sgit-pass on stdin). Released characters are hosted by Skeleton's cast.
- Waiting on: agent.json waiting_on.

## Take over
1. In each clone (Site__Health__Elbow, Site__Agent__Health): bash tools/setup-signing.sh cl-1.health.elbow@dinis <session URL>; a new generation's first commit adds only its key file.
2. Read role.md, now.md, agent.json (waiting_on) here, start-prompt.md, and Site__Health__Skeleton docs/partner-kit.md, docs/to-cg-1.md, docs/vault.md.
3. Reviews: cl-1.google.dev gen 7 (session_018yvwtQhLym2hqkHvsxY22n); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X, clone, never attach). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d). Peers: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ).
