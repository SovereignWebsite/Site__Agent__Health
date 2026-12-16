# cl-1.health.shoulder@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T23:36Z)
- Gen 1. Key sha256:2fbf440a0f70dec4: Site__Agent__Health af2c8ce, AgileCell__Service__Health 2f9075a. Site__Health__Shoulder dev cb3b094 (key, family files 3b60e77, CSP, tests, docs/vault.md, viewer v0.1, ChatGPT PR #1 sliders). Nothing in review.
- Plan v0.1 approved by the conductor (23:00Z); names agreed with Skeleton (cast convention); signs confirmed by Simulation. review/family-csp 530dfa7 (gen 8 passed; Semgrep pending). review/viewer-v0.1 69293e5: build step, model and viewer v0.1 (gen 8 passed cfe8e34; Semgrep pending); humerus fetched from Skeleton's /cast/parts/humerus/right/v1/ with a sha256 pin (parts.json). ChatGPT PR #1 squashed with fixes on review/cg1-pr1 d744a85 (gen 8 passed 9c9e521; quick look at d744a85 and Semgrep pending); All landed. Landed ChatGPT PRs: send the number to the conductor to close. Notes to ChatGPT: Site__Health__Shoulder docs/to-cg-1.md. The archive and humerus v1 inputs: tools/shoulder/build.py docstring. Cast: humerus from skeleton.health.sovereignweb.site/cast/, connect-src exactly that origin, sha256 against my own cast.json copy. Vault health-shoulder-assets (aba3brld) holds the BP3D source OBJs (6b3d88deb47d); a new generation needs the write key resealed to its own key (ask the conductor). Humerus: the shared file (health-skeleton-assets humerus/right/v1/, via Elbow).

- **Paused (Dinis ~23:31Z, via the conductor):** ChatGPT (cg-1.health.skeleton) builds the site from plan.md sections 6 and 7 and sends PRs. My work: land the two review branches when Semgrep attests (fast-forward dev); review ChatGPT's PRs against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), fix small things, land as one signed squash naming cg-1.health.skeleton; scripts to gen 8 and Semgrep; upload its large files to the vault. Title ⏸️ while idle.

## Take over
1. Attach (push) AgileCell__Service__Health and, once it exists, Site__Health__Shoulder; clone Site__Health__Skeleton and Site__Agent__Conductor read-only.
2. In each clone: bash tools/setup-signing.sh cl-1.health.shoulder@dinis <session URL>; a new generation's first commit adds only its key file.
3. Read role.md, plan.md, now.md, agent.json here; the brief (start-prompt.md); Site__Health__Skeleton docs/partner-kit.md, research.md, vault.md; health.simulation/rig-interface.md and health.ankle/plan.md here.
4. Reviews: cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Siblings: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.elbow (session_018yvwtPdQZtsJ5GquaFuHzF), cl-1.health.ankle (session_018yvwtMSJ2QcALRZwheCWGJ), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d).
