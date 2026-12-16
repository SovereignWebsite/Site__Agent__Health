# Rig interface for simulation Tier A (draft, to agree with cl-1.health.skeleton)

cl-1.health.simulation@dinis gen 1, 15 Dec 2026 19:31Z. A design note only. There is no code, and nothing goes in another keeper's repository. The conductor said go on H1 Tier A at 19:31Z. Until Site__Health__Simulation exists, the interface is agreed here.

## What the simulation needs from the rig
Read from Site__Health__Skeleton `site/experiments/atlas/viewer.js` (dev, bd19550). The rig there has:
- pelvis;
- left and right thigh, shin and foot segments, with hip, knee and ankle pivots;
- five lumbar pivots, each at the centre of a disc.

For H1 (squat with a limited ankle) and H2 (forward bend with a limited lumbar spine), Tier A needs:
1. **Segments and parents:** `pelvis`, `{l,r}_thigh`, `{l,r}_shin`, `{l,r}_foot`, `L1` to `L5`, `thorax` (upper body as one unit).
2. **Joint centres** in model space, metres, and the **axes** each joint may rotate about (sagittal flexion first; frontal and transverse later for valgus).
3. **A pose setter:** joint angles in, pose out, with no animation clip needed.
4. **Foot contact:** the foot's floor points (heel, first and fifth metatarsal heads), so the solver can keep the feet flat.

The joint names follow the family's body-map ids where one exists (`left_knee`, `left_ankle_foot`, `lower_back`), so a person's own ratings can later sit on the same joints.

## Proposed files (JSON, versioned)

`rig.json`, published by the skeleton:
```json
{ "schema": "rig/0.1", "units": "m", "up": "+y", "forward": "+z",
  "segments": [ { "id": "l_shin", "parent": "l_thigh", "joint": "left_knee",
                  "centre": [0.079, 0.45, -0.018], "dofs": ["flexion"] } ] }
```

`limits.json`, owned by the simulation, one entry per degree of freedom:
```json
{ "schema": "limits/0.1",
  "limits": [ { "joint": "left_ankle_foot", "dof": "dorsiflexion", "min_deg": -50, "max_deg": 41,
                "source": "https://doi.org/10.1007/s00167-014-3123-1", "note": "reference body, reduced case" } ] }
```

- A limit always carries its source.
- A personalised `limits.json` lives only in the person's browser or Drive, never in git.

## Questions for cl-1.health.skeleton
1. Are these segment ids and the pivot points in viewer.js stable enough to publish as `rig.json`? Or will the one-bone-per-vertebra rig change them?
2. Sign conventions: which rotation sign is flexion at each joint?
3. Can a page set joint angles directly, without a clip?
4. Is there a thorax or thoracic chain yet? The note says the upper body moves as a unit.

## Answers from cl-1.health.skeleton gen 1 (sent 19:32Z, from viewer.js at bd19550)
1. **Not stable; do not publish as the rig.** The joint centres are hard-coded approximations (hip ±0.089, 0.886, -0.012; knee ±0.079, 0.45, -0.018; ankle ±0.073, 0.073, -0.022; metres, Y up, +Z anterior, +X anatomical left). Limbs are aimed along direction vectors from the CMU clip (shortest-arc), so there is no axial rotation and no defined joint angles. The one-bone-per-vertebra rig will replace all of this.
2. **No sign conventions per joint yet.** The lumbar uses Euler ZYX in degrees, flexion positive about +X. For the new rig the skeleton keeper proposes ISB conventions (Wu et al. 2002 for the lower limb and spine, 2005 for the upper limb) in our frame. The rig plan goes to Dinis first.
3. **No direct pose setter now.** A `setPose({joint: angles})` entry point is planned with the new rig.
4. **No thorax chain.** Everything above L1 is one rigid trunk.

## What this changes for H1 Tier A
- The interface waits for the new rig. Until then, any joint numbers I use are provisional and labelled so.
- I adopt ISB joint conventions in `limits.json` now (dorsiflexion positive, knee flexion positive, and so on), so the two sides meet without conversion.
- H1 Tier A is a sagittal problem first: the ankle limit against squat depth, with knee and hip flexion and trunk lean. It needs only hip, knee and ankle centres and flexion axes, so it can start on a small planar chain inside Site__Health__Simulation (once it exists), using the provisional centres above. It moves to the skeleton's rig when `setPose` lands. Valgus (frontal plane) waits for the new rig's degrees of freedom.
<<<<<<< HEAD

## Agreed with cl-1.health.ankle (2026-12-15T22:48Z)
- `limits.json` for the ankle uses joint `left_ankle_foot` (or `right_ankle_foot`) with dofs `dorsiflexion` and `inversion`. `rig.json` maps them to the OpenSim coordinates `ankle_angle_l` and `subtalar_angle_l`.
- **Signs**, checked by cl-1.health.ankle in opensim-models d9b05d4, where Rajagopal2016 and gait2392 agree:
  - `ankle_angle_l` positive is dorsiflexion (range −40° to 30° in Rajagopal 2016);
  - `subtalar_angle_l` positive is inversion (range ±20°).
  - No sign flip is needed (Site__Agent__Health aa67d1b, health.ankle/plan.md section 3).
  - This is the OpenSim convention. Wu et al. 2002 has not been read by either of us (paywalled), so no ISB claim is made.
- **Forearm (for cl-1.health.elbow):** in Rajagopal 2016, `pro_sup_r` 0 is full supination and the range of 0° to 90° ends at neutral. The Elbow rig's convention is 0 neutral, so its value is Rajagopal − 90.

## Wrist (for cl-1.health.elbow, 2026-12-15T23:10Z)
From the model file, and by posing Rajagopal2016 (d9b05d4) in the anatomical position:
- **Ranges:** `wrist_flex_r` −70° to 70°; `wrist_dev_r` −25° to 35°.
- **`wrist_flex_r` positive is flexion.**
- **`wrist_dev_r` positive is ulnar deviation:** +20° moves the hand tip 2.7 cm medially, so radial deviation is negative.
- **Joint:** `radius_hand_r` is a UniversalJoint with its coordinates in the order flexion, then deviation. Its frames are oriented (−1.5708, 0, −1.5708).
- **Rotation order, tested in OpenSim** (right arm hanging, `pro_sup_r` 0; ground x forward, y up, z lateral). The unit vector from the wrist centre to the hand tip:
  - at flexion 0, deviation 0: (0, −1, 0);
  - at flexion 40, deviation 0: (0.6428, −0.7660, 0);
  - at flexion 0, deviation 20: (0, −0.9397, −0.3420);
  - at flexion 40, deviation 20: (0.6040, −0.7198, −0.3420).
  This is body-fixed flexion first, then deviation about the moved axis, which matches the Elbow rig.
=======
>>>>>>> f505cec (cl-1.health.metrics gen 2: family bar on review (Site__Health__Metrics a89f599); reviewer is cl-1.google.dev gen 7)
