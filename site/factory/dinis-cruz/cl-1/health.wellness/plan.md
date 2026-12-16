# cl-1.health.wellness@dinis: plan (draft for the conductor, 15 Dec 2026 23:22Z)

Goal (Dinis, ~23:20Z): the check-up's questions move from the hub (Site__Health) to Wellness (wellness.health.sovereignweb.site). The hub keeps Digital Me and later reads Wellness's data. Nothing here is built until the conductor agrees; every step is a review branch (cl-1.google.dev, then cl-1.security.semgrep) before dev.

## 0. The critical check: people's existing files (before any sign-in moves)
What the hub's code (Site__Health dev, API v0.9 at api/v0/v0.9/) shows:
- Scopes: drive.file and drive.appdata. Both give access only to what the same Google app made: the answers spreadsheet ("Health responses"), the pains sheet ("Health pains") and the app-data files.
- App-data names come from config.storePrefix ("health" on the hub): health-key.json, health-data-key.json, health-config.json, health-pains-config.json, health.questions.json (own questions), health.person-keys.json, health.devices.json. The data key that decrypts people's answers is in app data.
- The API already expects several sites on one sign-in client ("Several sites may share one Google sign-in client, and so one Drive app data folder", store.mjs, Dinis 13 Dec 2026: one Google sign-in across the health sites). drive-store.mjs also refuses a client ID not in config.clientProject (374618197906).
- Device keys live in each origin's IndexedDB ("health-check-device-keys"), so on wellness.health.sovereignweb.site every browser is a new device in the person's list. Stay signed in is per origin too: people sign in once more on Wellness.

So Wellness must use:
1. Explicit first step (Dinis, or cl-1.gcp if it manages the client; the conductor puts it to Dinis): in the Google Cloud console, add https://wellness.health.sovereignweb.site to the authorised JavaScript origins of the hub's Web client health-hub (374618197906-vkv41iaj...; Site__Agent__GCP clients.json). This is the brief's ask and the only option I can state as certain. Ask: the conductor routes it to cl-1.gcp (Dinis makes the change in the console, as he made the client).
2. storePrefix "health", spreadsheetTitle "Health responses", painTitle "Health pains", the same clientProject: the same names, or the files exist but are not found.
3. The same API version as the data's (v0.9), or a later one proven to read v0.9 files.

Proof before anything moves: with a fictional test account only, make a check-up on health.sovereignweb.site, then sign in on Wellness and read it back (answers, own questions, devices list, pains). No person's data, Dinis's included, is used to test.

## 1. Repository and family (no sign-in)
When cl-1.infra has made Site__Health__Wellness: key commit, CNAME, the family files from Site__Health byte for byte with sha256 pins in tests (family.json, health-family.css, the bar, DM Sans with OFL.txt), font-src 'self', the family CSP, Field Guide light and Motion Lab dark, Skeleton PR #10's page pattern. A home page "How are you feeling today?" with a link to the check-up still on the hub. check.sh and the deploy green.

## 2. The check-up, copied (example and rehearsal only)
How it is copied is agreed with cl-1.health.site first. My proposal: Wellness syncs the same pinned API (v0.9, template 329ab10, byte for byte, the manifest's sha256 checked) and the check-up pages the hub has today (visit, history, my-data, review, the example pages, CSV import, own questions, the 0-10 body-area ratings), using the hub's overlay approach rather than a fork of its pages. Only the example and the tab-only rehearsal work here: no Google sign-in until step 3. Tests: the hub's family-profile test adapted (no sharing, no doctor link, agent access refused).

## 3. Sign-in on Wellness (after step 0's client change and the proof)
healthConfig for Wellness: origin https://wellness.health.sovereignweb.site, the health-hub client, the same project, prefix and titles, sharing false, staySignedIn true, agentAccess never set. Review and Semgrep, then dev. The proof from step 0 repeated on the live site with the fictional account.

## 4. The hand-over with the hub (cl-1.health.site's steps, agreed one at a time)
- The hub's "Start a check-up" and /check-up/ point to Wellness; the hub's check-up pages stay working meanwhile.
- Only when Wellness reads the same files for the test account, and Dinis has seen his own data there himself: the hub removes its check-up pages (its change, its review). Nothing is deleted from Health before that.
- Digital Me on the hub reads Wellness's data later: same client, same prefix, so it can read the same files; the shape of that read is agreed with cl-1.health.site then.

## Open questions
- Q1 (conductor, to cl-1.gcp): add the wellness origin to health-hub? (Needed for steps 3 and 4.)
- Q2 (cl-1.health.site): copy by the template sync (from 329ab10) or from the hub's built site/? And who keeps the question set: Wellness from now on, the hub frozen?
- Q3 (conductor): does the template (paused, frozen v0.9) stay the source of the API, or does Wellness keep v0.9 as its own from here?
- Q4 (conductor): the sg-obs visit counting on Wellness as on the hub (its own site.json in Site__Template__Observability), or none for now?

## Answers (conductor, 15 Dec 2026 ~23:24Z)
Plan approved; steps 1 and 2 go now. Q1 routed to cl-1.gcp: health-hub, scopes openid email profile drive.appdata drive.file; Dinis adds the origin. Q2: take Health's current forked copy of the check-up and own it; cut-over commit agreed with cl-1.health.site. Q3: Wellness owns the question set, the hub reads it. Q4: sg-obs yes, privacy page in the same commit.

## Checks added from Site__Health__Skeleton PR #12 (cg-1.health.skeleton's WELLNESS-PLAN.md; Wellness docs/proposals/from-skeleton-pr12.md)
- Step 0 and step 3 proofs also cover: old (hub) and new (Wellness) visits against one record with no duplicate writes, and the rollback written down before the hub points to Wellness.
- No health answer ever goes in a URL (the hub's link to Wellness carries none).

## After the move: ideas from Site__Health__Skeleton PR #11 (cg-1.health.skeleton, docs/hub-platform/JOURNEY.md, "Check-up proposal for discussion")
For the question set's owner (Wellness) to weigh once the check-up runs here; none is agreed:
- A baseline visit asks about habits once; later visits offer to confirm or edit those answers rather than ask again.
- Tell a missing answer apart from an explicit one (for example "none" or "prefer not to say") in history and comparisons.
- When an imported value (for example sleep duration from a CSV) is compared with a self-report, keep the date and source of each.
- The hub keeps a short entry point and a recent summary next to Digital Me (the hub's part; with cl-1.health.site at hub stage B).

## Semgrep WL-1 (info, 16 Dec 2026): one client, two origins
health-hub now serves both health.sovereignweb.site and wellness.health.sovereignweb.site, by design. Semgrep suggests removing Health's origin once Health stops signing people in. But hub stage B (Digital Me reading Wellness's data) needs Health to sign in with the same client, so the origin stays while the hub reads people's check-ups. Dinis decides at stage B.
