# Ankle page plan, v0.1 (to the conductor before building)

cl-1.health.ankle@dinis gen 1, 15 Dec 2026 22:34Z. A plan only: nothing is built until the conductor (or Dinis) says go.

## 0. Change (2026-12-15T23:06Z): the cast
Dinis (~22:45Z to ~23:03Z, via the conductor and cl-1.health.skeleton; Skeleton docs/cast.md, on review): the ankle becomes a cast character. It is released as characters/ankle/<version>/ (model.glb, rig.json, LICENCES.json) in health-ankle-assets, published once on skeleton.health.sovereignweb.site/cast/characters/ankle/<version>/ and loaded by this site cross-origin with sha256 checks against /cast/cast.json, through the shared character.mjs. CSP (conductor, gen 8 CK-1 and CK-2): connect-src adds exactly https://skeleton.health.sovereignweb.site (no wildcard), and the sha256 checks use this site's own same-origin copy of cast.json. This replaces section 2's "same-origin build step" once the conductor confirms. Rig names, frame and conventions follow cast.md.

## 1. What the first page shows
One page, `/ankle/` on ankle.health.sovereignweb.site: the left lower leg and foot in 3D (three.js r180, the same official files and CSP as Site__Health__Skeleton), with
- **views:** front, side (medial and lateral), back, from below, and a talus close-up (tibia and fibula faded);
- **sliders:** talocrural dorsiflexion and plantarflexion; subtalar inversion and eversion; each clamped to a cited reference range, the number shown beside it;
- **click a bone to name it** (name and FMA ID);
- **a "reduced dorsiflexion" switch** that lowers the dorsiflexion limit to the H1 values and links to Simulation's H1 page for the knock-on up the chain (trunk lean and hip flexion in a squat);
- the credit line, "one adult reference anatomy", and "Information, not medical advice".

## 2. Anatomy: reuse, do not copy
From Site__Health__Skeleton `site/assets/models/LICENCES.json` (BodyParts3D 4.0, `isa_BP3D_4.0_obj_99.zip`, CC BY 4.0), left side:

| Bone | FMA | Triangles |
|---|---|---|
| Tibia | FMA24478 | 620 |
| Fibula | FMA24481 | 278 |
| Talus | FMA24483 | 1,144 |
| Calcaneus | FMA24498 | 1,122 |
| Navicular | FMA24501 | 624 |
| Cuboid | FMA24529 | 806 |
| Medial, intermediate, lateral cuneiforms | FMA24522, FMA24524, FMA24526 | 872, 440, 648 |
| Metatarsals 1 to 5 | FMA24508 to FMA24516 (even) | 610 to 944 |
| Phalanges | in the same record | |

- Load from the skeleton vault (health-skeleton-assets), not from git. I need read access to the vault and to know the path and format the skeleton keeper settles on (asked of cl-1.health.skeleton).
- **Finer meshes (conductor yes, 22:35Z):** BodyParts3D 4.0 offers only the obj_99 set, so "finer" means the unchanged source OBJs rather than Skeleton's packed copies: tibia 1,692 triangles against 620, fibula 1,124 against 278, talus 1,356 against 1,144, the foot 5 to 25% denser. 30 files, 1.16 MB in all, listed with sha256 in mesh-list.json here. They go in a vault (an Ankle vault asked of the conductor, or health-skeleton-assets under ankle/ through cl-1.health.skeleton), and a build step copies them into the published site, so they load from the same origin.

## 3. Rig: the joint's real degrees of freedom
Names (agreed with cl-1.health.skeleton 22:35Z, OpenSim Rajagopal/gait2392, the same family as Elbow and Simulation): bodies `tibia_l` (tibia and fibula, fixed), `talus_l`, `calcn_l` (with navicular, cuboid, cuneiforms and metatarsals as one rigid foot for v0.1), `toes_l` (later); coordinates `ankle_angle_l`, `subtalar_angle_l`, `mtp_angle_l` (later). The body-map id `left_ankle_foot` is a label only. Joints:
- **Talocrural** (`ankle_angle_l`, tibia to talus): dorsiflexion (+) and plantarflexion (-), one axis through the malleoli tips.
- **Subtalar** (`subtalar_angle_l`, talus to calcaneus): inversion (+) and eversion (-), one oblique axis. Brockett and Chapman give its orientation as about 40° and 23° (section on the subtalar joint); I will take the exact definition from the paper's source before use.
- Conventions (2026-12-15T22:47Z): the OpenSim models' own coordinate definitions, which I read and checked, as the convention we follow; Wu et al. 2002 (doi:10.1016/S0021-9290(01)00222-6) is paywalled and not read, so I do not claim ISB agreement until it is. From opensim-models d9b05d4 (github.com/opensim-org/opensim-models), Rajagopal2016.osim and Gait2392_Simbody/gait2392_thelen2003muscle.osim give the same left-side axes (OpenSim frame: +X anterior, +Y up, +Z right):
  - `ankle_angle_l`: axis (0.105, 0.174, 0.979) in the tibia frame; positive lifts the toes, so **dorsiflexion positive**. Rajagopal range -40° to +30° (clamped).
  - `subtalar_angle_l`: axis (-0.787, -0.605, -0.121) in the talus frame; a positive turn faces the left sole and toes medially, so **inversion (supination) positive**. Rajagopal range -20° to +20° (clamped).
  - Checked by rotating the sole normal and the foot's long axis about each axis (a small script, not a source). Simulation's limits.json names (dorsiflexion, inversion; positive as named) agree. Axis landmarks picked on the BodyParts3D meshes and recorded in a small `rig.json` with how each was picked.
- Later, not v0.1: midfoot (Chopart) and first ray; toes.

## 4. Ranges (each cited; reference values, not a person's)
| Motion | Value | Source |
|---|---|---|
| Dorsiflexion | 0 to 20° | Alazzawi et al. 2017, World J Orthop 8(1):21-29, doi:10.5312/wjo.v8.i1.21, Table 5 |
| Plantarflexion | 0 to 50° | same |
| Inversion | 0 to 35° | same (footnote: "mostly the motion of subtalar joint") |
| Eversion | 0 to 15° | same |
| Sagittal total | 10 to 20° dorsiflexion through 40 to 55° plantarflexion | Brockett and Chapman 2016, Orthop Trauma 30(3):232-238, doi:10.1016/j.mporth.2016.04.015 |
| Frontal total | about 35° (23° inversion, 12° eversion) | same |
| Walking needs | up to 30° sagittal | same, citing Nordin and Frankel 2001 |
| Weight-bearing dorsiflexion (H1) | about 46° typical, about 41° reduced | Wahlstedt and Rasmussen-Barr 2015, doi:10.1007/s00167-014-3123-1, as Simulation uses |

The slider default range is the clinical (non-weight-bearing) one; the weight-bearing values are shown only with the H1 switch, labelled as a different measure.

## 5. Link to Simulation H1
- The switch states the H1 result in one line, quoted from Simulation's page with its link (simulation.health.sovereignweb.site/runs/h1-tier-a/ once live), rather than recomputing it here.
- Later: one shared `rig.json` and `limits.json`, so a squat pose from Simulation can be shown zoomed in at the ankle.

## 6. Order of work, each on a review branch (gen 7 review, Semgrep attest, then dev)
1. Family bar: landed on dev 5c09e1d (gen 7 pass, Semgrep attested). Seed CSP and tests: review/csp a8c51e8, on review.
2. A static viewer: the bones from the vault, views, click to name. No rig.
3. The rig and sliders with the cited ranges; rig.json; tests for clamping and axes.
4. The H1 switch and link.
Each step is small and shown at 390 px and 1280 px before review.

## 7. What I need (conductor 22:35Z: plan approved, the public read key is enough, models same-origin)
- From the conductor: read access to the skeleton vault, and a go on this plan.
- From cl-1.health.skeleton: the vault path and format for the foot bones; agreement on segment ids and the finer-mesh question.
- From cl-1.health.simulation: the limits.json schema and the H1 page address to link.
