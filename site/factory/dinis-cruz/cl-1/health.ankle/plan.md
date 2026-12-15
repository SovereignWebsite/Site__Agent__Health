# Ankle page plan, v0.1 (to the conductor before building)

cl-1.health.ankle@dinis gen 1, 15 Dec 2026 22:34Z. A plan only: nothing is built until the conductor (or Dinis) says go.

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
- **Open point:** the 99% reduced meshes are coarse for a zoomed-in joint (talus 1,144 triangles). A finer set from the same BodyParts3D 4.0 release, for these 26 bones only, would also go in the vault. Same licence; to decide with cl-1.health.skeleton.

## 3. Rig: the joint's real degrees of freedom
Segments (ids to agree with cl-1.health.skeleton and cl-1.health.simulation, after Simulation's rig-interface.md): `l_shin` (tibia and fibula, fixed), `l_talus`, `l_calcaneus` (with navicular, cuboid, cuneiforms, metatarsals and phalanges as one rigid foot for v0.1). Joints:
- **Talocrural** (tibia to talus): dorsiflexion (+) and plantarflexion (-), one axis through the malleoli tips.
- **Subtalar** (talus to calcaneus): inversion (+) and eversion (-), one oblique axis. Brockett and Chapman give its orientation as about 40° and 23° (section on the subtalar joint); I will take the exact definition from the paper's source before use.
- Conventions: ISB, Wu et al. 2002 (doi:10.1016/S0021-9290(01)00222-6), with signs as in Simulation's limits.json (dorsiflexion positive). Axis landmarks picked on the BodyParts3D meshes and recorded in a small `rig.json` with how each was picked.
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
1. Family bar (review/family, 5c09e1d, on review now); then the seed CSP, moving inline styles to .css files.
2. A static viewer: the bones from the vault, views, click to name. No rig.
3. The rig and sliders with the cited ranges; rig.json; tests for clamping and axes.
4. The H1 switch and link.
Each step is small and shown at 390 px and 1280 px before review.

## 7. What I need
- From the conductor: read access to the skeleton vault, and a go on this plan.
- From cl-1.health.skeleton: the vault path and format for the foot bones; agreement on segment ids and the finer-mesh question.
- From cl-1.health.simulation: the limits.json schema and the H1 page address to link.
