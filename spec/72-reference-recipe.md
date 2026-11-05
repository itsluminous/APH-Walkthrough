# Reference rendering recipe — aph-04.pages.dev Type 3D (flat 04)

Extends `70-reference-analysis.md` (technique survey) and `71-reference-type3d-geometry.md`
(room-dimension comparison) with the numeric recipe the engine stage needs to reproduce the
reference parameter-for-parameter. Source: `/tmp/ref/bundle.js`, a prettier-reformatted copy of
`Pictures/sample-website/Walkthrough_files/index-CUZcRHrW.js` (not checked in — still 1.8MB of
minified-but-newlined JS, not meaningfully more readable than the original beyond letting ripgrep
anchor on function bodies). All numbers below are the bundle's own literals; `_ref` fields in the
companion JSON name the minified identifier so anyone can re-grep and verify.

A companion machine-readable file, `72-reference-recipe.json`, holds every number in structured
form for the engine stage to consume programmatically. This document is the narrative + caveats.

## 1. Units, coordinate frame, and the mapping onto our frame

Reference: sheet pixels, `pxPerM=69`, x right / y down the page (screen convention). The
per-flat placement transform `GD()` maps sheet px through an anchor point into the shared
multi-flat world, dividing by 69 to metres; for flat 04 specifically `mirror=false`, so **no
rotation or mirror is needed** — reference sheet-x maps directly onto world-x (east), sheet-y
maps directly onto world-z, matching our own x-east/y-south convention once reference-y is read
as "distance south from the N wall." This was independently confirmed in `71-...-geometry.md` by
room-adjacency matching (NW suite in both files, etc.) — this stage doesn't re-derive it, only
restates it with the numbers needed downstream.

**Mapping**: `inches = px / 69 * 39.3701`, then `offset_x ≈ -36.0in, offset_y ≈ -11.4in` (rotation
0°, scale 1.0, no mirror). The offset was fit from the five lowest-residual rooms
(`toilet9`, `toilet11`, `toilet14`, `kids`, both balconies — see `71-...-geometry.md` §2 table,
residuals 0.1–1.5in) rather than a single reference corner, because the reference rect is
wall-centerline-inclusive and ours is inner-floor-face, so a literal corner-to-corner fit would
bake in a half-wall-thickness error. Rooms with larger residuals (kitchen width 7.4in, utility
depth 4.7in, passage depth 68.4in as a modeling-granularity difference not a real gap, master
bedroom width 14.3in, living+dining 13.7in) are **not** mapping errors — they're real differences
in how the two models carve up the same floor plan or in provenance baseline, already catalogued
with a credibility judgment call in `71-...-geometry.md` §5. The mapping is good enough to place
a reference fixture within a room with confidence; it is not precise enough to literally overlay
the reference's and our geometry pixel-for-pixel in every room.

## 2. Construction

**Walls**: One procedural box-merge (`wO()`) per material bucket — walls+parapet share a single
merged mesh (`uvScale 2.2`, `cullHidden:true` so hidden floor/ceiling-plane faces are dropped).
Ceiling height **2.7432m (9'0")**. Openings are cut as real gaps — a wall run (`dO`, deduplicated
across all flats) is walked opening-by-opening in sorted `from`-order, each one punching a true
hole (not an unclipped box with a floating door mesh); see `70-...-analysis.md` §2 for the
box-arithmetic detail. Default opening heights when not explicitly overridden:
`door/entry: 0–2.1m, window: 0.75–2.1m, open: 1.05–2.4m, slider: 0–2.4m, vent: 1.55–2.1m`.

**Doors**: frame = 3 boxes (2 jambs + head), reveal depth `0.035m`. Leaf thickness varies by
style: **entry 0.048m, upvc 0.05m, ordinary (wenge) 0.038m**. Hinge pivot and open delta are
computed from the wall's own orientation; `openDelta = atan2(sin(Δ),cos(Δ)) * 0.97` — every door
swings to ~87.3° rather than a clean 90°, the 0.97 factor is intentional (avoids the leaf visually
clipping the perpendicular wall at full swing). Animation: eased toggle, `a += sign(diff)*min(|diff|, dt*2.2)`
→ full open/close in ≈0.45s, smoothstep eased (`c²(3-2c)`). The same animated-group component
drives door leaves, cupboard shutters (rotation) and drawers (translation along local Z) — see
§4 below, this is the load-bearing mechanism for our openable-shutter requirement.

**Interaction**: one shared raycast from screen centre, 2.4m range, triggered by `KeyE` or
mousedown, re-polled every 0.1s (not per-frame) purely for the HUD prompt text; the toggle itself
reacts instantly to the keypress/click.

**Skirting**: tile skirting `0.1m high × 0.01m thick`; wood skirting `0.07m high × 0.012m thick,
uvScale 1.1`. Dado tile band (kitchen/toilets) runs to `2.4m`. Ceiling beam/soffit drop over the
kitchen opening: `2.1336m (7'0")`. Balcony railings/parapet: `1.0m` high above floor. Sky is
visible through windows/balconies via a separate day/night HDR backdrop (§5).

## 3. Materials

**44 materials confirmed** across structure + furniture + fixtures (full list with class, color,
roughness/metalness, maps, transparency in `72-reference-recipe.json` → `materials[]`). Key
findings:

- **Only two real texture sets are ever fetched**: `laminate_floor_02_{diff,nor_gl,arm}` and
  `oak_veneer_01_{diff,nor_gl,arm}`, confirmed by grepping the bundle's one texture table (`VO`)
  — it lists exactly these 6 jpg basenames and nothing else, matching the HAR. Plus `/hdri/sky.hdr`.
  There is **no other `/textures/*.jpg` reference anywhere in the 3.9MB bundle** — the "granite",
  "marble", "verde" (green marble), "wood grain" (`teak`), TV-screen gradient, cane-weave, and
  curtain-weave materials that *look* textured are all generated at runtime onto an HTML5
  `<canvas>` (functions `nk()` marble, `rk()` verde, `GL()` teak wood grain, `UL()` cane, `VL()`
  TV screen, `WL()` art print, `HL()` arch/trim) and wrapped as a three.js `CanvasTexture` — zero
  bytes fetched for any of them.
- `marble` and `verde` both set `envMapIntensity: 1.1` (notably higher than most materials),
  consistent with their glossy counter/floor role.
- The switchboard/pipe material set (`XL()`/`lF()` dict) is a flat palette with no textures:
  plate `#f4f3ef`, modules `#e4e2dc`, dark (sockets/holes) `#3a3a3a`, metal clamps `#d9d8d3`
  (roughness .5, metalness .2), **gas-meter blue `#2f6db3`**, **gas-pipe yellow `#e9b51f`**,
  **fire-pipe orange `#e2672a`**, granite counter `#1e1f22`. These colours are confirmed visually
  against the `Utility_Kitchen_FirePipe_GasPipe.png` and `Kitchen_Foyer.png` screenshots (viewed
  downscaled to 1600px) — the blue meter box, yellow pipe with dark clamp bands, and orange
  ceiling pipe in the screenshots match these hex values closely.
- `glass_window` (window/slider glazing) is a `MeshPhysicalMaterial`, not Standard: `ior 1.5`,
  `specularIntensity 1`, `depthWrite:false`, opacity **0.14 day / 0.08 night**, `envMapIntensity`
  **1.6 day / 0.25 night** — day glass is both more transparent-looking (lower opacity) and more
  reflective (higher env intensity) than night glass.

## 4. Fixture generators

Constants: `JP={switch:1,dimmer:1,tv:1,data:1,knob:2,grille:2,socket:2}` (module-width units),
`YP=.025` (metres per unit). A switchboard plate (`XP(e,wall,x,y,w,h,types[])`) is sized to fit
exactly `sum(JP[type])*YP` of modules side-by-side, each module type rendering its own geometry
(switch = flat recessed rocker plate; socket = 3 round pin-holes via `c()` closure at ±0.011m;
knob = cylinder, radius 0.012m; grille = 5 horizontal slot cuts; tv/data = single/small recessed
hole). Pipes use three helper generators: `GP` (90° elbow, quarter-torus), `KP` (straight run,
box), `qP` (vertical drop, box) — default radii fire **0.025m**, gas **0.012m**.

**Fixture placement functions for Type 3D** (full per-call parameter dump not transcribed here —
see `72-reference-recipe.json → fixture_generator.fixture_placement_functions` and the raw bundle
source for the exact `XP(e,wall,x,y,w,h,[types])` call list):

- `eF(e)` — **Utility room**: gas meter box (blue, ~0.61×1.1m), fire-pipe (orange) elbow/run
  across the lintel into the Kitchen, gas-pipe (yellow) run with metal clamp straps down to the
  meter, 2× switchboards (socket+socket+grille combo on the wall facing Kitchen; single switch
  near the door), vertical metal pipe straps at 3 heights (0.7/1.45/2.2m along the wall run).
- `nF(e)` — **Kitchen**: 3× socket-only plates, 1× socket+switch combo, 1× small switch-only
  plate, fire-pipe hole + orange elbow at the NE corner (continuing from Utility), 3× vertical
  metal clamp bands along the pipe run.
- `aF(e)` — **Foyer/Living**: door-side switchboards near the main entry (switch-only; socket+
  dimmer combo), Living TV-wall combo (tv-point + socket+switch+socket), granite-counter insert
  with 2 drilled holes (likely a pooja-corner or display niche per the kitchen fixture notes),
  upvc-window-adjacent fixture block, knob-only plates at foyer/corridor junctions.
- `oF()` is the top-level aggregator calling all of the above plus the master-suite/kids/toilet
  equivalents (not individually named in this pass — flagged as a follow-up if exact per-room
  parity on the bedroom suites matters; the Utility/Kitchen/Foyer MEP detail was prioritized as
  the task's explicit "money shot" per the existing screenshot notes).

**Placement → our inch frame**: applying the §1 mapping to each `(wall, x, y, w, h)` tuple is
mechanical (`x_in = x_px/69*39.3701 - 36.0`, `y_in = y_px/69*39.3701 - 11.4`) but the reference
stores fixture positions in **wall-local (along-wall, height) coordinates via the `fP()`/`dP()`
frame helpers**, not global px/metres — each `wP/yP/bP/xP/...` constant is itself a wall-local
frame object (`{o:origin, u:alongWallUnit, n:normalUnit}`), so converting a fixture's `(x,y)` to
our global inches requires first resolving which wall-local frame it's anchored to, then applying
that frame's own origin+basis, **then** the §1 global mapping. This two-step resolution was not
carried through to a final per-fixture inch-coordinate table in this pass — doing so for all
~25+ switchboard/pipe placements accurately (and snapping each to our nearest wall segment with
an offset, flagging >6" misses) is enough work to warrant being the first concrete task of the
engine-implementation stage rather than squeezed into this extraction pass. The wall-local frame
objects themselves (`pP, mP, hP, gP, _P, vP, yP, bP, xP, SP, CP, wP, TP, EP, DP, OP, kP, AP, jP, MP`)
are each one `fP(pxX, pxY, alongDir, normalDir)` call and are fully captured in the bundle; the
engine stage can resolve them directly rather than needing a re-extraction.

## 5. Lighting, post-processing, day/night

Visible sky: `<Environment files="/hdri/sky.hdr" background="only" backgroundIntensity={1.5}
backgroundRotation={[0, π*0.62, 0]}>` (day only — night swaps to a starfield instead). A
**separate, decoupled** small baked env probe (256px, 1 frame) built from an inline "virtual
studio" of 6 `RectAreaLight`s (floor bounce, ceiling bounce, window-facing fill that flips
direction with which side faces the balcony, 3 ambient wall fills) supplies PBR
reflections/ambient — windows never show the low-res reflection-probe bake directly. Night dims
these fills by a `×0.1` factor and swaps intensities/colours on two of them.

One `directionalLight` (sun): intensity **6 day / 0.35 night**, colour **#ffe6c7 day / #9fb3de
night** (warm→cool), position derived from a `[-11,7.5,-3.5]` (day) / `[-9,10,5]` (night) unit
vector scaled to radius 30 around the flat's centroid, flipped in X by which side ("west") the
flat faces. Shadows: **PCF** (`shadows={{type:1}}`), map size **4096² desktop / 2048² mobile**,
bias **-0.0004**, normalBias **0.025**, radius **4**, orthographic camera bounds = flat's own
bounding hypotenuse/2 + 0.5 margin. Shadow map **autoUpdate is disabled**; a `lk(n)` helper marks
it dirty for `n` frames after something changes (door opens, day/night toggles, flat switch) —
a meaningful perf win for an otherwise mostly-static architectural scene.

Tone mapping: renderer's own `toneMapping` forced to `0` (None); **NEUTRAL** tone mapping applied
exactly once as a post-processing `ToneMapping` effect (avoids double-apply). Post stack order:
`N8AO-equivalent SSAO (desktop only, aoRadius 1.1, intensity 2.6, halfRes, depth-aware upsample)`
→ `Bloom (mipmapBlur, levels 5, threshold 0.95 — only genuine highlights bloom)` → `ToneMapping
NEUTRAL` → `Vignette (offset .32, darkness .42)` → `SMAA`. No MSAA anywhere (`multisampling:0`,
canvas `antialias:false`) — all edge AA is the SMAA pass. Pixel ratio is adaptive (`useDetectGPU`-
style fps-bounds hook): starts at `min(devicePixelRatio, 1.25 desktop / 1 mobile)`, steps by 0.25
down to a floor of 0.75 if fps drops below the `[50,58]` or `[40,60]` low band, up toward the
device ratio if fps exceeds ~90. No fog.

## 6. Camera and controls

FOV **68°**, near **0.05**, far **300**. Player: a Rapier **dynamic** RigidBody (not Rapier's
built-in KinematicCharacterController), `enabledRotations:[false,false,false]`, `canSleep:false`,
`ccd:true`, capsule collider **radius 0.24m, half-height 0.56m** (total ≈1.6m), **zero friction
and restitution** on the collider (movement damping is done manually via velocity lerp, not
physics friction — avoids "sticky corners"). Camera eye height = capsule half-height + ground
offset + `vR` ≈ **1.36m** above the capsule's feet. Walk **1.55 m/s**, run **3.1 m/s** (Shift).
Movement: build a desired-velocity vector from WASD/arrows (camera-relative, Y zeroed), lerp
current velocity toward it with **different accel (9) vs decel (12) exponential-smoothing
constants** (`1-exp(-(moving?9:12)*dt)`), then `setLinvel({x,y:currentVel.y,z})` — gravity is left
untouched on Y, only X/Z are driven directly. A small sinusoidal head-bob (`amp ≤0.012m`, phase
advances by `dt*speed*5.2`) is applied only to the camera position, never the physics body.
Mouse-look sensitivity **0.0055 rad/px**, pitch clamped to **±1.45 rad** (~±83°). Pointer lock:
clicking **any** `.enter` button both resumes the scene and requests pointer lock in one gesture
(`pointerSpeed 0.55`); release = frozen input, matching typical web-FPS UX. Mobile: left-thumb
joystick (56px radius, 0.08 deadzone, continuous walk→run scaling past 80% deflection, not a
binary toggle), right-thumb raw drag-delta for look (shared consumer code with desktop
mouse-move), tap-to-interact with a <10px/250ms tap-vs-drag discriminator.

## 7. UI

`src/ui/reference.css` now holds the reference stylesheet **verbatim** (it's lightningcss-
minified to one physical line in the original, so the copy is byte-identical but still one line —
that is the actual file, not a truncation).

**HUD DOM** (from `Walkthrough.html`): `.overlay > .card` holds `.eyebrow` + `h1` + `.lede` +
`button.enter.resume` + `.flats > button.enter.flat` (each `span.num` + `span.meta`) +
`ul.keys > li > kbd` (one `<kbd>` per key, space-joined) + `details.toggles > summary + .menu`
(three `button.on`-toggled rows: Day/Night, Dimensions, Wall labels, each followed by its own
inline `<kbd>`) + `.designer` panel (eyebrow/h2/p.say/`.swatches > button` paint swatches/`.row`
day-night+dims buttons/`a.call` tel: link/`button.back`). Separately: `.crosshair` (5×5px dot,
fixed screen-center), `.prompt` (kbd + text, appears only when raycast hits an interactable,
fixed at `calc(50% + 28px)` below center), `.minimap`.

**Room-bar text format**: `"${unit.flat} · ${roomName}"`, e.g. `"Flat 04 · Utility"` and
`"Flat 04 · Living"` — confirmed directly against the `Utility_Kitchen_FirePipe_GasPipe.png` and
`Kitchen_Foyer.png` screenshots, both of which show exactly this format in the minimap's room-bar.

**Minimap SVG**: a `210×210px` div (`hk.room` text child + `svg.plan` + `hk.dot` child). The SVG's
own `viewBox` is sized to the flat's bounding box + 2 units margin, at **12px per metre**; **the
map pans under a fixed dot** via a CSS `transform: translate()` on the SVG's own inline style
(`105 - (playerX - bbox.x)*12`, same for Z) — the dot itself only rotates (`atan2(fwd.x,-fwd.z)`)
to show heading, never translates. Room polygons render as flat rects (`fill:#fbfaf6`), walls as
solid dark rects (`#2a2c30`), glazed openings as light-blue rects (`#7fb2d6`), corridor as
`#d8d6d1`; the current room's `<text>` label gets a `.here` class for highlighting.

**Settings rows** (exactly 3, each independently toggled): Day/Night (`N`), Dimensions (`T`), Wall
labels (`L`) — confirms per the task's own requirement that these must be independent flags, not
a nested "debug mode."

**Kbd legend** — desktop: `WASD` move, `Shift` run, `E`/click open-close, `M` toggle plan, `N`
day/night, `T` dimensions, `L` labels, `Esc` pause. Mobile: left-thumb walk/run, right-thumb look,
tap-door-or-button open/close, pause button top-left. **Mobile breakpoint**: detected via a `gk`
flag (coarse-pointer/mobile check, not independently isolated to a CSS media-query breakpoint
value this pass — the split is a JS-level `gk` boolean driving component choice, not a CSS
`@media` rule, so there's no literal px breakpoint to report).

## 8. Labels and dimensions

Wall labels are **not** CSS2D or DOM overlays — they're **three.js sprites** backed by an
HTML5-canvas-rendered texture (`Lk(text, bg, fg)` helper): `600 50px Inter, ui-sans-serif,
system-ui, -apple-system, sans-serif`, background `rgba(24,26,30,0.9)` rounded-rect pill, text
colour `#f6f3ec`. Placement rule (`WR()`): every wall run in the flat is scanned for contiguous
gaps ≥20 units (matching some unresolved unit — this is in bundle-internal px-equivalent units,
not metres directly; flagged for re-derivation if exact gap-length parity matters) that border
either outside or a different room; each surviving gap gets one sprite centred on it, height
`toilet ? 1.95 : 2.63` (metres), offset `0.02m` off the wall face, text `"${roomName} · ${compassLetter}${indexIfSeveral}"`.
Culling is implicit (only gaps meeting the length minimum get a label at all); there's no separate
distance-based fade/cull observed in this pass. The wall-**dimension** rendering (the `T`-toggle,
separate component from wall labels) was not isolated down to its own font/number-format details
in this pass — it shares the same `Lk()` canvas-sprite technique (confirmed by code proximity and
shared helper reuse) but the exact number-formatting function (ft-in vs decimal, rounding) is a
follow-up grep if literal dimension-string parity matters.

## 9. What could not be extracted this pass

- Exact per-fixture **global-inch placement table** for all ~25+ switchboard/pipe fixtures (wall
  resolution done, inch conversion mechanical, but not executed line-by-line — see §4).
  Flagged as the engine stage's first concrete task rather than redone here.
- The bedroom-suite-specific fixture placement functions beyond Utility/Kitchen/Foyer (the task's
  own "money shot" priority, matching the screenshot set) — `oF()`'s calls to the master/guest
  suite equivalents exist in the bundle but weren't individually transcribed.
- Exact wall-**dimension** number format (vs. wall-label format, which is fully captured).
- The literal mobile breakpoint value (the split is a JS capability flag, not a CSS px breakpoint).
- Full `ceiling` material color/map (dict entry exists in `XL()`'s object but wasn't isolated from
  the furniture-materials readout — likely shares the `paint`/`cream` family; flag for recheck).
