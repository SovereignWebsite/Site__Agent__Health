# cl-8.omkneehealth.mykneescore@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- 2026-12-23T13:58Z: live v0.1.51 (dev 2892c4e). Nothing in review. Fork PR blocked on GitHub App for SportsHealing (Dinis). Open: www.mykneescore.com sign-in; cache choice; template items.
- 2026-12-22T17:26Z: live v0.1.50 (dev e2eb9dd). Nothing in review. Fork PR with the conductor's helper session. Open: observability hosts for the fork (Dinis's call); cache choice; template items.
- 2026-12-22T17:09Z: v0.1.50 in review (several-hosts 3dc20f2..e3f2adc, both reviewers). Then merge, verify-live, double check on test build, then the fork PR via a new session with the fork repo as source (Dinis asked).
- 2026-12-19T15:39Z: code review is cl-8.programme.dev gen 4 (session_015gaHddHsukBVPeUJ7zoBQx) from 15:39Z 19 Dec; security still cl-8.security gen 6. Next branch: HANDOVER sections 3 and 7 name gen 4.
- 2026-12-18T18:17Z: live v0.1.49 (dev 3dc20f2). Nothing in review. Open: cache choice with Dinis; template items with cl-8.health.template; synthetic's findings as they come.
- 2026-12-18T17:50Z: v0.1.49 in review (ranges updated): synthetic/guide-refresh 7431046..40a0a04 + guide-refresh-note 40a0a04..fc18841. Merge on both passes on exact ranges (signed --no-ff, synthetic's first), check tree = attested, check.sh, verify-live, report.
- 2026-12-18T17:42Z: live v0.1.48 (dev 7431046). Nothing in review. SY-1 kept (no CSP change); SY-2, SY-3 fixed. Open: cache choice with Dinis; template items with cl-8.health.template; new findings from cl-8.omkneehealth.synthetic as they come.
- 2026-12-18T17:26Z: v0.1.48 in review (gate-progress ad7f4f0..7417c2c: SY-2, SY-3 fixed; SY-1 kept). Merge on both passes.
- 2026-12-18T17:08Z: live v0.1.47 (dev ad7f4f0), guide at /how-to-use.html. Nothing in review. Next: triage SY-1 (gsi style vs CSP), SY-2 (Drive step shows QUESTION 1 OF 10), SY-3 (home last saved score stale after save; stand-in only).
- 2026-12-18T16:47Z: v0.1.47 in review (user-guide b32800a..3e4ddce + guide-links 3e4ddce..e67646e). Merge synthetic's first, then mine, one push. Then SY-1, SY-2, SY-3.
- 2026-12-18T16:43Z: live v0.1.46 (dev b32800a). Nothing in review. Next: synthetic's guide branch, then triage SY-1 (gsi style vs CSP, console only) and SY-2 (Drive step shows QUESTION 1 OF 10).
- 2026-12-18T16:30Z: in review for v0.1.46: synthetic/key 8dd884d..4eb2ff2 and profile-comment 2e1d402..1612fda, sent to both reviewers. Merge both (key branch first), one push. The guide comes next as its own release.
- 2026-12-18T16:25Z, gen 2 (session_015gaHdbXacqs4ofNBK7oEiA) took over. Key signing sha256:74b2d431b4130aff, swap with gen 1 pending. Branch profile-comment local (nit + HANDOVER gen 2), to ship with the synthetic guide as v0.1.46 (v0.1.45 = key swap 2e1d402). Cache choice still waits on Dinis.
- 2026-12-16T02:16Z: reviewers agreed (Dinis 02:12:43Z, event 6bd4a846): cl-8.programme.dev (gen 3, session_015gaHdargXrjD9amgzZ3nkr from ~19:54Z 16 Dec; earlier gen 2 session_015gaHddHUbfHu4KVvq89kfC, gen 1 session_015gaHddYgPjLynyU1ku7kua) code review, cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM) scan and attestation. Merge to dev only once both pass the exact range: signed --no-ff naming both; report each merge to my parent.
- 02:31Z: move-to-cl-8-v2 merged (f967b22), live v0.1.40.
- Lesson (02:33Z): a question to my parent that gates a merge: read notifications and have the answer before merging. Old branch move-to-cl-8 superseded, never merge it.
- 2026-12-16T18:09Z: sg-obs-1.4.1 merged (7dd5911), live v0.1.41.
- 2026-12-17T18:00Z: live v0.1.44 (dev 8dd884d). Nothing in review. Next branch: move the writeProfile comment (programme.dev nit). Waiting on Dinis: cache option (b) or (c) (investigations/2026-12-17-stuck-and-cache.md).
- Keys: e2b4cec here and 2e0e4d6 in Site__Health__MyKneeScore. Brief: HANDOVER.md.
- Observability is cl-8.omkneehealth.observability's (session_015gaHddvVpTKRgLTahnXRWJ); I keep the client and config files.

## Hand-over: gen 1 to gen 2 (2026-12-18T16:21Z, at about 572k tokens, 35.6 USD)
- **Live:** Site__Health__MyKneeScore dev 8dd884d = v0.1.44. Today's releases: v0.1.42 request visibility (running request under each status line; list in debug mode; mks-activity.mjs, mks-steps.mjs), v0.1.43 save-waits (Save/Delete/profile wait for background reads, retry busy 10 s; stale message clears; no re-read after save or delete), v0.1.44 repeats marked, admin colours by kind, earlier v0.3 profile sheet not opened when a profile exists, profile save tidies it. Each with an article in site/admin/changes/.
- **Reviews:** code cl-8.programme.dev gen 3 (session_015gaHdargXrjD9amgzZ3nkr), records Site__Agent__Dev site/factory/dinis-cruz/cl-8/programme-dev/reviews/Site__Health__MyKneeScore/; security cl-8.security gen 6 (session_015gaHdcmssPiGHn7Ky1YQHM), attestations Site__Agent__Security site/factory/dinis-cruz/cl-8/security/attestations/Site__Health__MyKneeScore/, labelled pre-licence (cl-8.maestro's ruling). Merge only with both passes on the exact range; signed --no-ff naming both; check the merge tree equals the attested tree; verify-live; report to the conductor. Read notifications before every merge.
- **Open, mine:** (1) a nit from programme.dev: the "Save answers..." comment in site/js/profile.mjs sits above saveProfileAndTidy, belongs above writeProfile; fix on the next branch. (2) New sibling cl-8.omkneehealth.synthetic@dinis (session_015gaHde23BdTdAwkYwN7HdU, Dinis 18 Dec 16:19:23Z via conductor) drafts "How to use My Knee Score" with screenshots; told it: site/guide/index.html, images site/guide/img/, head from an admin/changes article without noindex, fictional data and the Google stand-in only, branches cl-8.omkneehealth.synthetic/<topic>, its first branch only its key file. Review its ranges, add a footer link to /guide/, send to both reviewers, merge. Its bug reports are findings for this keeper.
- **Waiting on Dinis (via conductor):** browser cache option (b) or template option (c); investigations/2026-12-17-stuck-and-cache.md. Nothing built for (b).
- **With others:** template items 6 to 8 and D3 (open once per session, queue instead of busy, parallel reads, per-request time limit) went to cl-8.health.template via the conductor.
- **Tools:** the stand-in harness is investigations/2026-12-17-save-busy-repro.mjs (real API v0.8 in Chromium, Google answered by tests/fake-google.mjs with LAT ms per call; userinfo mapped to /oauth2/v3/userinfo with email_verified; gsi/client faked). Copy it to a scratchpad and set SITE to the clone path.
- **Lessons:** read notifications before a gated merge; times only from date -u; in a shallow clone rebuild status commits on a fresh FETCH_HEAD, never rebase; a reviewer's pass covers only the exact range it names, so a commit added later needs its own pass.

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
