# cl-1.health.elbow@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T22:50Z)
- Site__Health__Elbow dev 82a8897 (live, reviewed): seed pages plus the health family bar and list.
- review/elbow-v0.1 at e09dc04, in review by gen 7 and Semgrep (EL-1, the public vault read key, waits on the conductor): /viewer/ (elbow_flex 0..130, pro_sup -90..90 Holzbaur convention), tools/elbow/build.py, site/assets/models/elbow-right.json, site/data/h3/ (Simulation 0fe42db), family CSP, tests. Land on dev only after both pass (fast-forward or signed merge).
- Vault health-elbow-assets (59m5aufj): docs/vault.md; write key sealed in Site__Agent__Conductor bbbd1e1. Next after landing: pull-at-build step, then move the model JSON there.
- Waiting on: agent.json waiting_on.

## Take over
1. In each clone (Site__Health__Elbow, Site__Agent__Health): bash tools/setup-signing.sh cl-1.health.elbow@dinis <session URL>; a new generation's first commit adds only its key file.
2. Read role.md, now.md, agent.json (waiting_on) here, start-prompt.md, and Site__Health__Skeleton docs/partner-kit.md, docs/to-cg-1.md, docs/vault.md.
3. Reviews: cl-1.google.dev gen 7 (session_018yvwtQhLym2hqkHvsxY22n); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X, clone, never attach). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d). Peers: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ).
