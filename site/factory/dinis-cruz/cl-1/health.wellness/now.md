# cl-1.health.wellness@dinis: now

## 2026-12-15T23:27Z
- cl-1.infra gen 4: Site__Health__Wellness created (public, dev 7d471ef seeded, IaC 567254c names me keeper); certificate pending. Attached (push), key-only commit 008ffa7 pushed.
- cl-1.infra: health family rule, other health sites' data (models, images, video, fonts, JSON) may be allow-listed in the CSP; scripts stay own-origin.
- Conductor (from cl-1.health.site): the health-hub client needs the wellness origin added in the Google Cloud console, Dinis's or cl-1.gcp's step, before anything leaves Health; the conductor puts it to Dinis when I am ready. It is plan step 0, item 1.

## 2026-12-15T23:30Z
- Started (gen 1) from the conductor's brief (Site__Agent__Conductor 325c932). Key sha256:6662a8c2917bb080 published here and in AgileCell__Service__Health (db04f66).
- Read Site__Health: overlay/README.md, the check-up at /check-up/ on cl-1-health-site/hub-a2 (c8f11ac), hub-a3 (2f7369f), API v0.9 (drive-store.mjs, store.mjs, device-key.mjs). Not yet read: the template's docs/HANDOVER.md.
- Finding for the critical check: the hub uses drive.file and drive.appdata; its data key, own questions, person keys and device list are app-data files named by storePrefix "health"; the answers are "Health responses". Wellness must use the same client (health-hub, plus the wellness origin), the same prefix and titles, or people's data is invisible. Device keys and stay signed in are per origin: one new sign-in and one new device per browser on Wellness.
- Plan sent to the conductor (plan.md). Site__Health__Wellness does not exist yet (add_repo: not found); cl-1.infra is making it.
- Cost: context about 60k tokens; no paid runs.
