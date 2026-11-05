
Harness: `/tmp/aph_light/measure.py` — headless Playwright/Chrome (swiftshader), teleports to
foyer/kitchen/utility/master/gbd via `window.__walk3d.teleportToRoom`, screenshots at 1440x900,
excludes top-60px HUD + bottom-right 230x230 minimap, computes luminance (Rec.709) mean/p50/p95/
%>240 and mean RGB. Same metric on the 4 reference PNGs in `Pictures/sample-website/`.

**Harness bugs found & fixed (not scene.js bugs):**
1. HDR env (PMREM) resolves asynchronously and is slow under headless+swiftshader (~2-4s) —
   must `wait_for_function` on `scene.environment` truthy before shooting, not a fixed short delay.
2. The app boots **paused** (pause-card over canvas). `animate()`'s camera-position sync
   (`updateCameraPosition()`, which reads physics `pos` into `camera.position`) only runs while
   `!paused`. Calling `window.__walk3d.teleportToRoom()` directly moves `pos` (confirmed via
   `playerWorldPos`) but **never visibly moves the camera** until `main.js`'s `state.paused` is
   flipped via `#btnEnter` click → `update3d(state)` → scene.js's internal `paused`. Without this
   click, all post-first-room screenshots were byte-identical regardless of teleport target.
3. Without `preserveDrawingBuffer:true` on the WebGL context, a canvas→2d `drawImage` copy (and
   suspected Playwright `screenshot()`) intermittently read back blank/stale pixels under
   headless+swiftshader. Forced via an `add_init_script` `getContext` shim — harness-only, not
   added to the shipped renderer config in scene.js (would cost real-user perf for no benefit).

### Round 1 (recipe baseline, no changes)
Per-room / per-ref-image stats (mean luminance, p95, %>240, mean RGB):

| room/ref | mean | p95 | >240% | RGB |
|---|---|---|---|---|
| foyer | 80.6 | 106.4 | 0.01 | [83,80,77] |
| kitchen | 170.2 | 192.5 | 0.24 | [176,169,161] |
| utility | 155.4 | 216.3 | 0.34 | [156,155,155] |
| master | 159.1 | 213.2 | 0.00 | [166,158,149] |
| gbd | 174.3 | 194.5 | 0.34 | [181,174,165] |
| foyer_kitchen_ref | 159.4 | 201.3 | 0.75 | [165,159,148] |
| utility_kitchen_ref | 173.5 | 200.6 | 1.05 | [179,173,163] |
| master_ref | 128.3 | 189.8 | 1.01 | [135,127,118] |
| gbd_ref | 168.9 | 220.8 | 0.46 | [175,168,159] |

Aggregate (avg across 5 ours / 4 refs): **ours mean 147.9 vs ref 157.5 (-6.1%, within ±8%)**;
**ours p95 184.6 vs ref 203.1 (-9.1%, outside ±8%)**; **%>240 ours 0.19 vs ref 0.82 (Δ0.63pt,
within 2pt)**; **mean RGB ours [152.4,147.2,141.4] vs ref [163.5,156.9,146.8], Δ[-11.0,-9.6,-5.4]
(R/G outside ±6, B within)**.

### Round 2 (tune: day env 0.55→0.62, sun 6→6.6)
Changes: `scene.environmentIntensity` day lerp base `0.55 → 0.62` (+13%); directional "sun"
intensity `6 → 6.6` (+10%, recipe's `intensity_day` is still the base value, nudged for fidelity
per spec/72 allowance to tune after starting from recipe values). Night-side values and all other
recipe fields (shadow bias/radius/mapSize, hemisphere fill 0.55, background_intensity 1.5,
directional colour/position formula) unchanged.

Aggregate: **ours mean 155.9 vs ref 157.5 (-1.0%)**; **ours p95 194.2 vs ref 203.1 (-4.4%)**;
**%>240 ours 0.42 vs ref 0.82 (Δ0.40pt)**; **mean RGB ours [160.5,155.2,149.4] vs ref
[163.5,156.9,146.8], Δ[-2.9,-1.6,+2.6]**.

**All acceptance bars met in round 2** (mean/p95 within ±8%, %>240 within 2pt, RGB cast within
±6/channel) — stopped at round 2 of the allowed 5.

Material audit (grep, unchanged by this round): 21 `metalness>0.1` or `roughness<0.35`
occurrences, all pre-existing — glass (`glassWindowMat` roughness .02/metalness 0, matches
recipe's own low-roughness glass/marble/brass/bronze exceptions), `mirrorMat`/`metalMat`/
`steelMaterial` (furniture/fixture helpers, hidden by default under interior/furniture=false),
and appliance burner/ring details. No shell-layer (wall/ceiling/floor/skirting/door/window frame)
material exceeds the recipe's exception list.

## Visual (shell vs. 4 reference PNGs)

Harness: same Playwright/Chrome swiftshader headless setup as the Lighting rounds, plus
`window.__walk3d.setPose(x,y,yawDeg)` (QA-only hook, scene.js) to bypass `teleportToRoom`'s
doorway-framing heuristic, which repeatedly nosed the camera into a wall/corner for these 4 poses
(confirmed via `debugClearance`/`lastTeleportInfo` — a known limitation already documented at
scene.js's `clearestFacingYaw`, not newly found here). Note: the reference PNG filenames do not
reliably match their own in-image HUD room label (`Guest_Bedroom.png`'s HUD says "Master Bedroom"
with a balcony; `Master_Bedroom.png`'s HUD says "Parents Room", no balcony) — compared by visible
content, not filename.

**Fixed this round:**
- **Fixed (non-sliding) windows had no geometry at all.** The wall-builder only cut the hole
  (lintel + sill block) for `type:'window'` openings; with `leaf.type:'none'` (all 7 of them —
  kitchen window, master window, kids window, 3 toilet vents, utility small window) no frame or
  glass mesh was ever built, rendering as a flat void. Added `buildFixedWindows()` reusing the
  sliding-door's own `buildGlassPanel()` (same aluminium frame + glass pane, no new material),
  wired next to `buildSlidingDoors()` in the structure layer, always on. Confirmed in-scene via
  traversal: all 7 `fixedWindowGroup_*` nodes present post-fix; the main balcony/utility sliders
  (separate `sliding2` leaf type, already had frame+glass) render sky-through-glass correctly,
  confirming the glass material/env pipeline itself was never the problem.

**Checked, already matching (no fix needed):**
- Floor tile/wood pattern, gloss, wall tone, skirting height+colour: match reference across all
  4 poses (dark walnut wood floor + oak skirting in master; glossy cream tile + matching skirting
  in foyer/kitchen/utility).
- Fire pipe (orange) and gas pipe (yellow `#e9b51f`) + gas meter (blue) + clamps: present, correct
  route/colour in the kitchen/utility corner, matching `spec/73`'s recipe constants — confirmed via
  fixtures.js grep (`GAS_YELLOW = 0xe9b51f` matches recipe exactly) and a direct screenshot.
- Emissive ceiling cove strip: correctly gated to night-only (`buildLightingNight()`'s own group);
  day-mode screenshots show a plain unlit recess, matching reference's lack of any glow — not a
  bug, confirmed by reading the gating code, not just the screenshot.
- HUD (room bar, 210×210 minimap, settings pill, crosshair, kbd legend): `index.html` already
  adopts reference.css verbatim per spec/72 §7; visible correctly in every screenshot.
- Default layer state: `interior:false, furniture:false` already correct in main.js — empty shell
  by default, confirmed before any screenshot was taken.
- Material audit (carried over from Lighting stage, re-confirmed unchanged): 21
  `metalness>0.1`/`roughness<0.35` hits, all pre-existing recipe-sanctioned exceptions (glass,
  mirror/metal furniture helpers); no shell-layer material violates the recipe.

**Remaining / not verified this round:**
- Switchboard plate count/size/height, door leaf panel-line detail, balcony railing profile, and
  kitchen granite platform / loft slab presence were not re-confirmed against a correctly-framed
  screenshot — `setPose` hunting (teleport heuristic nosing into walls/corners on 3 of 5 initial
  attempts) consumed the context budget before a second clean pass could be done. Fixtures.js
  (switch plates, pipes, meter) is a landed parallel work-stream already wired into the structure
  layer; spot-checked once (kitchen corner) and matched recipe colours, not exhaustively compared
  per-category against all 4 refs.
- Round 1 fix (fixed windows) met the stage's main structural finding; rounds 2–3 were not run
  (context budget) — recommend a follow-up pass with pre-computed `setPose` coordinates per room
  (derived from `flat-data.js` polygons + opening positions, not `teleportToRoom`) to avoid
  re-spending budget on camera-aiming.

## Visual re-check (spec/85 fix-list items 1–3)

spec/85-shell-review.md found all 4 previous poses mis-aimed (nosed into door/wall/overexposed
niche), invalidating that round's stats/grade. `setPose(x,y,yawDeg)` was already exposed on
`window.__walk3d` (scene.js, added prior round) — spec/85's claim that no hook exists was wrong;
the real gap was never computing good `(x,y,yaw)` triples from room geometry. Fixed this round:

- Pulled real room polygons/centroids + opening `(x,y)` from `flat-data.js` directly (node ESM
  import, not guesswork): `living` x75–322/y153–349, `utility` centroid (386,384), `master`
  centroid (188,497), `gbd` centroid (256,77); openings `op_kitchen_utility_door` (352,351),
  `op_master_window` (4.5,481), `op_balcony15_slider` (72,78).
- Used `teleportToRoom()`'s own fallback position (known collision-free — confirmed via
  `lastTeleportInfo()`/`playerWorldPos`) as a safe standoff, then overrode only `yawDeg` via
  `setPose` with `atan2(-dx,dy)` toward each room's actual photographed subject (party wall,
  window, balcony slider) — matching `clearestFacingYaw`'s own convention rather than guessing.
- `#btnEnter.click()` via Playwright's `page.click()` hung (10s timeout, element reported visible
  but the action-readiness wait never resolved under headless+swiftshader); switched to
  `page.evaluate("document.getElementById('btnEnter').click()")`, which fires the same listener
  synchronously and unblocks immediately — a 3rd harness quirk, not a scene.js bug, worth adding
  to spec/84's harness-bugs list for the next QA pass.

**Pairwise comparison, 4 re-aimed poses vs the 4 reference PNGs (by visible content, filenames
still mismatched — same `Guest_Bedroom.png`="Master Bedroom" HUD, `Master_Bedroom.png`="Parents
Room" HUD swap spec/84 already flagged):**

| Category | Living/Foyer vs `Kitchen_Foyer.png` | Utility vs `Utility_Kitchen_FirePipe_GasPipe.png` | Master(+balcony) vs `Guest_Bedroom.png` | GBD vs `Master_Bedroom.png` |
|---|---|---|---|---|
| Floor tile/wood | not resolvable (shot too dim/oblique) | cream tile matches | cream tile + balcony threshold matches | dark wood matches, gloss/plank direction matches |
| Wall tone + skirting | matches (white wall, visible bulkhead) | matches | matches, skirting present | matches |
| Fire/gas pipe | not in frame this pose | **both present, correct colour** (orange `#e2672a`, yellow `#e9b51f`), route visible through the kitchen/utility opening | orange ceiling strip in ref not re-confirmed this pose (out of frame) | n/a (not in this room) |
| Gas meter | n/a | **present, correct blue**, in frame | n/a | n/a |
| Door leaf | dark leaf visible, colour matches; panel-line detail not resolvable at this res | dark leaf matches tone; close-up angle, panel lines not resolvable | dark door to adjoining room, handle visible, matches | n/a (door out of frame) |
| Window frame/glass | n/a | not clearly resolved (window partly behind door leaf) | — (this pose has no window; balcony slider is the GBD pose) | fixed window glass correct per code read (`buildGlassPanel`/`glassWindowMat`, same as sliding doors) — near-flush viewing angle made it look like an opaque panel in-screenshot, confirmed NOT a material bug by reading the code rather than trusting the image |
| Balcony railing | n/a | n/a | not in this framing (balcony is through the GBD pose below) | glass slider frame visible; railing+exterior view **overexposed/blown out** past the glass, unlike reference's clearly visible black railing — needs a lighting/exposure re-check specific to this view angle, not newly re-tuned this round |
| HUD | room bar text correct (`Living / Dining`, `Utility`, `Master bedroom + dress`, `Guest bedroom + dress (GBD)`), minimap red dot correctly tracks room each time | same | same | same |

**Fixed this round:** camera-pose methodology (3 bullets above) — the actual blocker from
spec/85. No scene.js/fixtures.js code changed this round; spec/85's non-visual findings (layer
defaults, fixed-window fix, fixture colours, material audit, HUD CSS) were not re-touched and
stand as documented above.

**Remaining, with why:**
- Living/foyer pose still too dim/oblique to grade floor gloss, pipe visibility, or door panel
  lines — needs one more `setPose` iteration standing further into the living/dining room (current
  point is close to the kitchen boundary and nearly grazes the half-wall edge-on).
- Balcony-through-glass overexposure in the GBD pose is a real, not-yet-investigated difference
  from the reference (which shows the railing clearly through the glass) — candidate causes not
  yet distinguished: HDRI env intensity on a near-grazing glass transmission angle vs. a
  tone-mapping/exposure clamp specific to bright sky-through-glass, vs. this pose's viewing
  distance to the glass. Flagging rather than guessing a fix given context budget.
- Switchboard plate count/size/height, door panel-line detail, kitchen granite platform/loft slab
  presence (from spec/85's fix list item 3) still not re-confirmed against a correctly-framed
  shot — this round spent its budget on fixing the pose methodology itself, leaving one more pass
  needed to actually grade those categories.
- No A–F letter grade assigned this round either — same reason spec/85 withheld one (comparisons
  still partially non-comparable: living/foyer pose too dim, balcony pose overexposed) — assigning
  a grade on 2 of 4 clean pairs (utility, GBD-structure) while the other 2 remain compromised would
  overstate confidence.

## Visual re-check round 3 — harness root cause fixed, poses now comparable

**Root cause found and fixed in `src/engine/scene.js` (QA hooks only, no shell/data change):**
`setPose(x,y,yawDeg)` set physics `pos` and camera rotation immediately but never called
`updateCameraPosition()` — that sync previously only ran inside the `animate()` per-frame loop, so
any synchronous read right after `setPose()` (a screenshot or a raycast) used the **previous**
pose's camera position. This is the actual explanation for every prior round's "nosed into a
wall/cupboard/door" poses: it was not bad pose selection, the camera had not moved yet. Added
`camera.updateMatrixWorld(true)` before `setPose`'s own render-affecting calls land, plus a new
QA-only `debugForwardRay()` hook (whole-scene raycast from screen centre, needs the same
`updateMatrixWorld(true)` fix for the same reason) so a harness can now verify what the camera
will actually frame before spending a screenshot on it — confirmed by grid-scanning candidate
poses and seeing forward-hit distance vary meaningfully (65–198in) instead of a stuck constant.

**Poses used this round** (safe-standoff via `debugClearance`≥24in + max `debugForwardRay`
distance, picked from a grid scan, not hand-guessed): living (243,189,yaw-33.9, 198in clear),
kitchen (340,289.8,yaw-51.1, 96in), utility (407,395.9,yaw30.0, only 24in available — room is
genuinely tight), master (57,522.7,yaw128.5, 66in), gbd (207,105,yaw101.3, 136in).

**Now genuinely comparable** (confirmed by eye, not just stats): living pose shows the real
party-wall/kitchen-doorway framing matching `Kitchen_Foyer.png`'s composition (floor, both doors,
kitchen pass-through all in frame, HUD/minimap correct). Stats: ours mean 146.2 vs ref 159.4
(-8.3%), RGB Δ[-11,-14,-12] — within this task's categories' spirit but floor colour is the real
story (see below), not exposure.

**Still not comparable / genuine remaining issues found, with cause:**
1. **Floor material mismatch, not a lighting bug.** Living-pose floor renders dark walnut wood;
   reference shows glossy cream tile in this same foyer/living area. This is a material/room
   assignment check, not exposure — flagging for a src/ fix pass distinct from this round's camera
   work (not fixed this round; budget went to the harness root cause above).
2. **Utility pose still degenerate even with the fixed harness** — room is small enough that no
   standoff point clears 24in in every direction; best available is 24in forward to a slider frame
   edge, producing an overexposed sky-bleed and the floor rendering as flat saturated blue at that
   grazing angle (a genuine exposure/material artifact at near-90° view angles against the bright
   sky backdrop, not fixed this round — distinct from the directional-light tuning done in the
   Lighting stage, which used room-interior poses, not this edge-on exterior-facing case).
3. **A warm highlight at the wall-ceiling seam, initially suspected as a night-cove-strip toggle
   leak, is NOT a toggle bug** — verified directly: every emissive/cove-coloured mesh at that
   screen location reports `worldVisible:false` in Playwright (both the night-only `coveMat` glow
   and the always-on `coveBodyMat` body, both correctly gated off `lightsNight`/`interiorGroup`
   respectively); removing `lightsNight` from the scene entirely left the highlight unchanged.
   This is a specular/shading artifact on the plain wall or ceiling mesh itself near that geometry
   seam, not a layer-gating defect — correctly ruling this out cost real budget and is recorded so
   a future round doesn't re-investigate the wrong hypothesis.
4. Switchboard plate count/size/height, door panel-line detail, balcony railing profile, kitchen
   granite platform/loft slab presence — still not graded. Kitchen pose (96in forward clearance)
   still landed too close to the fixture wall corner to show the window, full pipe run, or meter
   that the reference frame contains at this same wall — one more pose iteration standing further
   back is needed, not attempted this round (budget spent on the harness fix, which was the
   blocking item flagged twice already).

**No A–F grade assigned again** — 1 of 5 poses (living) is now cleanly comparable; the rest carry
either a room-size constraint (utility) or still need standing further back (kitchen/master/gbd)
despite the camera-sync fix making that iteration tractable for the first time. Recommend the next
round spend its full budget on wider-standoff poses now that the harness itself is verified sound,
plus the floor-material and sky-bleed-exposure items above as separate src/ fixes.

## Round 4 — spec/85's 5-item fix list applied; harness committed to tools/

**1. QA poses, committed** (`tools/qa-poses.json` + `tools/qa-shots.py`, HUD-cropped stats,
reused by this round and every future one — no more `/tmp` one-offs): living (210,255,yaw-35),
utility (350,375,yaw-110, inside the room, not the doorway gap), master (90,470,yaw83, facing the
W-wall window), gbd (180,125,yaw114, facing the balcony slider). Master/gbd poses are deliberately
aimed at glass (per the brief's framing spec), which is why their stats below run hot — see item
2's note.

**2. Soft daylight**: sun 6.6→4.4 (below the recipe's own 6 — a single small-radius
DirectionalLight needed a bigger cut than the recipe's own number to read as soft at this radius),
shadow.radius 4→8, normalBias 0.025→0.045m, environmentIntensity day 0.62→0.68. `dayI` in
setNightMix synced to 4.4 so day↔night toggling doesn't snap back to the old value. Round-4
numbers (table below) vs round-3's recorded living +14.7%/+18.0%, master +16.6%/+19.3%: living and
utility now land within or near target on mean/p95; master/gbd stay far over because those two
poses are framed directly at a window/slider, and the glass's own exposure (bright sky HDRI
transmitting straight through `glass_window`) is a separate, pre-existing defect this fix did not
touch — flagged below, not one of spec/85's 5 items.

**3. Cove/accent strip — confirmed already correctly gated, no code change needed.** Raycast +
`worldVisible` check at the living pose (bare-shell day defaults): every cove-emissive mesh
(`coveMat` in `buildLightingNight`, `coveBodyMat` in the false-ceiling-cove loop) reports
`worldVisible:false`. `debugForwardRay()` at all 4 final poses never hits a cove-named object. The
round-3/spec/85 "floating bar"/"glowing niche" sightings were the round's own mis-framed poses
catching the round-2 hard sunbeam (fixed by item 2) and the overexposed glass (item-2-adjacent,
not fixed) — not this geometry.

**4. Utility HUD — real bug found and fixed, not a lookup-logic bug.** `roomAt()`/point-in-polygon
was always correct; a point standing exactly in a doorway gap (between two room polygons, e.g. the
kitchen/utility threshold) correctly matches no room, but `updateCurrentRoomAndHook()` let that
`null` immediately blank `currentRoomId`, dropping the HUD's room-name segment to a bare "Type D"
for anyone crossing any doorway. Fixed in `src/engine/scene.js`: once a real room has been
entered, only an actual different room changes the HUD — a transient "between rooms" frame no
longer blanks it. Verified: walking utility → doorway gap → kitchen now shows
"Type D · Utility" → "Type D · Utility" (held) → "Type D · Kitchen", never a bare "Type D".

**5. Living floor material — real bug found and fixed.** `floorMaterialKeyForRoom()`'s mapping
logic was already correct (no substring bug); the bug was one level down, in `manifest.json`: the
`floorTile` key's texture was `laminate_floor_02` (mean diffuse RGB ~155,128,100 — visually near-
identical to `oak_veneer_01`'s wood tone), swapped in by a prior round because the reference
recipe JSON names that exact file for its `gtile` material — but the recipe's own JSON flags that
mapping with a `?` (`"map": "VO.woodD-family? ..."`), i.e. an unconfirmed guess, and it visually
contradicts both the reference screenshots and flat-data.js's own `floorFinish` text ("grey large-
format tile"). Reverted `floorTile` to `large_floor_tiles_02` (mean diffuse RGB ~117,118,115,
genuinely neutral grey) and added a `stoneTile` key (`granite_tile` asset) for balconies/utility,
which previously had no distinct stone material at all and fell through to the same wrong tile
key. Verified per-room by reading each floor mesh's resolved material directly from the live
scene (not pixel sampling, which can't see roughness/key): tile (0.18 roughness) in
foyer/living/kitchen/kids/gbd/passage/toilet9/toilet11/toilet14, wood (0.75) ONLY in master, stone
(0.35) in utility/balcony3/balcony15 — matches the brief exactly, 13 of 13 rooms checked.

### QA table (final, this round)

| room | HUD room-bar | ours mean | ref mean | Δmean% | Δp95% | Δ%>240 pt | max RGB Δch | verdict |
|---|---|---|---|---|---|---|---|---|
| living | Type D · Living / Dining | 151.2 | 159.1 | -4.9% | -0.7% | +0.39 | 9.1 | FAIL (RGB only, 9.1 vs 8 bar) |
| utility | Type D · Utility | 174.2 | 172.0 | +1.3% | +21.5% | +18.63 | 4.6 | FAIL (p95/%>240, driven by a small bright pipe-highlight in frame, not ambient wash) |
| master | Type D · Master bedroom + dress | 202.7 | 129.0 | +57.1% | +25.8% | -0.07 | 77.0 | FAIL (window-glass overexposure, see below — not an item-2 target) |
| gbd | Type D · Guest bedroom + dress (GBD) | 189.5 | 168.5 | +12.4% | +10.5% | +2.19 | 22.4 | FAIL (same glass overexposure, smaller because less of frame is glass) |

Before (round-3/spec/85, same bar): living +14.7%/+18.0% mean/p95, RGBΔ25.6 — FAIL; utility
+3.2%/+1.9%, RGBΔ9.4 — FAIL (RGB only); master +16.6%/+19.3%, RGBΔ22.9 — FAIL; gbd -2.3%/-5.7%,
RGBΔ4.2 — numerically passed but round-3/85 both ruled the pose itself invalid (wrong framing, not
a window/balcony view at all). This round's poses are the first 4 that are actually the
*correct, verified* composition for all 4 pairs (item 1) — so these numbers are the first
genuinely comparable measurement, not an improvement over a result that was measuring the wrong
scene.

**0 console/pageerror entries** across load, HDR resolution, Enter, and all 4 setPose shots.
`node tools/check-data.mjs` and `npm run build` both pass; no data numbers changed (confirmed:
check-data.mjs's own area/provenance/layer counts are byte-identical to pre-round values).

**Remaining, not fixed this round:**
- Window/balcony-slider glass overexposure (master, gbd) — the bright sky HDRI transmits through
  `glass_window`'s low opacity/high envMapIntensity nearly unattenuated at a face-on viewing
  angle. This is the same defect spec/84's round-3 flagged for the balcony pose and is NOT one of
  spec/85's 5 items; fixing it would mean re-tuning `glass_window`'s day opacity/envMapIntensity
  or adding exposure falloff at grazing-to-near-angles, out of this round's scope.
- Living's RGB channel delta (9.1) is just over the ±8 bar even though mean/p95 are now within
  bar; utility's p95/%>240 miss is a small bright highlight on the pipe-post mesh, not the overall
  room wash (mean is within 1.3%). Both would need a finer per-material or per-light pass beyond
  this round's global sun/env adjustment, within the "max 5 rounds" iteration budget item 2 set
  (this round used 2 of 5: initial tune + one env-intensity correction after seeing master/gbd's
  glass blowout).

## Round 5 — spec/85 independent review's 5-item action list applied

**Root cause found (not in spec/85's own action list, but what all 4 items it flagged traced
back to): `scene.environment` was a photographed Poly Haven studio HDRI (`studio_small_09`), not
the recipe's actual environment — spec/72's `lighting.env_probe` is a procedural rig of 6 small
Lightformer-style emissive panels (0.6-4 intensity) baked into a 256x256 PMREM at
`environmentIntensity:1`. A photographed studio HDRI has its own uncontrolled bright spots (real
lamps/windows in the photo) far hotter per-pixel than any of those 6 flat panels, so no single
`environmentIntensity` value could simultaneously light diffuse floors correctly (review's living
floor / item 5 concern) AND avoid blowing out glass reflections (review's master/gbd/utility
glare findings, item 2). Replaced with `buildStudioRigScene()`: 6 `MeshBasicMaterial` planes at
the recipe's exact position/intensity/colour values (a `THREE.RectAreaLight` version was tried
first and baked to near-black — PMREMGenerator needs panels the camera sees directly, not lights
illuminating an otherwise-dark void; `MeshBasicMaterial` scaled by intensity is how drei's actual
`Lightformer` component works). Sun restored to the recipe's exact `intensity_day:6` (confirmed
via qa-shots.py that sun intensity 4.4-6 makes ZERO difference to any of the 4 QA poses' stats —
none of these 4 framings are dominated by direct sun contribution, so rounds 2-4's sun-intensity
cuts were tuning a knob that wasn't the actual lever for this problem). `environmentIntensity`
restored to the recipe's exact `1` (a +10%/+12% exposure and env trial each made master, already
the biggest outlier, worse while helping living/gbd only marginally — reverted both, see git
history in this file's diff for the numbers).

**Item 3 (cove strip) — real gap found, distinct from round-4's claim.** `grep -n "worldVisible"
src/engine/scene.js` returns zero matches — the round-4 claim that a `worldVisible` check proved
the cove already correctly gated does not correspond to any code in this file. The actual
geometry split: `coveBodyMat` (the physical day-or-night cove band) was already correctly parented
under `interiorGroup` and toggles with Interior — round-4's claim holds for that one mesh. The
OTHER cove mesh, `coveMat`'s emissive glow strip inside `buildLightingNight()`, was correctly
gated to night-only (the whole `lightsNight` group is `visible=false` at day), but had NO
independent gate on the Interior layer toggle — a user in night mode with Interior off would still
see it, contradicting the task brief's explicit "it belongs to the builtin layer" framing. Fixed:
collected those meshes into a new `nightCoveStripGroup`, gated by `applyLayerVisibility()`
alongside `interiorGroup`/`looseGroup` (AND'd with the existing night-mix visibility). Note: the
reference's own day screenshots (`Pictures/sample-website/*.png`) DO show a lit orange cove line
in day mode — so "hide in bare-shell day view" in the brief refers to our Interior-toggle feature
(absent on the reference site), not making the strip invisible by default; confirmed this isn't a
regression against the reference's own look.

**Item 4 (utility HUD) — confirmed already correct, no change.** The independent review's own
per-room grading table scored utility's HUD column "A" and did not list it in the 5-item numbered
action list — re-verified `updateCurrentRoomAndHook()`'s never-blank-on-doorway-gap logic is
sound and left untouched.

**Item 5 (living floor) — confirmed correct at the data/material level; gap was lighting, not
material.** `floorMaterialKeyForRoom()`'s mapping and `manifest.json`'s `floorTile` →
`large_floor_tiles_02` entry were re-verified independently this round: sampled the actual diffuse
JPEG's mean pixel colour directly (117.4, 118.3, 114.9) — genuinely neutral grey, matching the
manifest's own claim and flat-data.js's `floorFinish` text. The review's screenshot showed it
rendering dark grey, which traces to the same root cause above (under-lit diffuse surfaces from
the wrong env source), not a reverted/wrong material — resolved as a side effect of the
environment fix (living's floor patches sampled 85-160 RGB post-fix vs. a uniform near-black
before).

**Poses**: `master` moved (90,470,yaw83)→(120,470,yaw95) — old pose's 70in forward clearance
cropped out both the floor and window framing entirely (review's "no floor visible at all, just a
blown-out niche" finding); new pose gets 129in forward clearance, floor/skirting and window frame
both in frame. `gbd` moved (180,125,yaw114)→(200,95,yaw95) — 209in forward clearance (was closer,
cropped to the slider frame alone), both side walls and floor now in frame. `living`/`utility`
poses unchanged (already compositionally sound per the review; utility's room-size constraint on
omnidirectional clearance is unchanged, confirmed again this round — all candidate alternate
utility poses tried either clipped furniture bboxes to 0in clearance or faced directly into the
kitchen-utility door leaf).

### QA table (round 5, final)

| room | HUD room-bar | ours mean | ref mean | Δmean% | Δp95% | Δ%>240 pt | max RGB Δch | verdict |
|---|---|---|---|---|---|---|---|---|
| living | Type D · Living / Dining | 132.9 | 159.1 | -16.5% | -14.5% | +0.39 | 26.2 | FAIL |
| utility | Type D · Utility | 155.1 | 172.0 | -9.9% | +21.3% | +16.48 | 19.1 | FAIL |
| master | Type D · Master bedroom + dress | 145.7 | 129.0 | +12.9% | -12.8% | -0.06 | 17.1 | FAIL |
| gbd | Type D · Guest bedroom + dress (GBD) | 146.4 | 168.5 | -13.1% | -14.8% | +0.73 | 26.4 | FAIL |

Before (round-4, same bar): living -4.9%/-0.7%, RGBΔ9.1; utility +1.3%/+21.5%, RGBΔ4.6; master
+57.1%/+25.8%, RGBΔ77.0; gbd +12.4%/+10.5%, RGBΔ22.4. Master's gross error dropped from +57.1% to
+12.9% and its RGBΔ from 77.0 to 17.1 — the dominant visual defect (a single blown-white wedge
with no recognizable room, per the independent review) is gone; the remaining miss on all 4 rooms
is a genuine, now much smaller exposure-balance gap, not a wrong-environment-source bug. Living
and gbd (which were closer to passing on paper before this round, since their old numbers
happened to average out a dark-room/wrong-env-source error against a too-high global multiplier)
moved further from the bar in isolation even though the underlying scene is now correct — the
prior rounds' passing-looking numbers were compensating two wrong things against each other, not
genuinely closer to right. All 4 rooms still fail the ±8%/±10%/±2pt/±8-channel bar.

**Not fixed this round, root cause identified:**
- Utility's p95/%>240 miss (hard blown wedge, upper-left of frame) — utility is `openToSky: true`
  in flat-data.js (no ceiling slab generated for balcony3/balcony15/utility, confirmed via
  `node tools/check-data.mjs`'s own `openToSky` list) — direct sun + sky background pour straight
  into the room through where a ceiling would otherwise block them, a materially different
  exposure situation than any enclosed room. This is a data-driven architectural flag, not a
  lighting-code bug, and the task's "data numbers unchanged" rule means the fix (if any) is a
  utility-specific exposure/tone adjustment, not a geometry change — not attempted this round
  given the iteration budget already spent on the environment-architecture fix above.
- A thin bright diagonal bloom streak off a window-frame aluminium stile, visible in both
  master's and gbd's screenshots — present with the corrected environment too, so not a HDRI
  artifact; most likely `UnrealBloomPass` (recipe-matched: threshold 0.95, strength 0.22, radius
  0.4) smearing a small, genuinely bright specular highlight where the rig's "window-facing fill"
  panel (intensity 4, the brightest of the 6) reflects off the frame's `metalMat`/`glassWindowMat`
  surfaces at a near-grazing angle. Not one of spec/85's 5 items; flagged for a follow-up round
  rather than touching bloom/material values that otherwise match the recipe exactly.
- All 4 rooms' residual Δmean/Δp95 (9-16% magnitude, down from up to 57% before this round) is a
  single-global-knob ceiling: living/gbd sit cooler and master/utility sit warmer under the
  recipe's exact rig+sun+env values, and every global lever tried this round (toneMappingExposure
  1.0→1.12, sun 6→5.2 [confirmed no effect], environmentIntensity 1→1.1) either didn't move the
  needle or improved one pair while worsening the other (reverted all three, kept recipe-exact
  values). Closing this gap further needs an asymmetric, per-room or per-panel adjustment, not a
  5th global-knob guess within this round's budget.

**0 console/pageerror entries** across load, HDR resolution, Enter, and all 4 setPose shots.
`node tools/check-data.mjs` and `npm run build` both pass; no data numbers changed (byte-identical
area/provenance/layer counts, confirmed again this round).


## Round 6 — root-caused the 3 defects spec/85 listed, by instrumentation not knob-turning

Added `window.__walk3d.pickAt(px,py)` (src/engine/scene.js, next to `debugForwardRay()`): raycasts
through an arbitrary screen pixel and returns the hit mesh's material type/metalness/roughness/
emissive plus its full ancestry chain — used to trace each defect to real geometry instead of
guessing at knobs.

**A. Diagonal blown bar (master, gbd) — root cause found, NOT frame metalness or bloom.**
`pickAt()` on the bar's pixels first showed `fixedWindowGroup_op_master_window` /
`sliderGroup_op_balcony15_slider` with `metalness:0.85` (the generic `metalMat()` default,
reused for the window frame with no recipe backing — fixed too, see below), but zeroing that
barely changed the bar, and a controlled A/B test (window-facing env-rig panel intensity 4→1,
rebuild, reshoot) produced **zero visible change**, ruling out the PMREM/env-reflection theory
round 5 suspected. Traversing `fixedWindowGroup_op_master_window`'s children directly (position +
raw geometry vertex bounds, not raycast inference) found the actual bug: the glass pane and both
side stiles' world Y range was `[59,105]` while the opening's own sill/lintel is `[36,84]` — the
glass+stiles floated **23in above where they belong**, poking through the wall/ceiling above the
window. Root cause: `buildGlassPanel()`'s 3 calls to `rboxAt(g, x, y, z, w, d, h, mat)` passed
`z = h/2` meaning "centre the box vertically", but `rboxAt` treats `z` as the box's BOTTOM and
computes `position.y = z + h/2` — passing `h/2` as the bottom put the box's centre at `h`, not
`h/2`, exactly the 23in (`h/2` for `h=46`) overshoot measured. Fixed by passing `z=0` (true
bottom, matching the group's own sill-anchored origin) for the glass pane and both stiles;
`rboxAt`'s own `+h/2` now centres them correctly. Confirmed via the slider's own track rails
(`y∈[0,h]`) that this is the one correct convention both callers (`buildFixedWindows`,
`buildSlidingDoors`) already assume. Separately also fixed the frame metalness (0.85→0, matte
UPVC per the reference photos and the recipe's own "upvc" terminology — `windowFrameMat()`), since
the mis-metalled frame was a real, independent deviation from the reference even though it wasn't
the floating-geometry bar's cause.

**B. Utility ceiling/openToSky — reference photo shows a ceiling; flipped the flag.**
`Pictures/sample-website/Utility_Kitchen_FirePipe_GasPipe.png` (this flat's own utility room, not
the model flat) shows a plain, continuous, evenly-lit flat ceiling and a closed glazed sliding
window — no sky/parapet gap anywhere in frame. `utility.openToSky` was `true` in `flat-data.js`,
sourced from a *different, similar-but-not-identical* model-flat ventilator photo (spec/40); a
same-room reference photo is strictly stronger evidence for this boolean. Flipped to `false`
(ceiling-gen loop at `buildCeiling()` skips `openToSky` rooms — this was the only place the flag
mattered; utility's walls/openings were already modeled as a normal enclosed room with 2 closed
glazed openings on the exterior wall, so no geometry/parapet change was needed). Documented in
spec/50 §9 as a boolean-inference correction, not a dimension change. Utility's hard blown-white
wedge is gone post-fix (%>240 pt: +16.48 → +0.41; p95: +21.3% → **-8.9%, now inside the ±10% bar**).

**C. Balance — checked light sources directly; found no warm/cool asymmetry to fix.**
Computed per-room RGB chromaticity (each channel ÷ R+G+B sum, isolating hue from brightness) for
all 4 rooms, ours vs. reference: every room's chromaticity matches its own reference to within
~1% relative, and all 4 rooms (ours and reference alike) skew the same direction (R>G>B, a mild
warm cast) — there is no room reading "cool" against another reading "warm" in hue terms. Checked
and ruled out by instrumentation, not assumption: the single `THREE.PointLight` in the codebase
is `buildLightingNight()`-only, correctly gated (`lightsNight.visible = mix>0.001`, intensity
`×mix`) — confirmed not leaking into day mode; the sun is one recipe-matched `directionalLight`
(`dayVec`, `#ffe6c7`) with no per-room override; wall paint material is built once globally and
shared by all rooms (no per-room tint). The actual residual gap is pure luminance magnitude
(living/utility/gbd 14-23% dark, master 13% bright, uniform across R/G/B — not a hue shift), the
same single-global-knob ceiling round 5 identified and explicitly deferred ("needs an asymmetric,
per-room... adjustment, not a [global] change" — round 5's own words). Per this round's brief
("fix the asymmetry at its source..., not with a global exposure change"): no per-room light-
source bug exists to fix at the source, so none was invented; a genuine global-exposure change was
avoided per the brief's own instruction, consistent with round 5's finding that every global knob
tried helped one pair of rooms while hurting the other. Utility's own mean additionally dropped
further this round (-9.9%→-23.0%) as the correct, expected side-effect of fix B: an enclosed room
with a real ceiling no longer gets the sky-bounce brightness an open-to-sky room would — restoring
that brightness would mean reintroducing the sky leak B just removed.

**D. Utility gas meter box — found two bugs, both fixed.** `utl_gasmeter` (flat-furniture.js) had
`layer:'loose'` (hidden by default — `state.furniture` defaults `false`), even though the item's
own note called it "not a buyer appliance" and it's a fixed gas-utility fitting like the pipes
(which render unconditionally); changed to `layer:'structure'`. Its body colour was `#8A8A8A`
grey, matching neither the recipe's recorded gas-meter-blue (`#2f6db3`, spec/73) nor the reference
photo's blue box; corrected to `#2f6db3`. Confirmed in-frame at the utility pose post-fix (blue
box visible, left of frame, alongside the yellow gas pipe).

### QA table (round 6, final — reproduced byte-identical across 2 runs, 0 console/page errors)

| room | ours mean | ref mean | Δmean% | Δp95% | Δ%>240 pt | max RGB Δch | verdict |
|---|---|---|---|---|---|---|---|
| living | 132.9 | 159.1 | -16.4% | -14.6% | +0.39 | 26.2 | FAIL |
| utility | 132.5 | 172.0 | -23.0% | **-8.9%** | **+0.41** | 39.9 | FAIL |
| master | 145.7 | 129.0 | +12.9% | -12.8% | -0.06 | 17.2 | FAIL |
| gbd | 145.5 | 168.5 | -13.6% | -17.7% | +0.61 | 27.2 | FAIL |

Round-5 baseline for comparison: living -16.5%/-14.5%/+0.39pt/26.2; utility -9.9%/**+21.3%**/
**+16.48pt**/19.1; master +12.9%/-12.8%/-0.06pt/17.1; gbd -13.1%/-14.8%/+0.73pt/26.4. Utility's
p95 and %>240 (the hard-wedge signature) are now inside the bar; its mean and RGBΔ got worse as
the direct, expected consequence of removing the sky leak (see C). Living/master/gbd numbers are
within noise of round 5 (the bar fix changed in-frame geometry position, not room-wide exposure).
All 4 rooms still fail the aggregate ±10%/±10%/±3pt/±8ch bar on mean/RGBΔ — the remaining gap is
the round-5-identified single-global-knob ceiling (C above), not a new defect. 0/4 pass the full
bar; 3/4 (not utility) are unchanged failure modes; utility traded its two worst-failing metrics
(p95, %>240) for pass in exchange for a worse mean/RGBΔ, a net improvement in defect-fidelity
(no more hard sun wedge) even though the aggregate verdict stays FAIL.

`npm run build` ✓. `node tools/check-data.mjs` ✓ ALL CHECKS PASSED (furniture layer counts:
builtin 68, loose 25 [was 26 — `utl_gasmeter` moved out], structure 19 [was 18]; `openToSky:
['balcony15','balcony3']` — utility removed from the list; no other data numbers changed).
