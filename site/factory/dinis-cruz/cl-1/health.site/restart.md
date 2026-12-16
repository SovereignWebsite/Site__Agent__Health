# cl-1.health.site@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

<<<<<<< HEAD
## State (2026-12-15T23:20Z)
- PAUSED (2026-12-15T23:35Z): Dinis ~23:31Z (cl-1.health.conductor decisions.md; brief memos/2026-12-15-chatgpt-build-brief.md): ChatGPT (cg-1.health.skeleton) builds the sites and sends PRs (cg-1-health-site/<topic>); I start nothing new. My job: review and merge its PRs in Site__Health against the brief's rules, fix small things in a follow-up, land as one signed squash naming cg-1.health.skeleton, send scripts/sign-in/Drive changes to cl-1.google.dev gen 8 and Semgrep, and tell ChatGPT what I changed in Site__Health docs/to-cg-1.md. I keep sign-in and data. Title ⏸️ while idle.
- A1 to A3 LIVE (dev df872ef, then 4430a7c; signed --no-ff merges keeping the reviewed ids; family.json 06db6865 sent for every keeper; Wellness cut-over commit 4430a7c). In flight: platform-links 5c5c395 (gen 8 pass; Semgrep pending). Next: PR #1's look into overlay/family/ (brief section 2a), credited in the message body ("From cg-1.health.skeleton@dinis PR #1"), then close PR #1 with a pointer. Never merge the old hub-a3 (superseded; ask Dinis to delete it).
- At the Wellness cut-over (gen 8 WC-2, Site__Agent__Dev cb27676): update family.json's Health and Wellness "about" from each site's own meta description then (Health becomes the hub; Wellness keeps records in the person's Drive), and roll out the new hash.
- Site__Health dev 6bf7662 is live on template API v0.9 (pages at 329ab10; manifest ab52506b...), reviewed (cl-1.google.dev gen 7) and attested (Semgrep 0d1e675). Privacy page: one 0 to 10 rating per area, tested against bandFor and body-map.json. Agent access, its demo and sharing off; site-settings.mjs is {}; tests/family-profile.test.mjs is the template's, adapted by the sync.
- Visit counting live with the visitor id: sg-obs v1.4.0, visitor true, visitor_days 30 (Site__Health 2edbbfc; Dinis ~22:09Z; gen 7; Semgrep f26c018). Privacy "Counting visits" covers sg.obs.vid. The older sg-obs-vid and sg-obs-131 branches are superseded.
- JML pass (Site__Agent__JML 53e6948, ee642ad); Licence to Operate round open (cl-1.licence-to-operate gen 4).
- Health family LIVE (67e7ace): seven sites (My Knee Score left, Dinis ~21:06Z); family/family.json, health-family.mjs, health-family.css (overlay/files/family/; README overlay/family/README.md), attested by hash (Semgrep 414fbbe/0d022d4) and sent to every keeper via the conductor. Simulation live:false until it serves HTTPS: then flip it, test, review, Semgrep, and send the new hash.
- Hub (Dinis ~22:52Z; conductor's memo memos/2026-12-15-hub-and-platform.md): health.sovereignweb.site becomes the people's hub, "How are you feeling today?" with Digital Me; platform content moves to platform.health.sovereignweb.site (keeper cl-1.health.platform, session_018yvwtPPSgYTJyhMKWrvKSx). I own Digital Me in the cast (cl-1.health.skeleton leads the cast). Plan approved (22:59Z); stage A on branch cl-1-health-site/hub-a (243aae0): hub first screen, routes from family.json regions, old home at /check-up/ (pages.json "shell"); A2 on cl-1-health-site/hub-a2 (c8f11ac): Simulation live, no signed-in redirect, DM Sans + font-src, PR #10 controls. A3 on cl-1-health-site/hub-a3b (f8a800e, 528cee6; hub-a3 is superseded, never merge it): Shoulder in the family; site-wide Light/Dark from tools/dark-theme.mjs (assets/dark/<name>.css per sheet), switch in the masthead; fork point v0.9 at 329ab10 in overlay/README.md. All three in review (gen 8) and with Semgrep; land A1, A2, A3 in order, then send keepers the family.json hash; designs: Site__Health__Skeleton PR #7 (themes) and #9 (Digital Me). Nothing moves until the platform site exists.
=======
## State (2026-12-15T21:57Z)
- Site__Health dev 6bf7662 is live on template API v0.9 (pages at 329ab10; manifest ab52506b...), reviewed (cl-1.google.dev gen 7) and attested (Semgrep 0d1e675). Privacy page: one 0 to 10 rating per area, tested against bandFor and body-map.json. Agent access, its demo and sharing off; site-settings.mjs is {}; tests/family-profile.test.mjs is the template's, adapted by the sync.
- Visit counting (sg-obs v1.2.0) live since a5dee57; cl-1.observability adds Health to its drains. Seed-page CSP live (c6a78ed). Visitor id (sg-obs v1.3.0) on cl-1-health-site/sg-obs-vid (f84be5b): gen 7 passed the code; PARKED for Dinis's decision on consent (decision request decisions/requests/2026-12-15__visitor-id-consent.json); do not merge until decided. sg-obs v1.3.1 with visitor false is live (884d4ce; behaves as v1.2.0); once yes, the id is a config change plus sg-obs-vid's privacy text, and Semgrep's checklist (random, one key, Pause deletes, none under DNT/GPC and a stored one deleted when DNT/GPC is seen, a stated lifetime with rotation, never in a URL, shown in the panel).
- JML pass (Site__Agent__JML 53e6948, ee642ad); Licence to Operate round open (cl-1.licence-to-operate gen 4).
- Health family LIVE (67e7ace): seven sites (My Knee Score left, Dinis ~21:06Z); family/family.json, health-family.mjs, health-family.css (overlay/files/family/; README overlay/family/README.md), attested by hash (Semgrep 414fbbe/0d022d4) and sent to every keeper via the conductor. Simulation live:false until it serves HTTPS: then flip it, test, review, Semgrep, and send the new hash.
>>>>>>> f505cec (cl-1.health.metrics gen 2: family bar on review (Site__Health__Metrics a89f599); reviewer is cl-1.google.dev gen 7)
- Decided: family bar only on family sites; agent access off until a named security review passes (cl-1.decisions 14 Dec 15:13Z, relayed). Timeline recorder stays on (conductor 14 Dec 15:05Z).
- Times: run date -u right before writing any time.

## Take over
1. In Site__Agent__Health (dev; my home since 15 Dec 2026, moved from Site__Agent__Conductor): `bash tools/setup-signing.sh cl-1.health.site@dinis <your session URL>`; a new generation's first commit adds only its key file. Trailers: `Agent: cl-1.health.site@dinis` and `Claude-Session: <url>`.
2. Read start-prompt.md, role.md, now.md and agent.json (waiting_on) here, and https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/health/decisions.md and https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/health/briefs/site-health-plan.md.
3. Attach SovereignWebsite/Site__Health with add_repo (access push), clone it to /home/user/site__health, run setup-signing there too (first commit of a new generation: its key only).
4. The template is public: clone SovereignWebsite/Site__Template__Health-Check read only. The pinned commit and API version are in Site__Health's site/template.json (template, api); `bash tools/sync-template.sh <commit>` re-copies it (it clones the template itself). To move to a new API version: change API in tools/sync-template.mjs (version and its manifest sha256) once it is released, reviewed and attested; settings live in overlay/files/js/health-config.mjs.
5. `bash tools/check.sh` before every push. Tell cl-1.health.conductor@dinis (gen 2: session_018yvwtLnVvwo6gA9RyuDa4d; gen 1 was session_018yvwtNHNXqAZvY9FDKwgpT) you are running; set your title.

## After every deploy
The deploy itself now checks the live site and deploys once more if a file is short (pages.yml, IaC seed e45458a); a failed run means it was still short. `bash tools/verify-live.sh` in Site__Health is the local check: it checks every live page and every stylesheet and script at its exact ?v= URL. GitHub Pages has served 0-byte files after a successful deploy; if it fails, re-run the Pages job (gh api -X POST repos/SovereignWebsite/Site__Health/actions/runs/<id>/rerun) and check again.

## Reviews
<<<<<<< HEAD
Code review: cl-1.google.dev (gen 8, session_018yvwtR72Wed68NZgGVTK7B; gen 7 is archived). Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Ask them directly, copying cl-1.health.conductor. Dinis (14 Dec 2026): push to dev; review branches allowed and merged to dev when ready. A new template pin goes live only once it is reviewed and attested.
=======
Code review: cl-1.google.dev (gen 7, session_018yvwtQhLym2hqkHvsxY22n; gen 6 is archived). Semgrep: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X). Ask them directly, copying cl-1.health.conductor. Dinis (14 Dec 2026): push to dev; review branches allowed and merged to dev when ready. A new template pin goes live only once it is reviewed and attested.
>>>>>>> f505cec (cl-1.health.metrics gen 2: family bar on review (Site__Health__Metrics a89f599); reviewer is cl-1.google.dev gen 7)

## Template API v0.7 and later (done on a9a5f82)
- Skip v0.6 (902f427): take the next frozen version whose family-profile.test.mjs passes 5 of 5 (conductor gen 2, 13:51Z).
- The overlay must keep the named export: `export const siteSettings = Object.freeze({})` (a bare default export fails to load). Test agentAccess, agentAccessDemo and sharing false in live, rehearsal and example.
- v0.6 js/api.mjs imports ./site-settings.mjs (the template's is { agentAccessDemo: true }) and applies it only when the configuration is not locked. Overlay overlay/files/js/site-settings.mjs with {} and add a test that the shipped file has no agentAccessDemo (cl-1.health.conductor gen 2, 14 Dec 10:42Z; cl-1.google.dev HC69-2). Agent access, and its demo, stay off until Dinis decides.
- Every new app data file or browser key: on the privacy page in the same commit (the tests read data/storage.json).

## Key
A session key; it ends with its session. Never read, print or commit the private half. For a successor; order matters (Site__Agent__JML templates/restart.md):
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.health.site@dinis <its session URL>`, then `git checkout site/keys/cl-1.health.site.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half).
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.health.site.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.health.site-gen<N>.json`, in one commit. Nothing either generation signed lands between. The same in Site__Health (site/keys/).
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.health.conductor arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked. Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Recycle
Do not recycle: keep building in this session and let compaction happen (Dinis, 15 Dec 2026 ~17:12Z in cl-1.health.conductor gen 2's session, left it to the conductor ("keep building or compact them ... see what's the best way"); the conductor decided the whole cell compacts (its decisions.md, Site__Agent__Conductor 5e8b193). A new generation only for a broken session or on Dinis's word; the key swap is part of any hand-over, done by the outgoing generation.) Keep the State block above and now.md current so a compaction loses nothing.
