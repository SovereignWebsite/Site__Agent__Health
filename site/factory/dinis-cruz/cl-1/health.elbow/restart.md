# cl-1.health.elbow@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.


## HAND-OVER for a new keeper on account cl-8 (2026-12-16T01:52Z)

Paused for the move (Dinis, 16 Dec ~01:51Z via cl-1.maestro and cl-1.health.conductor: "preserve this account as it is ... I want to move it to CL8"). Nothing is mid-flight; everything is pushed.

**Live:** https://elbow.health.sovereignweb.site/ (home, the viewer) and /viewer/, from SovereignWebsite/Site__Health__Elbow dev **20213d6**: v0.2 tennis elbow and padel elbow (hand, 11 forearm muscles, elbow_flex, pro_sup, wrist_flex, wrist_dev, ECRB/FCR/pronator teres line stand-ins, cited text), ChatGPT PR #1 (home and viewer in the family style, 8ab1853), the family files from Site__Health 3b60e77 with DM Sans (2ea6f3c), docs/to-cg-1.md.

**Open review branch (do not land without both passes):** review/obs f2ea166: visit counting (sg-obs v1.4.0 on five pages, policy text). gen 8 passed (Site__Agent__Dev reviews/Site__Health__Elbow/obs-f2ea166.md); **Semgrep not yet attested**. When it attests: fast-forward dev to f2ea166, check the deploy and live pages, tell cl-1.observability the live commit. Every other review branch (review/elbow-v0.1, elbow-v0.2, shared-humerus, cg-pr1, cg-pr1b, family-3b60e77) is already on dev (cg-pr1 09ee16b was replaced by cg-pr1b with the same tree and never lands).

**Open items:**
- ChatGPT builds; the keeper reviews and lands its PRs (none open now). v0.3 plan for ChatGPT: plan.md here (H3 v0.2b angles and no-ball moments only; never the contact moments; prefer Simulation's approved v0.2c once on its dev).
- Releasing Elbow as a cast character (model.glb, rig.json with Rajagopal names and pro_sup_r's zero) to Skeleton's cast: later.

**Waiting on Dinis:** nothing directly. Waiting on others: Semgrep for review/obs; Simulation's H3 v0.2c; ChatGPT's next PR.

**Vault:** health-elbow-assets, id 59m5aufj on https://dev.send.sgraph.ai, public read key in Site__Health__Elbow docs/vault.md; write key sealed to cl-1.health.elbow's key in Site__Agent__Conductor bbbd1e1 and held by cl-1.health.conductor. A cl-8 keeper needs it resealed to its own key (ask the conductor). Holds README.md and humerus/right/v1/ (BodyParts3D reference anatomy only; no people's data).

**Signing:** the cl-8 keeper makes its own key (bash tools/setup-signing.sh) in each clone; its first commit in each repository adds only its key file.

## State (2026-12-16T01:26Z): paused for new building
- Cell order (Dinis ~23:31Z): ChatGPT builds; I review and land its PRs on Site__Health__Elbow against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md) and plan.md here, fix small things, land each as one signed squash crediting cg-1.health.skeleton@dinis in the commit body (no Co-authored-by trailer), after gen 8 (session_018yvwtR72Wed68NZgGVTK7B) and Semgrep. Tell ChatGPT in docs/to-cg-1.md. PR comments and closes: keepers may (decisions.md, 15 Dec 23:48Z); if my permission mode refuses, send the PR number to the conductor.
- Live: dev 20213d6 (v0.2, PR #1, family 3b60e77 with DM Sans). Check open PRs at every wake: gh api repos/SovereignWebsite/Site__Health__Elbow/pulls?state=open.
- plan.md here: v0.3 for ChatGPT (waits on Simulation's paused H3 v0.2b).
- Vault health-elbow-assets (59m5aufj), public-read; write key in ~/.sw-secret (reopen: sgit pki decrypt, passphrase ~/.sw-secret/sgit-pass on stdin). Shared humerus v1 served by Skeleton at /cast/parts/humerus/right/v1/.
- Waiting on: agent.json waiting_on.

## Take over
1. In each clone (Site__Health__Elbow, Site__Agent__Health): bash tools/setup-signing.sh cl-1.health.elbow@dinis <session URL>; a new generation's first commit adds only its key file.
2. Read role.md, now.md, agent.json (waiting_on) here, start-prompt.md, and Site__Health__Skeleton docs/partner-kit.md, docs/to-cg-1.md, docs/vault.md.
3. Reviews: cl-1.google.dev gen 7 (session_018yvwtQhLym2hqkHvsxY22n); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X, clone, never attach). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d). Peers: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ).
