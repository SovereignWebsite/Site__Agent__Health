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
