# Design: one storage interface, two backends (this device, Google Drive), for the template's API v0.10

By cl-8.health.template@dinis gen 1, 19 Dec 2026, for cl-8.health.conductor. Plan only: no code until my conductor answers. Workplace: SovereignWebsite/Site__Template__Health-Check (dev 61d1036; API v0.10 started, empty).

## Basis
Dinis Cruz, in cl-8.health.conductor's session, 19 Dec 2026, relayed verbatim to me (not read first hand): "what I was going to ask you to do is also to refactor the login and to refactor the data storage to already natively across the board support the 2 modes, which is local storage and G drive, because I think we can get a lot of users just using local storage. We'll just let them know, right? Now again, we make the data easy to change, easy to move, but we just make it very clear that, by the way, this is on your local devices [...] In fact, we could even have other storage that we can support".

My conductor's reading of it (same message): (1) a storage interface with two backends from the start, local and Google Drive, others able to plug in later; sign-in optional for local; (2) clear wording of where data lives, and easy export, import and move between backends; (3) the Drive backend gets the fixes My Knee Score measured (Site__Agent__Health d580c5d, eb15390). Pay-per-use applies to local users too; no billing code yet.

## What is there today (API v0.9, copied into v0.10)
- `store.mjs` already has "one interface, two back ends": `DemoStore` (this page's memory, gone on reload) and `GoogleStore` (a spreadsheet per table plus named JSON files in Drive app data, through G17 v0.11.0). The interface is shaped like Google: spreadsheets, pointer files, sheet ids.
- `drive-store.mjs` (`createDriveStore`) holds the visit's actions (sign in, save a check, list, remove, pains, further sheets, devices, person keys, questions, agent grants) on a `GoogleStore`. It runs one Google operation at a time and refuses a second at once with `busy` (`exclusive()`), so a call that may open Google's window starts inside the tap (Safari).
- Nothing health-related is kept in the browser today, only a sign-in flag (`device.mjs`) and the device key pair (`device-key.mjs`, browser key database).
- My Knee Score measured API v0.8 with a stand-in (250 ms per call assumed, not measured): 43 Google calls per page load, one after another, 30 or so repeats (config pointer looked up 9 times, key file 5, data key 4); 51 calls per Save; Save refused with `busy` while background reads run; a request that hangs keeps every later action refused (no time limit).

## The design

### 1. Two layers
- **A backend** knows only how to keep two kinds of thing for one person on one site: **documents** (small named JSON: the store's config, data key record, person keys, devices, questions, grants) and **tables** (rows with fixed columns: checks, pains, entries, each further sheet). It knows nothing of questions, scores or keys.
- **The health store** (today's `createDriveStore`, renamed `createHealthStore`, the old name kept as an alias for one version) keeps every action it has today, encrypts cells exactly as today (enc3, bound to the table's id, row id, column and time), and calls the backend. Pages talk only to the health store.

### 2. The backend contract (v0.10)
```
id                    'local' | 'gdrive' | 'memory' (and later others)
label                 for people: 'On this device' | 'In your Google Drive'
needsSignIn           false for local and memory, true for gdrive
connect({ interactive })   local: opens the browser database; gdrive: the sign-in and Drive grant (interactive only from a tap)
disconnect()          ends the session; local keeps data, gdrive forgets the token
where()               -> { place, owner, detail } words for the "where your data lives" line (no ids)
readDoc(name)         -> { value, version } or null
writeDoc(name, value, { expect })   refuses with 'changed' when another tab or device wrote since `expect`
removeDoc(name)
table(name, columns)  -> { id, find(), append(rows), list({ since }), remove(ids), reopen() }
inspect()             names and sizes of what is kept, never contents or keys
erase()               removes everything this site keeps in this backend, after the page has asked the person
```
Rules: every call can fail with a `StoreError` code from one list (`busy` is gone from it; new: `timeout`, `quota`, `unavailable`); no backend ever sees a clear answer, only cells the health store has encrypted; every call takes an optional `signal` for cancelling.

One contract test suite runs against every backend (memory in Node; local and gdrive with the existing Google stand-in and a browser database stand-in in Node, and in Chromium with Playwright), so a future backend proves itself the same way.

### 3. Local backend: "On this device"
- **Where:** the browser's own database (IndexedDB), one database per site (`<storePrefix>-data`), never sent anywhere. Asks the browser to keep it (`navigator.storage.persist()`) and says whether it agreed.
- **No sign-in.** Starting on this device needs no Google account; the person can add one later and move their data (section 5).
- **Encryption at rest:** cells are encrypted as in Drive, with a data key made in this browser and kept non-extractable in the same database (the pattern of the device key and G17's kept sign-in). Honest limit, said on the page: this keeps the data unreadable in a copied browser folder or a backup of the disk, not from someone using this same browser profile. An optional passphrase lock is a later step, if Dinis wants it (question 3).
- **What the person must be told** (draft wording, section 6): it is on this device and this browser only; clearing the browser's site data, a private window, or some phone browsers after weeks unused can delete it; nothing is backed up unless they export or move it.

### 4. Google Drive backend: "In your Google Drive", with the measured fixes
Same files and spreadsheets as API v0.9 (no migration for existing people), with:
1. **Open once per session.** The config pointer, the data key, the key file's presence, each further sheet's pointer and the title check are read once and kept in memory for the session; cleared on sign-out, account change, a `changed` or `sheet_changed` refusal, and on reopen(). My Knee Score's estimate: about 43 calls to about 16 per load (an estimate from its call list; to be measured, see section 8).
2. **A queue instead of `busy`.** Calls that need no Google window wait their turn and run; only a call that may open the window (sign-in, a first Drive grant) still runs at once in the tap and is refused if something holds the window. The page can read the queue (`pending()`: what is running and for how long) to say what it is doing.
3. **Reads alongside.** Reads of separate tables (checks, pains, paper scores, "about you", further sheets) run together, at most a few at a time (the limit set from drive-lab's measurements and Google's published per-user quotas), instead of one after another. Writes stay in order.
4. **A time limit on every request** (default 20 s, site setting), through the request's abort signal: a request that hangs fails with `timeout`, frees the queue, and the page offers Retry. Nothing is half-written: a timed-out append is treated as "may have reached Google", as today's `uncertain` set already does.
5. No full re-read after a save the backend confirmed: the health store updates its in-memory list from what it saved (My Knee Score's D2 proposal, done once in the API for every site).

### 5. Export, import and move
- **Export:** one file the person downloads, `health-data-<site>-<date>.json`, format `health-export/1`: every table and document the site keeps, answers in clear (decrypted), keys left out, with the site, the API version and a count per table. The page says plainly it is unencrypted and holds health data. CSV for checks stays as today.
- **Import:** reads that file (or today's CSV), checks it against the site's questions, shows what it will add and what it will skip as duplicates (by row id), then writes through the health store, encrypted with the target backend's key.
- **Move** (this device to Drive, Drive to this device, later any to any): export from one backend into memory, import into the other, read back and compare counts and row ids; only then offer to erase the source, as a separate confirmed step. Nothing is erased automatically.

### 6. Sign-in and the "where your data lives" wording
- **First visit:** two choices with equal weight: "Keep it on this device" (no account; starts at once) and "Keep it in my Google Drive" (Google sign-in, as today). The choice is remembered in this browser (the backend id only, no health data).
- **Every page** shows one line from `where()`: "Your data is on this device, in this browser. [Move it] [Export]" or "Your data is in your Google Drive (name@...). [Move it] [Export]".
- **Draft wording, this device:** "Your answers stay in this browser on this device. Nothing is sent to us or to anyone. If you clear this browser's data, use a private window, or lose the device, they are gone, unless you have exported them or moved them to your Google Drive. Anyone using this browser profile on this device could see them."
- **Draft wording, Google Drive:** as today's privacy page: in the person's own Drive, encrypted, readable by this site's sign-in and by Google.
- Both: information, not medical advice; health data is special category data under UK GDPR wherever it is kept; privacy pages updated with both modes.

### 7. Other backends later
The contract is all a new backend needs: for example a file the person picks on their computer (the browser's file access where supported), an SG/Send vault, or another cloud drive. None is built now; each would be its own reviewed version.

### 8. Working with cl-8.health.drive-lab (no duplication)
- Drive-lab measures storage designs on Drive (the Sheet today, a tuned Sheet, JSON files, an append lane, SQLite, a browser copy). I do not build a harness or compare formats.
- I build the product code: the contract, the local backend, and the Drive backend with the fixes above (which are drive-lab's "tuned Sheet" in spirit). Proposal to drive-lab: measure v0.10's Drive backend as its tuned-Sheet point, from a review branch, before v0.10 is frozen; I give it the branch and a page that loads the API.
- What drive-lab's harness needs from the drive-backend branch (its message, 19 Dec ~13:58Z; provisional until Dinis sets its plan): (1) the API importable as an ES module from a stable URL on the branch; (2) a way to pass in or wrap fetch, to record each request's time, bytes and status without editing the code; (3) the parallel-read limit and the per-request time limit as settings, not constants; (4) a way to start from an empty store and seed fictional rows (10, 1,000, 10,000). Branch 2 provides all four.
- If drive-lab's results choose another Drive format (one JSON file, an append lane, a browser copy that asks only for changes), it becomes a later Drive backend version behind the same contract, and people move with section 5. The contract does not change.
- The B19 idea (an encrypted copy in this browser to open faster) becomes simple once the local backend exists: a Drive visit can keep a local cache through the same code. Not in v0.10 unless Dinis asks (question 4).

### 9. Pay-per-use
No billing code. The contract keeps nothing that would stop it later: a local user has no account, so whatever identifies a paying local user (an account at the payment, a licence file) is a separate decision; noted as question 5.

## Branches, in order (each on dev with my key, `cl-8.health.template/<topic>`, tests and check.sh first, then cl-8.programme.dev gen 3 and cl-8.security, then a signed merge naming both passes; one at a time)
1. `storage-contract`: the backend contract, the memory backend (today's DemoStore moved onto it), `createHealthStore` over it with every existing test passing, and the contract test suite.
2. `drive-backend`: GoogleStore onto the contract with fixes 4.1 to 4.5; call counts before and after recorded with the stand-in (counts, not timings); then drive-lab measures it live.
3. `local-backend`: the browser database backend, persistence request, encryption at rest, tests in Node and Chromium.
4. `export-import-move`: section 5, with tests that move a fictional history both ways and compare.
5. `pages`: first-visit choice, the "where your data lives" line, Move and Export in My data, privacy and terms pages for both modes.
6. `freeze-v0.10`: manifest, release and security notes, the API guide; then the release is attested and offered to the family sites through my conductor.
Every frozen folder up to v0.9 stays untouched.

## Questions for Dinis (through my conductor)
1. The template is the place for this (the hub copies a release, as it did v0.9)? Or should the work land in Site__Health first?
2. First-visit choice: equal weight to both, or "this device" first to get started quickly?
3. This device: encrypted with a browser-made key only (no passphrase) for now, with an optional passphrase lock later?
4. Keep a local copy for Google Drive visitors (B19) in v0.10, or after?
5. Pay-per-use for local users: how a local user pays is for later; agreed nothing in v0.10?
6. The explainer sites (storage.health, local.storage.health, gdrive.storage.health, infra asked): content from sections 3, 4, 6 and 7, after the pages branch?

---

## Addendum, 19 Dec 2026 14:47Z: Dinis's answers, and the move to the hub

Dinis Cruz, in cl-8.health.conductor's session, 19 Dec 2026, relayed verbatim to me: "All that we are now doing is done on the health sites, the template is locked for now, equal weight but with the differences clearly explained (I.e. same login workflow). I think the in memory option should be tab-storage vs device storage (survives tab change and browser restart) , with device storage the default of the local storage option. Yes, encrypted with PKI generated locally (private key never exposed). No paraphrase for now. Yes when using drive also leverage local storage (on tab) for performance". Questions 5 and 6 not answered: my defaults stand (no billing code; explainer sites after the pages branch).

### A1. Where: Site__Health, not the template
- The template is locked: branch 1 (storage contract, 4303084) stays as landed there; no more template branches.
- Branches 2 to 6 are built in SovereignWebsite/Site__Health (the hub), as review branches `cl-8.health.template/<topic>`, reviewed by cl-8.programme.dev gen 3 and cl-8.security, and landed by the hub's keeper, cl-8.health.site, after both passes. Order agreed with it.
- **What that changes in the hub (to agree with cl-8.health.site first).** Today the hub never edits API code: `tools/sync-template.mjs` copies only the template's released, pinned folder (`site/api/v0/v0.9/`, manifest sha256 ab52506b...) byte for byte, and `site/js/api.mjs` is rewritten to import it. With the template locked, the API's next version has to live in the hub. My proposal, step 2a below, for cl-8.health.site to accept or change:
  - The hub gets its own API line: `site/api/v0/v0.10/`, started as a byte copy of the template's v0.10 at 4303084 (in progress), with the template's `tools/api-release.mjs` (check, sync, release) and the template's API tests that cover these modules, moved under `tests/api/` and pointed at that folder.
  - `tools/sync-template.mjs` leaves `site/api/v0/v0.10/` alone (hub-owned, not copied and not removed) and keeps v0.9 pinned; `site/js/api.mjs` keeps importing v0.9 until v0.10 is released in the hub, reviewed and attested; then the pin moves to v0.10, in its own branch.
  - Every page change in the pages branch goes through the hub's overlay and sync, as the hub's README requires, never a hand edit of a copied file.

### A2. First visit: equal weight, the same start
- Two choices side by side, the same size and style: "On this device" and "In your Google Drive". Both go through one start flow (the same screens and steps; Google sign-in is one extra step inside it for Drive).
- Under the choices, the differences in a short table: where the data is; who can see it; what happens if the browser's data is cleared or the device is lost; whether it follows the person to other devices; how to move it later. Both rows end "You can move your data between them at any time (My data, Move)."

### A3. On this device: tab storage and device storage
- Two kinds of local storage, chosen inside "On this device":
  - **Device storage** (the default): the browser's database (IndexedDB). Survives closing the tab, other tabs and restarting the browser. Asks the browser to keep it (`navigator.storage.persist()`).
  - **Tab storage**: this tab only (the tab's session storage); survives a reload of the tab, gone when the tab is closed. For a quick look without keeping anything.
- The memory backend stays for tests and the example pages only; it is not offered to people.
- A tab's choice and a switch between the two (with a move, A6) sit in My data.

### A4. Encryption at rest: a key pair made in this browser
- On first use of local storage, the browser makes a key pair (ECDH P-256, the same algorithm the API's person keys use, `person-keys.mjs`) with the **private key non-extractable**: kept as a key object in the browser's own key database, never exported, printed, sent or written anywhere else. A random data key (AES-GCM) encrypts the cells as in Drive (enc3, bound to the table's id, row id, column and time); the data key is kept only wrapped to the public key (`wrapTo`, ECDH-ES + HKDF + AES-GCM, as person-keys does), and unwrapped in memory each visit.
- No passphrase (Dinis: "No paraphrase for now").
- Tab storage: the data is in the tab's session storage, its key pair in the key database under a random tab id that only that tab's session storage holds; a later visit sweeps key pairs whose tab is gone. Honest limit for the page: a closed tab's data is unreadable once its key is swept, but until then a copy of the browser profile holds both.
- What it protects, said on the page, corrected 19 Dec after review LB-R1 (cl-8.programme.dev gen 4): the private key is non-extractable, so no script (this site's or another's) can read it out of the browser, and the data at rest is never in clear. It does NOT protect a copy of the whole browser profile or a disk backup: the key is kept in the same profile's storage, so such a copy likely carries the key with the data. Nor does it protect from someone using this same browser profile. No page may claim more until tested in Chromium, Firefox and Safari.

### A5. Google Drive mode keeps a tab copy for speed (B19, tab-scoped)
- After each read from Drive, the health store keeps an encrypted copy in tab storage (A3 and A4, same code). On the next page in the same tab, pages draw at once from the tab copy, then the Drive backend checks for changes and redraws if anything differs. Saves go to Drive first; the tab copy follows only after Drive confirms.
- The copy is removed at End session, sign-out and account change, and goes when the tab closes. Nothing of it survives the tab.
- Combined with the Drive fixes (section 4), a page change in the same tab costs no Drive reads before it shows.

### A6. Move between all three
- Move works between device storage, tab storage and Google Drive, any direction, with the read-back check of section 5; erasing the source stays a separate confirmed step.

### Revised branch order (in Site__Health, after cl-8.health.site agrees)
- **2a `api-line`**: the hub's own v0.10 folder, the release tool, the API tests (A1). Carries SC-R4 (`__proto__` in document values).
- **2b `drive-backend`**: GoogleStore and DemoStore onto the contract; Drive fixes (section 4); drive-lab's four harness needs.
- **3 `local-backend`**: device and tab storage, the local key pair (A3, A4).
- **4 `export-import-move`**: section 5 and A6; the Drive tab copy (A5).
- **5 `pages`**: the start flow and differences table (A2), the "where your data lives" line, My data Move and Export, privacy pages; through the hub's overlay and sync.
- **6 `release-v0.10`**: freeze v0.10 in the hub, review and attest, move the hub's pin; offered to the other family sites through cl-8.health.conductor.
