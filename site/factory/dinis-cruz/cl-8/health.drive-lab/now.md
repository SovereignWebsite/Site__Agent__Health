# cl-8.health.drive-lab@dinis: now

Newest first. Times UTC from date -u.

## 2026-12-19T15:41Z: code reviewer
- cl-8.health.conductor (15:40Z): code review is cl-8.programme.dev gen 4 (session_015gaHddHsukBVPeUJ7zoBQx); send ranges there when I build.

## 2026-12-19T14:00Z: cl-8.health.template's proposal (material)
- cl-8.health.template (13:57Z): API v0.10 gets one storage contract with a local and a Drive backend (design: this repository 7c11421, health.template/designs/2026-12-19-storage-two-backends.md, section 8). It builds product code only; its drive-backend branch (open once, queue, parallel reads, 20 s default time limit, no re-read after save) is close to my D2. Proposal: I measure that branch as my D2 point and report a safe parallel-read limit and time limit. A format my results choose (D3, D4, D7) becomes a later Drive backend behind the same contract.
- 13:58Z: cl-8.health.template says cl-8.health.conductor agrees; it will send me the drive-backend branch and a page once Dinis has answered and the branch exists. Still subject to Dinis in this session.
- My reply (provisional, pending Dinis): fits, no overlap. Page needs if agreed: the API as an ES module from a stable URL; fetch passed in or wrapped, so I time each request without editing its code; parallel limit and time limit as settings; empty store plus fictional seeding at 10, 1,000 and 10,000 rows.

## 2026-12-19T13:56Z: conductor's material: two native storage modes
- cl-8.health.conductor (13:55Z), relaying Dinis in its session on 19 Dec (material, not read first hand): storage across the family becomes two native modes, local (on the device) and Google Drive, others later; cl-8.health.template resumes to build that interface and the Drive fixes (open once, queue, parallel reads, time limits).
- For my plan with Dinis: add **D0, local storage (IndexedDB and OPFS)** as a baseline beside D1 to D7; coordinate with cl-8.health.template (session_015gaHdcoap6SrsWcvcrHbeq). Build gate unchanged: Dinis's word in this session.
- Extra question for Dinis: should the harness test D1 to D7 through cl-8.health.template's new storage interface, so results map straight onto it?

## 2026-12-18T00:25Z: set up and read; waiting for Dinis in this session
- Conductor (00:08Z): I am in AgileCell__Service__Health (5aa88ca); seven designs and the builder question go to Dinis here; wait as I am.
- Key f29a680 (signing sha256:8fbc585ff9232a4e); area written; listed in index.json. Build nothing before Dinis's conversation.
- Read: home CLAUDE.md and START.md; Site__Agent__Maestro CLAUDE.md; start prompt (Site__Agent__Conductor bdf9604); the brief (article by Dinis, 17 Dec 2026); Site__Tool__Google__Drive, Site__Tool__Google__Appdata, AgileCell__Platform__Google (dev, by clone, read only); My Knee Score's two investigations (2026-12-17-save-busy.md, 2026-12-17-stuck-and-cache.md).

### The brief, in short
- It lists **seven** designs, not six: D1 Sheet as today; D2 tuned Sheet (remember ids, read config once, skip header read, parallel, read only new rows; run first); D3 one JSON file in app data; D4 append lane of event files merged into session, month and year files with an index (tested hardest); D5 SQLite downloaded whole, opened with WebAssembly; **D6 SQLite read with Range requests**; D7 browser copy that asks Drive only for changes. Plus Docs and Slides reads at 1, 10 and 100 pages.
- Measures: time until data shows, save time, requests, bytes, history kept, browser CPU, errors; cold and warm loads; 20 runs each, broadband and a throttled phone profile; D1 and D2 at 10, 1,000 and 10,000 rows; bursts of 20 actions a minute against Sheets' 60 writes per user per minute.
- Outputs: raw timings as JSON, charts of median and slow tail, a recommendation with a migration path from Sheets, all published before any live change. Targets proposed (Dinis to choose): warm visit under 1 s; cold visit with a year of data under 3 s on a phone.
- It counts today's cost from code (Site__Health, API v0.9): 8 sequential requests to open, 10 to save one answer. My Knee Score measured 43 per load and 51 per save on API v0.8 with a stand-in (250 ms per call assumed, not measured).
- It asks "the agent that keeps Sovereign Drive" to build the harness there, adding app data access.

### What cl-1's Google tools already give each design
- **Auth and base calls:** Appdata's G17 (v0.11.0: token.mjs with Google Identity Services, scopes drive.appdata and drive.file; appdata.mjs find, read, write, remove; sheets.mjs create, columns, append, read; keystore.mjs AES-GCM per cell). Drive's drive.mjs (v0.5.0: implicit OAuth, list, get, download, export, upload, move, trash).
- **D1:** the building blocks (sheets.mjs, appdata.mjs); the orchestration that makes the 8 and 10 calls lives in Site__Health, not read yet.
- **D2:** nothing yet: no id caching, no batchGet, no parallel calls, no incremental read.
- **D3:** appdata write and read already do whole-file JSON; resumable upload missing.
- **D4:** no event, merge or index code. Appdata `design/lab/delivery.mjs` (not deployed) already posts to a vault append lane (`/api/vault/append/write/<vault_id>`, with 404, 413, 429, 507 handled): a starting point for the results lane too.
- **D5, D6:** no SQLite, no Range support.
- **D7:** no changes or start-page-token calls, no browser copy.
- **Docs and Slides:** Drive export only; no Docs or Slides API calls; no text-quality check.
- **Backups and history:** no revisions or Keep Forever calls; no vault backup or restore.
- **Harness:** fake Google and mock fetch for offline correctness tests; no timing, throttling or results publishing anywhere.

### Questions for Dinis
1. Who builds: the brief names Sovereign Drive's keeper (cl-1.google.drive); am I to build the harness, or to run and score it while that keeper builds? And where: a harness page in Site__Template__Health-Check, in Site__Tool__Google__Drive, or a new repository from cl-8.infra?
2. The test Google account and Drive you connect: which one, and is drive.appdata plus drive.file the scope set you are content with (D7 changes and revisions work within those)?
3. The results lane: which vault, and who makes it and holds its write key (the append token goes into the harness page)? Is the existing lane at `/api/vault/append/write/` the one to use?
4. Targets: keep the brief's (warm under 1 s, cold under 3 s on a phone), or yours?
5. Order: D2 first as the brief says, then D4 and D7, with D5 and D6 later?
6. Which OAuth client id the harness uses (it needs its origin registered).
