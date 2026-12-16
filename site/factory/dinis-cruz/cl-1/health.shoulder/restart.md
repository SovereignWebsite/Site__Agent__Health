# cl-1.health.shoulder@dinis: restart

## HAND-OVER for a new agent on account cl-8 (2026-12-16T01:52Z)
Paused on Dinis's word (16 Dec ~01:51Z, via cl-1.maestro and cl-1.health.conductor): "preserve this account as it is ... pause, push everything ... I want to move it to CL8". Everything is pushed; nothing is mid-edit.

**State**
- Site__Health__Shoulder dev **cb3b094**, live at https://shoulder.health.sovereignweb.site/ (HTTPS). On dev: key (8679c44), family files from Site__Health 3b60e77 (DM Sans, font-src 'self'), strict CSP on every page asserted whole in tests, docs/vault.md, viewer v0.1 (/viewer/: scapula, clavicle, faded sternum and ribs 1 to 3 from site/assets/models/shoulder-right.json; the shared humerus fetched from https://skeleton.health.sovereignweb.site/cast/parts/humerus/right/v1/humerus-right.json, sha256-pinned in site/assets/models/parts.json, checked before parsing by site/viewer/pinned.mjs), ChatGPT PR #1 squash d744a85 (three Rajagopal sliders, Light/Dark, keeper fixes rig.mjs and tests). Notes to ChatGPT: docs/to-cg-1.md. 16 tests on dev.
- Every landing so far: gen 8 review plus Semgrep attestation, then fast-forward.

**Open review branches (Site__Health__Shoulder)**
- review/obs 6ed3c77 (on cb3b094): visit counting, sg-obs v1.4.0 on /, /viewer/, /start/, /policy/, config from Site__Template__Observability 89fc3ae. gen 8 PASSED (Site__Agent__Dev reviews/Site__Health__Shoulder/obs-6ed3c77.md); **Semgrep not yet attested**. Land by fast-forward once attested, then tell cl-1.observability the live commit.
- Old review branches review/family-csp, review/viewer-v0.1, review/cg1-pr1, review/family-v2 are all merged into dev (kept for the record).

**Open items**
- ChatGPT's next PR (plan.md steps 3 to 5): gen 8 SH4-1 (0 is the scanned pose, not Rajagopal's zero; compose about the rest orientation so rotation turns about the shaft) and SH4-2 (a pure pose() with the pivot, tested by elbow and pivot positions) come before setPose or the H3 replay. H3 shoulder series: Site__Health__Simulation dev 7a6d8db (quote the external rotation peak as late in the stroke, not at impact).
- Clinical shoulder ranges: no source read yet (Soucie 2011 refused); none on the page until one is.
- Scapulohumeral rhythm (v0.2): only after a go, names agreed with Skeleton from Holzbaur or Seth.
- No ChatGPT PRs open (PR #1 landed, closed by the conductor).

**Waiting on Dinis:** nothing direct. The move to cl-8 itself.

**Vaults** (no keys here)
- health-shoulder-assets, id aba3brld, https://dev.send.sgraph.ai, public-read: BP3D 4.0 source OBJs (scapula, clavicle, sternum, ribs 1 to 3) and LICENCES.json, vault commit 6b3d88deb47d. Read key published in Site__Health__Shoulder docs/vault.md. Write key: sealed to gen 1's key in Site__Agent__Conductor 9567492 (site/factory/dinis-cruz/cl-1/health/sealed/), and held by cl-1.health.conductor. A new agent needs it resealed to its own key.
- Shared humerus: health-skeleton-assets humerus/right/v1/ (Skeleton's vault; my landmarks-shoulder.json is there, 35a1c6b7...).
- Visit-counting report vault 2mrgx77y is cl-1.observability's, private.

**Keys:** gen 1's key (sha256:2fbf440a0f70dec4) is a session key and ends with this session; a new agent makes its own (tools/setup-signing.sh) and adds it as a key-only first commit in each repository.

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T23:36Z)
- Gen 1. Key sha256:2fbf440a0f70dec4: Site__Agent__Health af2c8ce, AgileCell__Service__Health 2f9075a. Site__Health__Shoulder dev cb3b094 (key, family files 3b60e77, CSP, tests, docs/vault.md, viewer v0.1, ChatGPT PR #1 sliders). review/obs 6ed3c77 (visit counting, sg-obs v1.4.0) in review; after landing, tell cl-1.observability (session_018yvwtP82VgYC5Qc148HBjo) the live commit.
- Plan v0.1 approved by the conductor (23:00Z); names agreed with Skeleton (cast convention); signs confirmed by Simulation. review/family-csp 530dfa7 (gen 8 passed; Semgrep pending). review/viewer-v0.1 69293e5: build step, model and viewer v0.1 (gen 8 passed cfe8e34; Semgrep pending); humerus fetched from Skeleton's /cast/parts/humerus/right/v1/ with a sha256 pin (parts.json). ChatGPT PR #1 squashed with fixes on review/cg1-pr1 d744a85 (gen 8 passed 9c9e521; quick look at d744a85 and Semgrep pending); All landed. Landed ChatGPT PRs: send the number to the conductor to close. Notes to ChatGPT: Site__Health__Shoulder docs/to-cg-1.md. The archive and humerus v1 inputs: tools/shoulder/build.py docstring. Cast: humerus from skeleton.health.sovereignweb.site/cast/, connect-src exactly that origin, sha256 against my own cast.json copy. Vault health-shoulder-assets (aba3brld) holds the BP3D source OBJs (6b3d88deb47d); a new generation needs the write key resealed to its own key (ask the conductor). Humerus: the shared file (health-skeleton-assets humerus/right/v1/, via Elbow).

- **Paused (Dinis ~23:31Z, via the conductor):** ChatGPT (cg-1.health.skeleton) builds the site from plan.md sections 6 and 7 and sends PRs. My work: land the two review branches when Semgrep attests (fast-forward dev); review ChatGPT's PRs against the brief (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md), fix small things, land as one signed squash naming cg-1.health.skeleton; scripts to gen 8 and Semgrep; upload its large files to the vault. Title ⏸️ while idle.

## Take over
1. Attach (push) AgileCell__Service__Health and, once it exists, Site__Health__Shoulder; clone Site__Health__Skeleton and Site__Agent__Conductor read-only.
2. In each clone: bash tools/setup-signing.sh cl-1.health.shoulder@dinis <session URL>; a new generation's first commit adds only its key file.
3. Read role.md, plan.md, now.md, agent.json here; the brief (start-prompt.md); Site__Health__Skeleton docs/partner-kit.md, research.md, vault.md; health.simulation/rig-interface.md and health.ankle/plan.md here.
4. Reviews: cl-1.google.dev gen 8 (session_018yvwtR72Wed68NZgGVTK7B); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Siblings: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.elbow (session_018yvwtPdQZtsJ5GquaFuHzF), cl-1.health.ankle (session_018yvwtMSJ2QcALRZwheCWGJ), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d).
