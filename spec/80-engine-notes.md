# 80 — Engine notes: architecture, controls, known issues (Vite rebuild)

Companion to `spec/70-reference-analysis.md` (reference techniques) and `spec/50-data-model-notes.md`
(data schema). Describes this stage's work: porting the previous no-build `walk3d.js` into a Vite
project and adding Rapier physics, openable cupboards, the three display layers, and a drag-to-look
mouse fallback.

## 1. Project layout

```
index.html              Vite entry (was root index.html; script tag now points at /src/main.js)
vite.config.js           base:'./' , build.outDir:'docs', assetsInclude ['**/*.hdr']
src/
  main.js                 top-level controller (was app.js): state, localStorage, UI wiring
  engine/scene.js          the 3D engine (was walk3d.js; ~3300 lines — see §2)
  data/
    flat-data.js           canonical model (unchanged numerically this stage)
    flat-furniture.js      furniture authoring (unchanged numerically this stage)
    units.js, plan2d.js, minimap.js   reused, plan2d.js patched for layer filtering (§5)
public/assets/             shipped PBR textures + HDRI (copied from assets/, minus assets/ref/)
assets/                     source/reference copy, NOT shipped (manifest.json, LICENSES.md, assets/ref/)
docs/                       build output (committed directly; GitHub Pages can serve main:/docs
                            with zero Actions runs — .github/workflows/pages.yml is the CI-rebuild
                            alternative, not a requirement)
tools/check-data.mjs        data integrity check (import path updated to ../src/data/flat-data.js)
```

`flat-data.js`/`flat-furniture.js` numeric values were not touched — `node tools/check-data.mjs`
still reports the same totals as before this stage (15 rooms, 60 walls, 21 openings, 112 furniture).

## 2. `engine/scene.js` architecture (kept as one module; see §7 for why)

Salvaged wholesale from the previous no-build `walk3d.js` (furniture builders, wall/floor/ceiling
generation, PBR material loading, day/night lighting, CSS2DRenderer labels, mobile joystick) and
extended in place with:

- **Rapier physics** (`initPhysics()`): a single static floor cuboid (added this stage — see §6 for
  why it was missing and what broke), one static cuboid per solid wall run (`wallSolidRunsWorld()`,
  mirrors the wall-opening-cut logic `buildWallsAndExterior()` already used for geometry so
  colliders always match what's rendered), one static cuboid per blocking furniture item
  (elevation<60", h>=6", excludes door leaves), and one kinematic cuboid per opening with a real
  door leaf (hinged or sliding), enabled/disabled each frame by `updateDoorPhysics()` on the same
  `animT>0.15` threshold the animation uses. The player is a `KinematicCharacterController` over a
  capsule (r=10", half-height derived from the 63" eye height), `maxSlopeClimbAngle=0`, autostep 2",
  snap-to-ground 2". `moveCharacter()` drives it with `computeColliderMovement()` each frame; gravity
  is left to Rapier's own step (constant −386.2 in/s², i.e. 9.81 m/s² in inches) for the vertical axis
  while X/Z come from the existing exponential-smoothed WASD velocity.
- **Spawn/teleport free-cell search is a separate, simpler AABB check** (`positionIsFree()`), NOT
  routed through Rapier — see §6.3 for why.
- **Openable cupboards** (`attachOpenableCupboard()`): every furniture item with
  `openable.kind==='hinged'|'drawer'` gets an animated front panel (hinge pivot or drawer slide,
  same 0..1 `animT` easing as doors) plus a static "carcass interior" box built from
  `interiorDims[]` when present. The interior group's `.visible` and cupboard-interior dimension
  labels are gated on `anyOpen` across all of that item's parts.
- **Sliding balcony/utility doors** (`buildSlidingDoors()`): the 3 `leaf.type:'sliding2'` openings
  have no matching furniture item (per spec/50 §8, only the 8 hinged doors got authored leaves), so
  these are built directly from `FLAT.openings` — 2 glass panels in an aluminium-look frame, one
  fixed, one sliding on open.
- **Three display layers**: `buildFurniture()` now returns one group with three named children
  (`structureGroup`, `interiorGroup`, `looseGroup`) instead of one flat group; `applyLayerVisibility()`
  flips `interiorGroup.visible`/`looseGroup.visible` from `state.interior`/`state.furniture`.
  `structureGroup` has no toggle. The false-ceiling cove (brief: "+false-ceiling cove" under
  Interior) is built as its own geometry in `interiorGroup`, scanning every room whose
  `ceilingFinish` mentions "cove" — previously it only existed as a night-only emissive overlay with
  no physical body.
- **Mouse look**: `PointerLockControls` removed; `setupDesktopControls()` requests pointer lock
  directly on `canvas.requestPointerLock()` from a click, listens to `pointerlockchange`/
  `pointerlockerror` to track lock state, and ALSO implements a `mousedown`+`mousemove`+`mouseup`
  drag-to-look path active whenever the pointer isn't locked — both paths feed the same
  `yaw`/`pitch` floats and `applyYawPitchToCamera()`.
- **Camera orientation via quaternions, not Euler chaining** — see §6.2.
- **Startup verification**: `verifyDoorHingesOnWalls()` (new) checks every real door/sliding
  opening's centreline sits within 1" of a generated wall run's own midline; `verifyTeleportTargetsFree()`
  (existing) logs any room with no collision-free teleport target.

## 3. Controls

Desktop: click canvas → pointer lock (falls back to click-drag look if denied); WASD/arrows move,
Shift run, E or click toggles the nearest door/cupboard within 48", Esc pauses. Mobile: left
joystick moves, drag anywhere looks, tap toggles doors/cupboards. `M` opens the floor plan, `N`
day/night, `T` dimensions, `L` room labels, `I` interior layer, `F` furniture layer, `U` cycles units.

## 4. Verification performed

`npm run build` succeeds; `vite preview --port 4173` + Python Playwright 1.55 (`channel='chrome'`,
`headless=False`, a real display was available) drove: pointer-lock-denied drag-to-look (yaw
changed), `interact()` opening the main door (animT→1) and the player then walking through it,
layer-mesh counts per group (`structure:70 interior:649 loose:110`) and toggling `I`/`F` flipping
group visibility, dimensions-mode label count flipping 63→64→63 across a cupboard open/close cycle,
and a `physics()` snapshot (158 colliders/bodies, 11 door colliders). Full console-message capture
across repeated runs: **zero `error`/`warning` messages** in every run that didn't synthesize an
extra mid-session `canvas.click()` (see §6.4). 16 screenshots across spawn/living/kitchen/master/
gbd/balcony in day+night were visually reviewed; day lighting, PBR textures and shadows read well,
night lighting was re-tuned after the first pass looked near-black (§6.5), and three real bugs were
found and fixed this way (§6.1–6.4) that no automated check alone would have caught.

## 5. plan2d.js change

`renderFurniture()` now filters by `item.layer` against `currentState.interior`/`currentState.furniture`
(structure always renders) instead of toggling the whole furniture `<g>`'s `display`; `update()`
re-renders on either toggle changing. Three stale `currentState?.furniture` tooltip gates were
removed (now redundant/wrong post-split — an item simply isn't in the DOM if its layer is off).

## 6. Bugs found during this stage's own screenshot QA (not hypothetical — each had a visible symptom)

1. **No floor collider anywhere.** The Rapier world only had wall/furniture/door colliders; gravity
   had nothing to land the player capsule on in open floor area (it only "caught" near a wall's own
   side). Symptom: every balcony teleport (and intermittently others) showed `pos.z` deeply negative
   and the camera stuck looking at a wall from underground. Fixed by adding one large static floor
   cuboid spanning the envelope.
2. **Camera pitch-flipped to looking straight down at exactly ±180° yaw.** `applyYawPitchToCamera()`
   built orientation via `camera.rotation.set(0,0,0); rotateY(yaw); rotateX(pitch)`. At yaw exactly
   π (picked whenever "face south" is a teleport's answer — a real, frequent case, not an edge
   case), three.js's Euler-XYZ decomposition of the resulting quaternion is genuinely ambiguous and
   read back as `rotation.x≈-π, rotation.z≈-π` instead of the equivalent `rotation.y≈π` — pointing
   the camera at the floor. Symptom: a "Living/Dining" teleport screenshot showed uniform sky filling
   the whole frame (looked like a hole in the world; was actually the camera looking straight down
   through the floor at the exterior-shell underside, past it, to background). Fixed by building the
   camera's orientation from quaternions directly (yaw about world Y composed with pitch about local
   X), never reading back through `camera.rotation`.
3. **`Rapier.World.intersectionsWithShape()` reported zero hits even inside a wall collider.**
   Used for the teleport/spawn free-cell search (`positionIsFree()`). Manual probing (`debugClearance()`)
   showed every compass direction "free" at every distance from a point 16" from a real wall. Given
   the time cost of root-causing a WASM-boundary query API (vs. a proven-correct alternative already
   in the codebase), `positionIsFree()` was reverted to a plain circle-vs-AABB test built from the
   same wall/furniture/door geometry Rapier's own colliders come from — used ONLY for spawn/teleport
   search, not live per-frame movement (which still goes through Rapier's `KinematicCharacterController`).
4. **A failed/no-op pointer-lock request silently re-paused the game.** `main.js`'s
   `pointerlockchange` listener auto-paused on any event where `document.pointerLockElement` was
   null, including a no-op change dispatched by some browsers/automation contexts on a REJECTED lock
   request (no real locked→unlocked transition occurred). Symptom: clicking the canvas a second time
   (e.g. to refocus) silently landed back on the pause card with no visible error, and WASD then did
   nothing. Fixed by tracking whether the pointer was ever actually locked and only auto-pausing on a
   real transition away from that state.
5. **Night lighting read as near-black.** The per-room `PointLight` used physically-correct
   `decay=2` (inverse-square) at inches scale, which falls off far too fast for a single ceiling
   fixture to light a 100+ inch room without the bounce light a real room gets off its walls/ceiling
   (not modelled here). Re-tuned: `decay=1`, higher intensity floor (1.4 vs 0.5), ambient night light
   0.5→1.3, `scene.environmentIntensity` night floor 0.18→0.32.
6. **Teleport-facing heuristic frequently stared at a close wall/wardrobe.** The old "face the
   room's longer axis" rule ignored furniture layout entirely. Replaced with `clearestFacingYaw()`:
   probes all 8 compass directions from the actual spawn point via `positionIsFree()` at 4" steps up
   to 240", picks whichever has the most clear run (falls back to N if every direction is ≤12" —
   a degenerate tiny room). Confirmed via screenshot re-check: foyer/kitchen/gbd went from
   nose-to-wardrobe to genuine room views; master/utility still sometimes land close to a wall
   (their open runs are genuinely short in the facing direction picked) — a real but minor remaining
   rough edge, not a correctness bug.
7. **Balcony teleport faced dead-level over the 42"-high railing into pure sky**, with the parapet/
   rail entirely out of frame (correct physics, poor framing — a 63" eye height looking level has
   nothing at eye-height on a railed, ceiling-less balcony a few feet across). Added a -30° pitch
   tilt for balcony teleports only, bringing the parapet/rail into the lower part of frame.

## 7. Known issues / deliberate non-fixes

- **One console-message flake in automated testing only**: a specific sequence of synthetic
  Playwright mouse events (drag-to-look test immediately followed by an `evaluate()` call) can
  trigger a benign Chrome `pointerlockchange`-adjacent console message
  ("The root document of this element is not valid for pointer lock.") that does not reproduce from
  any real-user-shaped interaction sequence tested (Enter-click-only, Enter+WASD, Enter+second
  click+WASD all ran clean across repeated trials). Treated as an automation artifact, not an app
  defect, after isolating it did not survive removing the synthetic mouse-drag block.
- **`engine/scene.js` stayed one ~3300-line module** rather than being split into
  `scene/materials/walls/furniture/doors/controls/physics/labels.js` as the scaffold instructions
  suggested. Given the volume of required new behaviour (Rapier, cupboards, layers, drag-to-look)
  layered onto an already-large, working, heavily-commented file under real time pressure, splitting
  it was judged higher-risk (import-cycle/shared-mutable-state churn across ~15 interdependent
  closures: `doorStates`, `cupboardOpenStates`, `pos`/`yaw`/`pitch`, the Rapier world) than valuable
  right now. It is a reasonable follow-up, not a defect — every module boundary suggested by the
  scaffold corresponds to a clearly delimited section inside the file (search for the `====` banner
  comments).
- **Layer visibility doesn't disable the underlying physics collider.** Toggling Furniture/Interior
  off hides the mesh but the item still blocks movement if it was ever a collider candidate. This
  was a deliberate call (toggling a display layer isn't "the furniture was removed", so leaving
  collision alone reads as more correct, not less), not an oversight.
- **Chunk-size warning** (`index-*.js` ~5.2 MB, mostly Rapier's inlined WASM + three.js): acceptable
  for a single-page, no-route app; code-splitting was not pursued given the scope of this stage.
