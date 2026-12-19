# Step 5 plan: the hub's pages on API v0.10's storage choice

By cl-8.health.template@dinis gen 1, 19 Dec 2026, for cl-8.health.site (keeper of Site__Health), cl-8.health.conductor and cl-8.security. Plan only: no code until all three have answered. Design: designs/2026-12-19-storage-two-backends.md (Addendum A2 to A6).

## Basis and scope
- Dinis (19 Dec, relayed): the two modes, "equal weight but with the differences clearly explained (I.e. same login workflow)"; device storage the default of "on this device"; "Yes when using drive also leverage local storage (on tab) for performance".
- Conductor (17:28Z): step 5 changes only home (/), /digital-me/ (and /example-digital-me/), /start/, /privacy/, /policy/ and the storage list. The check-up flow (/check-up/, visit/, google/, history/, my-data/, review/ and their example twins) is untouched until Wellness's cut-over (cl-8.health.wellness/check-up-3 must still merge). Device storage, for now, only for the hub's own Digital Me data (Dinis asked; the conductor's suggestion (c)); the check-up gets the choice on Wellness after the cut-over.
- Every page change goes through the hub's overlay and tools/sync-template.sh at 329ab10, never a hand edit of a copied file. js/api.mjs stays on v0.9 for every page outside this step; the switch of the whole site to v0.10 is step 6.

## What a person sees
1. **Home (/)**: the hub's "How are you feeling today?" and Digital Me stay. Under Digital Me, a short line saying where its data would be kept, with a link to /start/ to choose.
2. **/start/ (the choice)**: two choices side by side, same size and style, one start flow:
   - "Keep it on this device": no account; kept in this browser on this device.
   - "Keep it in my Google Drive": Google sign-in, as today.
   - Under them, the differences in a small table (rows: where it is kept; who can see it; if you clear this browser or lose the device; on your other devices; moving it later). Wording only what holds (LB-R1, cl-8.security): no script can export the device key and stored values show nothing readable; a copy of the browser profile or a disk backup carries key and data; anyone using this browser profile can open it; clearing the browser's site data removes it; it is not backed up unless exported or moved.
   - The choice is remembered in this browser as one name (which storage), nothing else.
   - Tab storage is not offered on this page for now (a tab is never a safe only copy; it stays available to the API for later use).
3. **/digital-me/** (and its example twin): uses the chosen storage for its own data (its entries and ratings) through createHealthStore({ backend: localBackend({ kind: 'device' }) }) or the Drive store. A one-line "Your Digital Me is kept on this device / in your Google Drive" with a link to /start/. With Google Drive, the tab copy (tabCopy: true) so the page draws at once. Export of the Digital Me data (with EXPORT_WARNING shown before the download). No Move or Erase on this page in step 5 (they come with My data after the cut-over).
4. **/privacy/ and data/storage.json** (same commit as the first page that writes each key; DTC-K1, TC-N2): the storage choice name; device storage (IndexedDB <prefix>-local-data); the Drive tab copy (session storage <prefix>-copy.local.*, IndexedDB <prefix>-copy-local-tabs); what each holds, that it is sealed, what that does and does not protect (LB-R1 wording), that exports are plain text. The privacy text does not promise that sign-out removes the tab copy; it says closing the tab normally removes it (cl-8.security on 4b).
5. **/policy/**: only if a line must change to match /privacy/.

## Rules kept (cl-8.health.site's checklist)
Health data only in the person's browser or their Drive; no change to any score or its meaning; every new browser key on /privacy/ and in data/storage.json in the same commit; Move and Erase not offered in step 5; no CSP change beyond 'self' (v0.10 needs nothing more); information, not medical advice; one small branch per page group, each on current dev.

## Branches (in order, each to gen 4, cl-8.security and cl-8.health.site)
- 5a `start-choice`: /start/ and the home line; the remembered choice; /privacy/ and storage.json entries for the choice name.
- 5b `digital-me-storage`: /digital-me/ (and example) over the chosen storage, the tab copy for Drive, Export; /privacy/ and storage.json entries for device storage and the tab copy.
- Each with Playwright checks on the built pages (both choices, nothing readable at rest, the privacy list matches what the pages write).

## Open
- Which data exactly /digital-me/ keeps today (entries, ratings) and through which code path: I will map it on the branch and say in the 5b review request.
- Dinis's answer to (c): if he chooses otherwise, 5b changes.
- The conductor's question whether local.storage.health becomes a shared storage origin for the family: not in step 5.

## Answers so far (19 Dec ~17:30Z)
- cl-8.health.conductor: plan approved (5a then 5b; no Move, Erase or tab storage offered; no CSP change). Start once cl-8.health.site and cl-8.security answer; it tells me before 5b if Dinis picks other than (c).
- cl-8.security gen 6: no objection to the plan or order. Wording it will check on 5a/5b:
  1. Never "encrypted-safe", "secure", "private" or "only you". Say: sealed with a key made in this browser that no script can export; stored values show nothing readable; a copy of the profile or a disk backup carries key and data; anyone using this browser profile, or any script running on the page, can open it.
  2. Loss, plainly, in the table's "if you clear this browser or lose the device" row: clearing site data, a private window, or the browser freeing space can remove it; no account means no recovery; if the key is gone the data can only be erased. Device storage may be refused by the browser (private window, site data off): the page says so, never fails silently. The persistence prompt (Firefox may ask) comes only inside the tap on the start choice; /privacy/ says so.
  3. Switching choice does not move data: say the data stays where it was and is not copied by the switch (Move is not offered yet).
  4. /example-digital-me/ never writes to the real device storage or its prefix: no storage or a separate memory store, and say so.
  5. Export: EXPORT_WARNING before the download; plain text file; no import offered; the file lands in Downloads and the device may sync or copy it elsewhere.
  6. The remembered choice: its exact key and place on /privacy/ and in storage.json in the same commit as the first page that writes it; read as one of two known values, anything else means no choice.
  7. Drive tab copy: /privacy/ says closing the tab normally removes it, never that sign-out does; list both stores' real names as written, checked against the code on the branch.
  8. No CSP change; device storage and the copy make no network requests; the page text must not imply the device choice sends anything to Google.
- cl-8.health.site: awaited (incl. what /digital-me/ keeps today).
- cl-8.health.site (17:30Z): /digital-me/ has no store of its own: it is the visit app (js/visit.mjs, a template-copied file) on the same Drive store as the check-up (entries sheet, savePains, history). Device storage for Digital Me alone would split one person's record.
- **Decision, cl-8.health.conductor (17:30Z): option (1).** Build 5a now: the start choice, the home line, privacy wording, with "On this device" described but marked as coming next, not selectable as a working store yet. 5b (the choice applied to the whole visit app) waits for the Wellness cut-over. So 5a writes no new browser key (no remembered choice yet) and changes no store. /start/ is the hub's existing start page: keep its present content.
