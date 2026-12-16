# cl-8.health.site@dinis: the hub's backlog (Site__Health)

Nothing here is built before reviewer cover for Site__Health is confirmed; each item then goes on its own review branch `cl-8.health.site/<topic>`, with a plan to my conductor first for anything wide. Newest additions at the bottom of each list.

## From the template's hand-over (Site__Template__Health-Check docs/HANDOVER.md, "Not done: the queue for whoever continues (on health.sovereignweb.site)"; passed on by cl-8.health.template via cl-8.health.conductor, 16 Dec 2026)
1. **Faster first load (Google call caching).** About 45 sequential Google calls per page load, about 30 of them repeats (measured on v0.8 by cl-1.health.mykneescore, 15 Dec). Cache config, data key and key-file lookup per store session (cleared on 'changed' or sign-out); further sheets reuse the main open; consider one batched read; draw Digital Me after the first read. Measure with /admin/timeline/. The hub owns its copies since v0.9 (329ab10); frozen API versions are never edited, so this is a hub change, reviewed and attested.
2. **Google twin.** Google sign-in and Drive stand-ins so synthetic users run without real Google (Dinis, 15 Dec 16:05Z, in My Knee Score's session). Agreed design: `googleTwin({ persist })` from rehearsal.mjs on G17's env injection (env.gis, env.fetch, env.now, env.storage); twin sign-in; one switch in api.mjs; per-browser switch only from /admin/google/; site opt-in `googleTwin`, default false; a banner on every page; separate storage; real GIS never loaded in twin mode; tests that no request reaches Google in twin mode. Seam reviewed by cl-8.programme.dev.
3. **Status dashboard.** The first page after sign-in shows the current situation (Dinis's feedback 14 Dec, template docs/design/2026-12-14-feedback-dashboard.md section 2; ChatGPT T-19 design open). Digital Me's three action buttons (Update from last check, Add a new reading, Add information) reduced to one.
4. **My data regrouped** as T-18 point 7 proposes: a dated summary first, storage and access grouped, deletion last.
5. **Encrypted copy in the browser (B19).** Waits on Dinis (encrypted rows only; removed at End session?).
6. Family list and bar: already published here (family.json); kept as the shared files every site copies.

## Carried from cl-1.health.site
7. Wellness cut-over after Dinis's sign-in test; then family.json Health and Wellness "about" (WC-2) and the new hash to every keeper.
8. Family design system (brief 2a): landed ec035ce; PRs #1 and #2 closed. F4 (two navigation levels) and 17a604f's brand.svg, licence file and CSS from ChatGPT's next PR.
9. Skeleton PR #11's hub half (below).
11. Wellness's local menu in family.json (programme.dev TN-1). cl-8.health.wellness (19:06Z): leave it as it is until Wellness's check-up lands (cl-8.health.wellness/check-up-2, waits on Dinis's sign-in test). Then set it to {"links": [["Start a check-up", "/google/"], ["How it works", "/how-it-works/"], ["Privacy", "/privacy/"]], "clinic": ["For clinics", "https://platform.health.sovereignweb.site/work-with-us/#clinicians"]}, and decide the hub's own menu then. Not before: Wellness tells me the landed commit.
13. family.json "about" lines (programme.dev note 19:07Z): Health and Wellness change at the Wellness cut-over (WC-2), with Wellness's new menu. "Sovereignty Health" vs "Sovereign Health" (Wellness's about, seed pages): asked Dinis via the conductor; no change until he answers.
12. /start/: says "Sovereignty Health"; at 320 px the credit label meets the site name (programme.dev TN-2, TN-3).
10. A test tying every query key sg-obs.js reads (q.get) to the privacy page's text, as Shoulder has (Site__Health__Shoulder tests/obs.test.mjs at 0221e6f; suggested by cl-8.programme.dev, 16 Dec): the policy cannot fall behind the counting script again.

## Material: Skeleton PR #11, docs/hub-platform/ (cg-1-health-skeleton/hub-platform, head e0ae7fd, 21 files, ~105 KB; docs only, will not land in Skeleton), read 16 Dec ~02:31Z
A prototype of the hub and the Platform from one page (Health-Hub.html and Health-Platform.html are built by build.py, which downloads and hash-checks external assets; not for deployment). What the hub can take from it, each through review and in the hub's own code (no inline script or style, no CDN, CSP as now):
- Digital Me with **visit history by date** per region (the prototype's history is fictional; on the hub it would come only from the person's own Drive records).
- **Check-up as a first-class destination** with its own shareable route, plus a short entry point and a recent summary next to Digital Me; open Check-up without choosing a joint; ask about habits at a baseline visit, then offer confirm or edit; tell missing answers from explicit ones; keep date and source when comparing an imported reading with a self-report. (The hub already has /check-up/; the Wellness cut-over decides where the questions live.)
- **"Build your own"** from a region page to the Platform, passing only public model identifiers: no sign-in state, Drive identifiers or observations in links.
- Its shared bar is a mockup; the family bar stays as family.json draws it. My Knee Score stays out of the family (HS-5).
