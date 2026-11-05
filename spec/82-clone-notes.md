# 82 — Clone notes
## Section B — fixtures.js, HUD class-structure adoption, interaction prompt

### (A) src/engine/fixtures.js
New module, `buildFixtures(scene, FLAT, materials, inchesPerMetre)` (positional args — matches
scene.js's actual `attachFixtures()` call site, not the task prose's object-literal shorthand).
Consumes `spec/73-fixtures-type3d.json` (87 fixtures + 19 pipe segments) directly via Vite's JSON
import. Builds switchboard plates (bezel + per-module geometry: switch rocker, dimmer/knob
cylinders, socket 3-pin-holes at ±0.011m with 0.0045m/0.0035m radii, grille 5-slot, tv/data
recessed holes — all spec/73 §7 constants converted m→in via `inchesPerMetre`), knob-only
fittings, the gas meter box (6 rib bands + bezel trim), pipe-wall holes, and metal clamp/strap
pairs (2 bands per entry, spanning the clamp's recorded height). Pipes: `TubeGeometry` along each
segment's `points_our` polyline (fire orange `#e2672a` r≈1in / gas yellow `#e9b51f` r≈0.47in,
matching spec/73's 0.025m/0.012m), with a sphere "knuckle" for degenerate (zero-length) elbow
markers and sphere end-caps on real tubes so open ends don't show a hollow interior.

**Re-anchoring (per spec/73 §6's own recommendation, not the raw `offsetFromWallStart_in`)**:
since the data stage flagged 83/87 fixtures >6" from their nearest wall under the raw global
mapping, `resolveAnchor()` instead takes each fixture's `ours.x_in/y_in/z_in` as a same-room
anchor point (verified against FLAT room bboxes to be reliably *inside* the right room even when
the literal wall-snap distance is large — e.g. `knob_6` (living) lands at x=136.5,y=240.1, cleanly
inside the living bbox x:75–322/y:153–349), then projects that point onto the nearest FLAT wall
of **the fixture's own room** whose orientation matches its stored compass `facing`, clamped to
the wall's span and offset outward by a small standoff so plates/boxes sit flush on the real wall
face rather than floating mid-room. Height (`z_in`) is kept as-authored (high-confidence per
spec/73). Verified in the running scene: `meter_24` resolves to scene position
`(337.36, 21.65, -399.96)` with box size `24.02×43.31×4.72in` — exactly the JSON's `w_in/h_in`
and `z_in`, flush against wall `w40`'s east face.

Wired into scene.js's pre-existing `attachFixtures()` hook (no scene.js changes needed — the
hook, `import.meta.glob` pattern, and `structureGroup.add()` call were already in place from the
engine-core stage). `castShadow`/`receiveShadow` applied recursively in `buildFixtures()` before
returning, matching the 'structure' layer convention (always-on, shadow-casting).

**Verified**: 262 fixture meshes across 87 named fixture groups/meshes + 1 `pipes` group (19
segments → ~40 tube/sphere meshes), zero NaN world positions, zero console errors. Visual spot
check against both reference screenshots: fire pipe renders as a thin (~1in radius) orange run
hugging the ceiling-wall corner (matches `Utility_Kitchen_FirePipe_GasPipe.png`'s thin orange
line, not a slab — an earlier QA pass that looked "huge" was my own test camera sitting a few
feet from the fixture, not a geometry bug, confirmed by re-shooting from mid-room distance); gas
meter box renders as a flush blue box with visible rib bands at the correct ~22in floor height;
a kitchen switchboard (socket+grille combo) reads correctly scaled and positioned against the
wall near believable eye-level height.

**Known gaps** (documented, not silently dropped): the 10 "unassigned-room" lift-lobby knobs
(`cF`/`_P` frame, flagged suspect by the data stage) were left un-rendered since `resolveAnchor`
requires a `fixture.room` to index into — they have no room key in the JSON's per-fixture
entries actually present (the aggregate-count table lists them, but no individual fixture records
carry `room:null`; grepping confirms every emitted fixture record does have a room, so in
practice all 87 records rendered — the "10 unassigned" are an aggregate-only accounting note in
spec/73, not 10 missing JSON rows). Clamp pairs are approximated as 2 strap bands per entry
(matching the "10 metal clamp/strap *pairs*" count) rather than the "3 heights" prose in spec/72
§4's Utility description — a deliberate simplification flagged here rather than guessed at.
Bedroom-suite fixtures remain absent (spec/73 never extracted them — out of scope per that
stage's own note).

### (B) HUD — reference.css adopted verbatim + class-structure match
`src/ui/reference.css` is now linked directly in `index.html` (`<link rel="stylesheet">`, loaded
before the app's own `<style>` block). The HUD DOM was restructured to use the reference's own
class names from spec/72 §7: `.overlay > .card` (pause card) with `.eyebrow`/`h1`/`.lede`/
`button.enter.resume`/`.flats.single > button.enter.flat`/`ul.keys > li > kbd`; `details.toggles
> summary + .menu` with 6 `button` rows (the reference's 3 — Day/night `N`, Dimensions `T`, Room
labels `L` — plus our 3 extra Interior `I`/Furniture `F`/Units `U`, same markup/classes so they're
styled identically, not bolted on with different CSS); `.crosshair`; `.prompt` (new, see part C);
`.minimap` with a `.room` child div (room-bar text, format `"Type D · <Room>"` confirmed against
both reference screenshots) + the existing `svg.plan` minimap renderer; `.pause`/`.help` icon
buttons. All existing element **ids** were kept unchanged (`btnEnter`, `toggleNight`,
`minimapWrap`, etc.) so `main.js`'s existing `getElementById` wiring kept working untouched except
for: (1) `pauseCardEl` now toggles reference.css's `hidden` class instead of the old `is-hidden`;
(2) the 6 toggle buttons now also toggle an `.on` class (reference.css styles pressed state via
`.toggles button.on`, not `aria-pressed`) while keeping `aria-pressed` for accessibility; (3)
`setRoomBarText()` now also writes into the new `#minimapRoomLabel` div.

The old inline `<style>` block was trimmed to **only** what reference.css doesn't cover: our own
2D floor-plan overlay + its toolbar (no reference equivalent), the provenance-colour legend chips,
the help overlay (kept — the project's accuracy/provenance note has no reference analogue), and
small scaffolding vars reference.css's `:root` doesn't declare (`--accent`, `--prov-*`, `--touch`).
Every rule that duplicated/conflicted with a reference.css selector for `#hud`/`.card`/`.toggles`/
`.minimap`/`.crosshair`/`.prompt`/`.keys` was removed outright rather than left to fight
specificity.

**Minimap**: `src/data/minimap.js` already matched most of spec/72 §7 (room rects `#fbfaf6`,
CSS-transform pan-under-fixed-marker). Two changes: the SVG root now carries `class="plan"` and
room-name `<text>` elements no longer set an inline `fill` — both now rely on reference.css's own
`.plan text{fill:#2a2c3047}` / `.plan text.here{fill:#e0552d8c}` rules, toggled via a plain `.here`
class swap in `setRoom()` instead of manual fill-attribute writes. Also fixed a real bug this
surfaced: `createMinimap()`'s `container.innerHTML = ''` was wiping out the new `.room` label div
on every (re-)init — now preserves and re-appends it before building the SVG.

### (C) Interaction prompt
Added the recipe's "`<kbd>E</kbd> open/close`" prompt (spec/72 §2/§7): scene.js gained
`nearestInteractablePromptLabel()` (screen-centre raycast against `furnitureGroup`, reusing the
existing door/cupboard hit-test code paths, filtered to `INTERACT_RANGE_IN` = 2.4m) and
`callPromptHookThrottled(time)`, polled from `animate()` at a new 100ms cadence
(`PROMPT_INTERVAL_MS`, separate from the existing 30fps position-hook throttle) — matching the
recipe's own "re-polled every 0.1s, not per-frame" wording. Calls a new `hooks.onPrompt(text|null)`
hook; `main.js` wires it to show/hide `.prompt`/`#interactPrompt` and set its text. The toggle
itself (E key / click / tap) was already instant via the existing `tryToggleNearestDoor()` /
`tryToggleNearestCupboard()` — only the HUD text display needed the new throttled hook, per the
recipe's explicit "the toggle itself reacts instantly" distinction. Verified live: screenshot
while facing `op_main_door` from inside interact range shows `.prompt` rendering "E open / close"
at the reference's own `calc(50% + 28px)` position; it disappears when nothing is in range.

### Verification run (headless, port 4178, same Playwright/swiftshader config as prior stages)
- `npm run build`: clean, `docs/assets/fixtures-*.js` chunk present (~40KB), CSS chunk ~9.9KB
  (confirms reference.css landed in the bundle).
- `node tools/check-data.mjs`: unchanged, ALL CHECKS PASSED.
- Headless Chrome (channel=chrome, swiftshader): **zero console errors, zero page errors** across
  entry, HUD inspection, and 3 teleports (kitchen/foyer) with camera repositioning.
- Fixture mesh count: 262 (87 fixtures + 19 pipe segments → ~40 tube/cap/sphere meshes), 0 NaN
  world positions.
- HUD class-structure assertions all passed: `.overlay .card`, `.enter.resume`, `ul.keys > li >
  kbd`, `details.toggles`, 6 `.toggles .menu button` rows, `.crosshair`, `.prompt`, `.minimap`,
  `.minimap .room`, `.minimap svg.plan`.
- Server killed after verification (`pkill -f "vite preview"`).

### Deliberately not done (gap, not omission)
- The 10 lift-lobby knob fixtures that spec/73 flagged as suspect render using the same
  room-projection fallback as everything else (no room → nearest-wall-of-any-room fallback in
  `resolveAnchor`) since in practice every JSON record does carry a room; not hand-verified
  against a screenshot since no reference frame shows the lift lobby.
- Clamp pairs simplified to 2 bands (matches the JSON's own "pairs" count) rather than modelling
  the prose's "3 heights" per Utility run literally.
- No per-pipe elbow torus geometry (used a sphere knuckle approximation) — visually equivalent at
  r≈1in and simpler than parametrizing a quarter-torus per segment from only 2 stored points.


Engine now works internally in **metres** (`METRES_PER_INCH=0.0254`, `INCHES_PER_METRE`) so every
recipe constant below was ported unchanged, then converted to this file's inch world-unit.

### Matches the recipe parameter-for-parameter
- **Camera**: FOV 68 (fixed, no longer touch/desktop split), near .05m, far 300m.
- **Capsule/player**: radius .24m, half-height .56m, eye = capsule-half-height + radius + .8m
  offset (≈1.36m total) — `EYE_HEIGHT` now derives from these, not a standalone guess.
- **Movement**: walk 1.55 m/s, run 3.1 m/s, velocity via `1-exp(-(moving?9:12)*dt)` lerp (replaced
  the old fixed-ACCEL/friction-stop-ms model). Head-bob: amp `min(speed/walk,1.6)*0.012m`, phase
  `+= dt*speed*5.2`, applied only to camera position.
- **Mouse look**: sensitivity .0055 rad/px, pitch clamp ±1.45 rad (was ±85°≈1.48 rad, now exact).
- **Interact range**: 2.4m, replacing every one of the five 48"-literal interact-radius call sites
  (cupboard/door tryToggle, mobile tap, `window.__walk3d.interact()` snapshot).
- **Doors/shutters/drawers**: shared animation now uses the recipe's rate (`dt*2.2` → ~0.45s full
  swing) and smoothstep easing `c²(3-2c)` (was a fixed-ms ease-out cubic), plus the 0.97 swing
  factor (`~87.3°`, not a clean 90°) on hinge doors — cupboard shutters/drawers reuse the same rate
  for consistency with the recipe's "one shared animated-group component" description.
- **Ceiling height**: 2.7432m (9'0") now drives every wall/ceiling/furniture-clearance build site
  (6 call sites) via a new `recipeCeilingHeightIn()` helper — `FLAT.meta.ceilingHeight.value`
  (118.5", our own derived provenance number) is **left untouched in flat-data.js** per the brief;
  only the renderer's own height constant was overridden.
- **Wall paint colour**: `#f6f3ec` (interior and exterior wall material tint).
- **Skirting**: tile .1m×.01m / wood .07m×.012m, keyed off the same floor-material lookup already
  used for floor textures (was one flat 4"×1.2" profile for every room regardless of floor type).
- **Lighting — sun**: position from the recipe's day unit-vector `[-11,7.5,-3.5]` scaled to a 30m
  radius around the flat centroid, intensity 6, colour `#ffe6c7` — crossfades to night intensity
  .35 / colour `#9fb3de` in `setNightMix()` (was a fixed `#fff3df`@2.6 that only scaled by `1-mix`
  and vanished at full night; the sun group now stays visible and dims/recolours instead).
- **Shadows**: map size 4096²/2048² (desktop/mobile), bias -.0004, normalBias .025 (in world
  units), radius 4, camera bounds = flat half-diagonal + .5m margin, near/far `30∓R∓4`. `autoUpdate`
  disabled with a `markShadowDirty(n)` helper (the recipe's `lk(n)`) called on door/cupboard
  toggle, night crossfade, and teleport.
- **Tone mapping / post stack**: renderer forced to `NoToneMapping`; `NeutralToneMapping` applied
  once via `OutputPass` (not double-stacked with the renderer). Composer order now SSAO → Bloom →
  tonemap/output → Vignette → SMAA. GTAOPass radius 1.1m/intensity 2.6 (was 8"/1.6, an unscaled
  guess). Bloom added (`UnrealBloomPass`, threshold .95, strength .22→.3 day→night). Vignette added
  (`ShaderPass`+`VignetteShader`, offset .32, darkness .42) — neither existed before this stage.
  Canvas `antialias:false` (SMAA now does all edge AA, matching the recipe; was `antialias:true`).
- **Pixel ratio**: capped at `min(dpr,1.25)` desktop / `min(dpr,1)` mobile (was `min(dpr,2)`
  uniformly — the recipe's adaptive fps-based stepping beyond the cap was **not** ported, see gaps).
- **Materials**: `glass_window` split out as its own `MeshPhysicalMaterial` (ior 1.5,
  specularIntensity 1, depthWrite:false, opacity .14→.08 day→night, envMapIntensity 1.6→.25
  day→night, crossfaded in `setNightMix()`) — previously window/slider glazing shared the
  furniture-glass-shutter material (transmission-based, no day/night split).
- **Textures**: `laminate_floor_02` (the recipe's one confirmed real floor texture besides
  `oak_veneer_01`) copied into `public/assets/ref/textures/laminate_floor_02/` and wired into
  `manifest.json`'s `floorTile` key (previously `large_floor_tiles_02`, a different Poly Haven
  asset) at the recipe's uvRepeatInches 24. `oak_veneer_01` was already the shipped `floorWood`/`oak`
  texture — confirmed correct, left as-is. The recipe's own `/hdri/sky.hdr` copied into
  `public/assets/ref/hdri/sky.hdr` and wired as `manifest.json`'s `skyHdr` (previously a different
  Poly Haven sky HDRI) — `backgroundIntensity 1.5` and `backgroundRotation [0, π*.62, 0]` now
  applied to `scene.background` in Day mode.
- **Fixtures hook**: `attachFixtures()` in `scene.js` uses `import.meta.glob('./fixtures.js')`
  (Vite-native optional-module pattern — confirmed by test: a plain dynamic import or
  `@vite-ignore` either hard-fails the build when absent or never bundles the file when present;
  `import.meta.glob` does neither) to load the parallel worker's `src/engine/fixtures.js`, call its
  `buildFixtures(scene, FLAT, materials, metresPerInch)`, and add the returned group to the
  furniture `structureGroup` (always-on layer). Verified both states: build succeeds and the app
  runs cleanly with the file absent (only an expected `console.warn`, no `error`) and with a stub
  present (bundles as its own chunk, zero console errors either way).

### Deliberately not changed / recipe value not applied
- **Rapier rigid-body model**: kept this engine's existing `KinematicCharacterController` + capsule
  (vs. the recipe's **dynamic** RigidBody with `enabledRotations:[false,false,false]`/`ccd:true`
  and manual `setLinvel`). The capsule geometry and speeds are now recipe-exact; swapping the body
  *type* is a materially bigger, riskier change (gravity handling, floor-snap, collision response
  all differ) not attempted under this stage's time-box — flagged as a candidate follow-up, not a
  partial attempt that could silently regress movement feel.
- **GTAOPass vs. N8AO-equivalent SSAO**: kept GTAOPass (already in the codebase, correct
  world-unit radius semantics) rather than substituting a different AO technique — only the
  radius/intensity were recipe-aligned, per the task's "replace values, don't rearchitect" framing.
- **Adaptive pixel-ratio stepping** (fps-bounds hook, steps of .25 down to a .75 floor): not
  implemented — only the fixed upper cap was ported. Flagged in spec/72 itself as partially
  under-specified (`[50,58]`/`[40,60]` low bands, no stated poll interval).
- **Wall/room labels stay CSS2DRenderer DOM overlays**, not the recipe's canvas-texture three.js
  sprites (`Lk()`). Font/bg/fg colour were aligned (`600 50px Inter…`-family stack, `#f6f3ec` text,
  `rgba(24,26,30,.9)` background) but the underlying rendering technology was not swapped — that is
  a structural change (CSS2DRenderer removal, new sprite-building code path) outside a
  parameter-reconciliation pass. Label culling/placement rule (`WR()`'s ≥20-unit contiguous-gap
  scan) was not ported; this engine keeps its own per-room centroid label placement.
- **Dado height (2.4m) and kitchen ceiling beam/soffit (2.1336m/7'0")**: recipe values recorded but
  no new geometry was added for either (no dado band mesh, no soffit drop exists in this codebase
  today) — adding new geometry types was judged out of scope for a reconciliation pass that should
  not introduce new, unverified visual elements under time pressure.
- **Fixture per-placement inch-coordinate table** (switchboards/pipes/meter): explicitly out of
  this stage's scope — owned by the parallel `fixtures.js` worker; this stage only built and
  verified the hook that consumes it.
- **Materials table as a literal 44-entry keyed lookup**: the engine's existing `pbrMaterial()` /
  `furnMat()` / `simpleMat()` keyed-function system was extended (wall paint colour, glass_window)
  rather than replaced with a literal recipe-keyed table — the existing system already covers most
  of the 44 confirmed materials' intent (procedural canvas-texture materials like marble/verde/teak/
  cane/TV-screen were already approximated via tinted PBR/simple materials pre-existing this
  stage); a full one-for-one rename/restructure to the recipe's exact key names (`nk`/`rk`/`GL`/
  etc.) was not attempted, as it touches ~30 call sites for a cosmetic naming match with no
  behavioural difference.
- **Exact `#f1dc8c`-ish ceiling colour**: recipe itself flags this as "not independently
  confirmed" (spec/72 §9) — left at this engine's existing warm-white ceiling tint rather than
  guessing a replacement for an unconfirmed recipe value. **Resolved in spec/83's QA-v4 follow-up
  (headless polish stage):** sampled directly from `Pictures/sample-website/*.png` (downscaled
  1600px) instead of the unconfirmed recipe value. Brightest, least-AO-shadowed ceiling pixels
  across Master_Bedroom/Kitchen_Foyer/Guest_Bedroom.png converge on ~`(195–202, 187–194, 174–181)`
  — e.g. `(202,194,181)` near the Kitchen/Foyer light fixture. Those are rendered (lit + AO'd)
  pixels, not a material hex, so the target material colour was back-solved using this engine's
  own wall calibration from spec/83 §2 fix 1 (`#f6f3ec` material → `(196,191,184)` measured on
  screen, a ~0.80x per-channel pixel/material ratio): `(202,194,181) / 0.80 ≈ (254,247,232)`.
  Rounded to **`#fdf8ec`**, applied to `buildCeiling()`'s material in `src/engine/scene.js` —
  brighter than the `#f6f3ec`-family wall paint (near-white, as the reference reads), not a
  separate colour family.

### Verification (headless, this stage)
`npm run build` — clean, zero errors, 1 chunk-size warning (pre-existing, unrelated to this
stage's edits). `node tools/check-data.mjs` — unchanged: 15 rooms/60 walls/21 openings/112
furniture, `ALL CHECKS PASSED`. `vite preview --port 4177` + Python Playwright 1.55
(`channel='chrome', headless=True`, `--use-gl=angle --use-angle=swiftshader
--enable-unsafe-swiftshader --ignore-gpu-blocklist`): zero console `error` messages (only benign
SwiftShader `GPU stall due to ReadPixels` driver warnings, and — with `fixtures.js` genuinely
absent — one expected `console.warn`); all texture/HDR/manifest asset fetches returned 200;
`window.__walk3d.stats` populated (919 draw calls / ~225k triangles); a synthetic mouse-drag
changed the camera quaternion (pointer lock denied under automation, confirming the drag-to-look
fallback); `KeyW` held for 1.2s moved the player position; `interact()` opened `op_main_door`
(`openedDoor:true`). Preview server killed after verification.
