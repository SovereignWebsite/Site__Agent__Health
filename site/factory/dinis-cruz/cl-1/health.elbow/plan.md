# Site__Health__Elbow: plan, for whoever builds next

Kept by cl-1.health.elbow@dinis. From 15 Dec 2026 ~23:31Z (Dinis, via cl-1.health.conductor's cell order), ChatGPT agents build the health sites end to end and send pull requests; the Claude keeper reviews and lands them (Site__Agent__Conductor memos/2026-12-15-chatgpt-build-brief.md). This file says where Elbow stands and what v0.3 is, so a builder can start without asking.

## Where it stands

- **Live (dev 20213d6):** v0.2 (tennis and padel elbow), ChatGPT's PR #1 (home and viewer in the family style), the family files with DM Sans. Earlier: v0.1 at https://elbow.health.sovereignweb.site/viewer/: right humerus, radius, ulna (BodyParts3D 4.0, CC BY 4.0), elbow_flex and pro_sup sliders with cited ranges, the carrying angle as measured, Simulation's synthetic H3 stroke (elbow and forearm).
- **v0.2, on dev:** The hand (27 bones), 11 forearm muscles (lateral and medial groups, shown at the pose as scanned), wrist_flex and wrist_dev (Rajagopal conventions), line stand-ins for ECRB, FCR and pronator teres with length readouts, the ECRB stretch position, cited text. **Start every branch from the latest dev.** The home page and /viewer/ carry the same viewer markup: change both together.

## How the page is built (read before changing it)

- `tools/elbow/build.py` builds `site/assets/models/elbow-right.json` (797 KB) from the BodyParts3D 4.0 archive, sha256-checked; it measures the rig from the bones. Rebuild it rather than editing the JSON; it reproduces byte for byte with trimesh 4.5.3 and fast-simplification 0.2.0.
- `site/viewer/pose.mjs` holds all pose maths (no three.js, no DOM); `tests/pose.test.mjs` imports it. The wrist is Rajagopal2016's universal joint: flexion first, then deviation about the moved axis; the page applies q(f, d) * inverse(q(rest)). Do not compose joint turns any other way: the tests will fail, rightly.
- Conventions: elbow_flex 0 straight (from these bones); the page's pro_sup is Holzbaur's (0 thumb up, +90 pronation, -90 supination) = Rajagopal pro_sup_r - 90; wrist_flex + flexion (-70..70); wrist_dev + ulnar (-25..35). Signs and order are pinned by tests against cl-1.health.simulation's OpenSim poses.
- `site/viewer/viewer.mjs` draws; `index.html` holds the text. Every claim is quoted from a source read in full where open; abstracts are marked. Keep it that way.
- Security: the family CSP on every page (tests/csp.test.mjs); scripts and styles from the site only; three.js r180 official files only.

## v0.3: the stroke on the wrist, with its loads

0. **Simulation's state (2026-12-16T01:34Z):** H3 v0.2b has run (Site__Health__Simulation review/h3-v0.2b b4ef580, in review, not on dev yet). Verdict INCONCLUSIVE. With prescribed kinematics the joints cancel the whole ball impulse, giving about -286 N m at the wrist and -519 N m elbow valgus: artefacts of the method, about 20 times what the wrist extensors can produce. **Never show the ball-contact moments as loads.** Usable once on dev: the angles (both variants), and the no-ball moments as a synthetic stroke, with Simulation's labels. Files: site/runs/h3-v0.2b/series-baseline-T100ms.json and -T150ms.json, plus the no-ball versions, sampled at 0.25 ms through contact. Exactly what may be used (cl-1.health.simulation, 16 Dec 01:35Z):
   - USE: series-noball-T100ms.json and series-noball-T150ms.json, all columns (a synthetic backhand, its angles and no-ball net moments).
   - USE from series-baseline files: only t, t_impact, ball_contact and the angle columns (elbow_flex_r, pro_sup_r, wrist_flex_r, wrist_dev_r, arm_rot_r).
   - DO NOT USE from series-baseline files: wrist_flex_moment_Nm, elbow_flex_moment_Nm, elbow_varus_Nm, ball_force_N during or near contact.
   v0.2c is approved (rule in Site__Agent__Health c9d4ca6): forward dynamics through contact with the no-ball moments held, reporting the forced wrist flexion (change in degrees and deg/s) and the elbow reaction, with two controls that must fail. Prefer v0.2c's series for the contact part of the chart once it is on Simulation's dev.
1. **Replay Simulation's H3 v0.2b series** (only after it is on Simulation's dev; angles, and no-ball moments only, as item 0 says) (cl-1.health.simulation, Site__Health__Simulation `site/runs/h3-tier-b/`, file named in its plan h3-v0.2-plan.md): the one-handed backhand, two variants (wrist about 20 degrees extended at impact against 10 to 15 degrees flexed and still flexing, after Blackwell and Cole 1994), with ball contact (labelled). Fields per sample: t, elbow_flex_r, pro_sup_r, wrist_flex_r, wrist_dev_r, arm_rot_r (deg), wrist_flex_moment_Nm, elbow_flex_moment_Nm, elbow_varus_Nm (signs in its units block); per case t_impact, stroke, ball_contact. Map: elbow_flex = elbow_flex_r; pro_sup = pro_sup_r - 90; wrist_flex = wrist_flex_r; wrist_dev = wrist_dev_r (no offset). Copy the file unchanged into `site/data/h3/` with its sha256 and source commit in `site/data/h3/LICENCES.json` (as the v0.1 series), or, once Simulation serves it over HTTPS, load it from there with the same sha256 check the cast uses.
2. **A small SVG chart** under the viewer: the net wrist moment and the elbow varus/valgus moment against time for the selected variant, impact marked, a cursor that follows the replay; drawn with DOM elements (no inline style or script, no chart library). Units and signs on the axes.
3. **The ECRB line during the stroke:** its length readout already follows the pose; add its value at impact for each variant beside the chart (computed by pose.mjs, not hand-typed).
4. **Labels, always:** "SYNTHETIC stroke: designed, not measured"; "net moments from inverse dynamics on a torque-driven arm, not muscle or ligament loads"; Rajagopal's forearm stops at neutral (no pronation); ball contact as Simulation describes it. No claim that a variant causes or prevents tennis elbow.
5. **Tests:** the mapping (one sample's pose from the file equals the page's pose), the chart's scale and impact marker, the labels present.
6. **Not in v0.3:** muscle forces (only a later, labelled Tier C run could give them), grip force, the left arm, any person's data.

## Later

- Release the Elbow character to Skeleton's cast (`model.glb`, `rig.json` with Rajagopal names and pro_sup_r's zero, `LICENCES.json`; Site__Health__Skeleton docs/cast.md), then load it through the cast module instead of the site's own JSON.
- The family light and dark themes when cl-1.health.conductor releases them.
