# cl-8.omkneehealth.mykneescore@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-16T02:16Z: reviewers agreed (Dinis 02:12:43Z, event 6bd4a846): cl-8.programme.dev (gen 3, session_015gaHdargXrjD9amgzZ3nkr from ~19:54Z 16 Dec; earlier gen 2 session_015gaHddHUbfHu4KVvq89kfC, gen 1 session_015gaHddYgPjLynyU1ku7kua) code review, cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM) scan and attestation. Merge to dev only once both pass the exact range: signed --no-ff naming both; report each merge to my parent.
- 02:31Z: move-to-cl-8-v2 merged (f967b22), live v0.1.40.
- Lesson (02:33Z): a question to my parent that gates a merge: read notifications and have the answer before merging. Old branch move-to-cl-8 superseded, never merge it.
- 2026-12-16T18:09Z: sg-obs-1.4.1 merged (7dd5911), live v0.1.41.
- 2026-12-17T17:13Z: in review request-visibility 7dd5911..b39c23f (v0.1.42) with cl-8.programme.dev gen 3 and cl-8.security; it carries HANDOVER 3, 6, 7 updates and the MK-N1 correction. Proposed next, waiting on Dinis: D1 (clear busy message, Save waits), D2 (no full re-read after Save), skip earlier-profile check, cache option (b) or (c) (investigations/2026-12-17-stuck-and-cache.md).
- 2026-12-17T17:24Z: also in review save-waits b39c23f..1c4ec60 (v0.1.43; D1, D2, Save-waits), stacked: merge request-visibility first. Then branch B (items 4 and 5).
- 2026-12-17T17:33Z: also in review steps-and-profile-check 1c4ec60..1677d64 (v0.1.44). Merge order: request-visibility, save-waits, this. Cache option (b) or (c) waits on Dinis.
- Keys: e2b4cec here and 2e0e4d6 in Site__Health__MyKneeScore. Brief: HANDOVER.md.
- Observability is cl-8.omkneehealth.observability's (session_015gaHddvVpTKRgLTahnXRWJ); I keep the client and config files.

## After every compaction
1. `date -u`; pull both repositories on dev (shallow: fetch FETCH_HEAD and rebuild status commits on it; never rebase; grep for conflict markers before pushing).
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time, tokens before and after).
5. Never use Claude's memory tools.

## Recycle
- No new generation before 600k context_usage. If Dinis is working in this session, let compaction happen.
- The successor is started by cl-8.omkneehealth.conductor@dinis, with gen N+1 in its title.

## Key
1. The successor makes its key: `bash tools/setup-signing.sh cl-8.omkneehealth.mykneescore@dinis <its session URL>`, then `git checkout site/keys/cl-8.omkneehealth.mykneescore.json` (the script overwrites it), and sends the outgoing generation its public key file only. Same in its Site__Health__MyKneeScore clone.
2. The outgoing generation's last commit, signed by its key, publishes the successor's key in place and moves its own (status retired) to `site/keys/retired/cl-8.omkneehealth.mykneescore-gen1.json`, in one commit, in both repositories.
3. A generation never replaces its own key in place. If the outgoing session has gone, the parent arranges the swap.
