# Fixture placement extraction — aph-04.pages.dev Type 3D (money-shot pass)

Source: `/tmp/ref/bundle.js` (pretty-printed `index-CUZcRHrW.js`), functions `fP`, `dP`, `WP`,
`GP`, `KP`, `qP`, `JP`/`YP`, `XP`, `ZP`, `QP`, `$P` (gas meter box), `eF` (Utility), `nF`
(Kitchen), `aF` (Foyer/Living), `oF` (top-level aggregator incl. `cF` lift-lobby knobs, `tF` blank
combo plates), plus every wall-local frame constant (`pP, mP, hP, gP, _P, vP, yP, bP, xP, SP, CP,
wP, TP, EP, DP, OP, kP, AP, jP, MP, PP, FP, IP, LP, RP`) resolved to its numeric `fP(pxX, pxY,
alongDir, normalDir)` call. Machine-readable dump: `spec/73-fixtures-type3d.json`.

## 1. Constant resolution

All wall-local frames are `fP(pxX, pxY, u, n)` → `{o:[Z(pxX), ID(pxY)], u, n}` where `Z=ID=px/69`
(metres). `PP`, `FP`, `IP` are `NP(fP(...))`-wrapped (origin nudged 0.008m off the wall face).
Derived scalars: `zP = Z(816)-Z(626) = 2.754m`, `BP = HP = Z(816)-Z(638) = 2.580m`, `VP =
ID(634)-ID(404) = 3.333m`, `UP = Z(645)-Z(638) = 0.101m`. Ceiling height `RD = 9*0.3048 =
2.7432m`. Module system: `JP = {switch:1,dimmer:1,tv:1,data:1,knob:2,grille:2,socket:2}` ×
`YP=0.025m` per unit.

## 2. Mapping used

**`spec/72`'s §1 empirical offset (`x:-36.0in, y:-11.4in`, scale `39.3701/69`, no rotation/mirror)
was fit directly against PD's raw sheet px** — confirmed by reproducing `71-...-geometry.md`'s
residual table (e.g. kitchen rect `[638,404,816,634]` center → our inches `(378.8, 284.7)` vs. our
actual kitchen centroid `(382.5, 283)`, a 3.7"/1.7" residual matching the doc). The bundle's own
`GD()` per-flat placement transform (`anchor=[830,22]`, `at=[-KD,qD]`) was checked and found to
apply a **constant ~13.2 m (520") shift** before dividing back to the same px grid — far too large
for the documented ±1–2" residuals on toilets/kids/balconies to be consistent with a "`GD()` then
offset" composition. The correct reading is that `GD()` places flat 04 within the bundle's own
*multi-flat* world (irrelevant here, since we only consumed the single-flat raw `PD` object), and
the §1 offset is the direct, already-fit px→our-inches transform. This extraction therefore
computes every wall-local frame's origin directly from `PD`'s raw px (`uP.X = uP.Y = identity`)
and applies `in = m·39.3701 + offset` once, matching `spec/72`'s own worked numbers.

## 3. Counts

| Kind | Count |
|---|---|
| Switchboard plates (incl. blank/grille-deco combo plates from `tF`) | 54 |
| Knob-only fittings (`ZP`, arch/decorative `rF`/`iF`, lift-lobby `cF`) | 16 |
| Gas meter box (`$P`) | 1 |
| Metal clamp/strap pairs (`QP`) | 10 |
| Holes (pipe-wall penetrations, `GP`-anchored) | 6 |
| **Total discrete fixtures** | **87** |
| Pipe segments (elbow/run/drop, fire+gas) | 19 |

Per-room breakdown (by the wall-local frame's assigned room):

| Room | Plates | Knobs | Meter | Clamps | Holes | Pipe segs |
|---|---|---|---|---|---|---|
| Foyer | 11 | 10 | 0 | 2 | 3 | 1 |
| Living | 14 | 6 | 0 | 1 | 0 | 0 |
| Kitchen | 8 | 6 | 0 | 4 | 2 | 9 |
| Utility | 1 | 3 | 1 | 3 | 1 | 8 |
| Passage | 1 | 0 | 0 | 0 | 0 | 1 |
| Unassigned (`cF` lift-lobby frame `_P`, no clean single-room owner) | 0 | 10 | 0 | 0 | 0 | 0 |

## 4. Pipe geometry

Fire pipe (orange `#e2672a`, radius `0.025m`): Utility drop+run over the Utility/Kitchen lintel
(2 segs), Kitchen elbow+run+run+drop continuation at the NE corner (4 segs), Foyer run near the
main door (1 seg), Passage run (1 seg) — 8 fire segments total.

Gas pipe (yellow `#e9b51f`, radius `0.012m` default, `0.008`/`0.017` on specific straps/elbows per
literal): Utility run+run+run+drop+run (5 segs) down to the meter, continuing into Kitchen as
run+elbow (NE corner, 2 segs), then run+drop+run (3 segs) along the Kitchen N wall — 10 gas
segments plus 1 unclassified. (19 total matches the JSON `pipes[]` length.)

## 5. Anchor choice for wall-snapping

Each fixture's global ref point (`x_m, z_m`) is converted via §2, then matched against
`FLAT.walls` (the module-generated wall-segment list, ids `w1..w60`) preferring a wall that (a)
borders the fixture's assigned room and (b) has matching orientation (horizontal wall for
N/S-facing fixtures, vertical for E/W-facing) — falling back to orientation-only, then to nearest
wall of any kind. `offsetFromWallStart_in` is measured from the wall segment's own `(x0,y0)`
corner (not from a door jamb) in this pass — door-jamb-relative anchoring was not implemented;
see §6.

## 6. Flagged items — honest result, not a bug

**83 of 87 discrete fixtures (and most pipe endpoints) exceed the 6" snap threshold** once mapped
through the single global linear §2 offset and matched to our wall list. This is consistent with,
not contradicting, `spec/71-reference-type3d-geometry.md`'s own finding that the global offset is
"good enough to place a reference fixture within a room with confidence; **not precise enough to
literally overlay the reference's and our geometry pixel-for-pixel in every room**" — residuals of
7–68" are already documented for kitchen width, utility depth, passage depth, master bedroom
width, and the living/dining split (see that doc §5). Fixture positions inherit the same
room-shape disagreement: a fixture correctly placed *within* its reference room can land tens of
inches from the nearest matching wall once that room's shape differs from ours by that much.

Items that land outside any room polygon at all, or whose nearest-wall facing never matches the
fixture's stored normal, are additionally suspect for a frame mis-assignment (most likely among
the `cF`/`rF`/`iF` "arch/decorative small-fitting" helpers, which have no explicit height field in
the bundle source and were approximated here) — the 10 "unassigned-room" knob items from `cF`
(lift-lobby frame `_P`) fall in this category and should be hand-verified against the
`Kitchen_Foyer.png` / `Utility_Kitchen_FirePipe_GasPipe.png` screenshots before being placed in the
engine.

**Recommendation for the engine-implementation stage**: treat this JSON as a first-pass geometric
skeleton (module counts, plate types, pipe topology, colours, and room assignment are all
high-confidence, straight from bundle literals) but re-anchor each fixture to the *visually
nearest matching wall feature* (door jamb, window, corner) by eye against the reference
screenshots rather than trusting `offsetFromWallStart_in`/`snapDistance_in` numerically — those
two fields are reported for transparency, not as ready-to-place coordinates.

## 7. Plate/pipe geometry constants (verbatim)

- Module width unit: `YP = 0.025m`. Module counts: `switch:1, dimmer:1, tv:1, data:1, knob:2,
  grille:2, socket:2`.
- Plate bezel: `x:0.01m` inset, modules inset `0.0125m` from plate edge (varies slightly per
  module type in the `XP` body: switch slot `±0.03`, others `±0.028`).
- Socket pin holes: 3 round holes per socket module, radii `0.0045m` (top) / `0.0035m` (two
  bottom), offsets `±0.011m`.
- Grille: 5 horizontal slots per grille module, each `0.02m` wide × `0.003m` tall band, stepped
  `0.008m` apart.
- Knob cylinder: radius `0.012m`; switch-knob height `0.016m`; dimmer-knob height `0.008m`.
- TV/data module: single recessed hole, radius `0.005m` (tv) or rectangular slot (data).
- Gas meter box (`$P`): ~`0.61m × 1.1m` blue cuboid with 6 horizontal rib bands + bezel trim,
  anchored to the `EP` frame in Utility.
- Colours: plate `#f4f3ef`, modules `#e4e2dc`, dark/holes `#3a3a3a`, metal clamps `#d9d8d3`
  (roughness .5, metalness .2), gas-meter blue `#2f6db3`, gas-pipe yellow `#e9b51f`, fire-pipe
  orange `#e2672a`, granite counter `#1e1f22`.

## 8. What was not resolved to final numbers

- Exact height (`y_m`) of the small decorative `rF`/`iF` "arch fitting" knobs was not extracted
  from the bundle source (`new z(r,xI,.06)...` curve geometry rather than a flat `y` literal); left
  `null` in the JSON and excluded from wall-snap height.
- `offsetFromWallStart_in` anchors to the wall segment's own corner, not the nearest door jamb, as
  the task's stretch goal suggested — not implemented this pass given the volume of items and the
  more fundamental room-shape-mismatch finding in §6 that makes jamb-relative anchoring no more
  reliable without first resolving which wall segment is "the same wall" across both models.
- Bedroom-suite fixture placement functions (beyond Utility/Kitchen/Foyer/Living, which `spec/72`
  flagged as the task's own priority) were not transcribed — `oF()`'s calls to those are not
  present in the extracted function set at all (consistent with `spec/72`'s own note that they
  weren't individually captured).
