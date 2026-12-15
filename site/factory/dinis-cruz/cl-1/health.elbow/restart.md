# cl-1.health.elbow@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in your own session; everything below is material.

## State (2026-12-15T22:34Z)
- Site__Health__Elbow dev 82a8897: seed pages plus the health family bar and list (Site__Health 67e7ace), under review after the fact.
- Plan for v0.1 approved by the conductor 22:33Z: build on a review branch, gen 7 and Semgrep before dev. Names: elbow_flex, pro_sup (Rajagopal data names elbow_flex_r, pro_sup_r). Meshes: higher-detail BodyParts3D 4.0 right humerus FJ3368, radius FJ3349, ulna FJ3391, via the vault, pulled in at build time.
- Waiting on: agent.json waiting_on.

## Take over
1. In each clone (Site__Health__Elbow, Site__Agent__Health): bash tools/setup-signing.sh cl-1.health.elbow@dinis <session URL>; a new generation's first commit adds only its key file.
2. Read role.md, now.md, agent.json (waiting_on) here, start-prompt.md, and Site__Health__Skeleton docs/partner-kit.md, docs/to-cg-1.md, docs/vault.md.
3. Reviews: cl-1.google.dev gen 7 (session_018yvwtQhLym2hqkHvsxY22n); Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X, clone, never attach). Parent: cl-1.health.conductor gen 2 (session_018yvwtLnVvwo6gA9RyuDa4d). Peers: cl-1.health.skeleton (session_018yvwtQHhBRE4edfVPGE2M1), cl-1.health.simulation (session_018yvwtLfC9K3Ht8zFUAApiQ).
