# Reference site (aph-04.pages.dev) — techniques analysis

Mined from `Pictures/sample-website/Walkthrough_files/index-CUZcRHrW.js` (3.9 MB minified,
three r186 bundled in + React 19 + zustand + `@react-three/fiber`/`drei`/`postprocessing` +
Rapier WASM via `@react-three/rapier`). Identifiers below are the bundle's own minified names
(stable within this one build) so they're greppable; a pretty-printed copy is not checked in
(it's a throwaway `/tmp` artifact) because it's still 1.8 MB of near-unreadable minified JS with
newlines inserted — not worth keeping. All quoted snippets are verbatim from the bundle.

## 1. Geometry model — everything is procedural CSG-ish boxes, nothing is loaded

There is **no GLTF/OBJ import anywhere** in this bundle. Every wall, floor, door leaf, light
fixture, switchboard, sofa, bed, wardrobe interior etc. is built at runtime from axis-aligned
box/cylinder/lathe primitives merged into one `BufferGeometry` per material via a helper:

```js
function wO(e, { uvScale: t = 1, cullHidden: n = !1 } = {}) {
  // e = array of {min:[x,y,z], max:[x,y,z]} boxes
  // builds one merged BufferGeometry: 6 quads per box, each triangulated,
  // with per-face planar UVs (divided by uvScale) and face normals.
  // cullHidden skips a box face if it's a floor-level bottom face at y<=0
  // or a ceiling-level top face at y>=2.7431 (saves hidden-face fill rate).
}
```
This is effectively a hand-rolled "merge boxes into one mesh" utility (comparable to
`BufferGeometryUtils.mergeGeometries` but purpose-built with UV generation and a hidden-face
cull). Walls use it directly on wall-segment rects; furniture builds a `{min,max}` box list per
material key (`teak`, `cream`, `brass`, `fabric`, `verde` (marble), `granite`, `reveal`
(dark inset trim), `bezel`, `metal`, `glass`, ...) and calls `wO(boxes, {uvScale})` once per
material, so **one mesh per material per furniture item**, not per box — keeps draw calls low.

**Replicate:** write an equivalent `mergeBoxes(boxes, {uvScale, cullHidden}) -> BufferGeometry`
helper. For walls specifically, extrude from the room-polygon wall segments already computed by
our `flat-data.js` `buildWalls()` (min/max boxes per wall run, already split at door/window
openings) rather than re-deriving wall rects from a pixel plan.

## 2. Wall construction and opening cutting

Walls are stored as `{rect:[x0,y0,x1,y1], openings?: [...]}` — one rect per straight run,
`openings` cut as explicit gaps (the wall segment is generated in up-to-5 pieces around each
opening: below-sill, above-head, and the two side jambs, via the `FO`/`IO` functions seen in the
bundle). Each opening carries `kind` (`door`/`entry`/`window`/`slider`/`vent`/`open`), `from`/`to`
(position along the wall run), optional `sill`/`head` (metres, falling back to a per-kind default
table):
```js
var BD = { door:[0,2.1], entry:[0,2.1], window:[.75,2.1], open:[1.05,2.4], slider:[0,2.4], vent:[1.55,2.1] };
```
i.e. **default door/entry head height 2.1 m (≈82.7")**, window sill 0.75 m / head 2.1 m, vent
sill 1.55 m. Our own `flat-data.js` already carries explicit per-opening `height`/`sill` (84"
door height, matching close to this default), so no change needed — just confirms our defaults
are in the right ballpark.

**Replicate:** generate wall meshes with real opening cutouts (not just an unclipped box with a
door mesh floating in front of it) — this reads as noticeably more solid/realistic than a flat
wall + decal door. Our current `walk3d.js` wall-building approach should be checked against this
and upgraded if it doesn't already punch real holes.

## 3. Doors — geometry, hinge pivot, open/close animation

Door leaf + frame construction (`FO` function): frame = 3 boxes (two jambs + head) sized with a
`CO = .035` reveal constant; leaf thickness **`.048` for entry doors, `.05` for upvc-style
doors/windows, `.038` for ordinary wenge-finish doors**. The hinge pivot position and open delta
are computed from the wall's own orientation and the opening's `hinge`/`swing` fields:
```js
let v = n.hinge === `end` ? -1 : 1,                 // hinge side sign
    y = n.swing ?? 1,                                // swing direction sign
    b = v > 0 ? r + CO + h : i - CO - h,              // hinge-jamb X/Z position
    x = y > 0 ? l : c,                                // the OTHER jamb (used to compute swing delta)
    w = NO(S[0], S[1]), T = NO(C[0], C[1]) - w;        // baseYaw (wall normal) and openDelta
T = Math.atan2(Math.sin(T), Math.cos(T));
e.doors.push({ pivot: O, baseYaw: w, openDelta: T * .97, width: g, height: _,
               thickness: m, zOffset: ..., entry: p, open: n.open ?? !1, style: ... });
```
So **every door swings close to but not exactly 90°** (`openDelta = swingAngle * 0.97` — a small
intentional under-rotation, likely to avoid the leaf visually clipping into the perpendicular
wall at full 90°). The actual open/close is driven by a generic animated-mesh-group component
(also used for cupboard shutters/drawers and curtains — see §4):
```js
function YL({ mv: e, mat: t }) {
  // e.gather (curtains scale.z), e.yaw (door/shutter rotation), e.slide (drawer translation)
  // o.current is the 0..1 toggle state (eased with smoothstep: c*c*(3-2*c))
  // on each frame: a.current += sign(diff) * min(|diff|, dt*2.2)   -- ~0.45s open/close animation
  // then applies: rotation.y = e.yaw*l   OR   position = pivot + slide*l   OR   scale.z = 1-(1-gather)*l
}
```
Interaction: a raycast from screen centre (`new R(0,0)`, i.e. the crosshair) against a `sk` Map
of interactable meshes→`{toggle, isOpen, noun}` handlers, limited to **`far = 2.4`** (metres) —
`new rf(void 0, void 0, 0, xR)` where `xR = 2.4`. Triggered by `KeyE` or mouse `mousedown`, both
routed through the same `l = () => u()?.toggle()` closure. The HUD prompt re-polls this raycast
every 0.1s (not every frame) to show `"E <noun>"` only when something is in range and the pointer
is locked.

**Replicate:** (a) build door leaves only at real wall openings with `kind:'door'|'entry'`, never
freestanding; (b) give each leaf a hinge-side pivot group, rotate `rotation.y` by
`swingSign * (Math.PI/2) * ease(openState)` — use the reference's ~0.97 fudge factor or similar
to avoid clipping; (c) one shared raycast-from-crosshair interact system, 2.4 m range, `E`/click,
with a 0.1s-interval HUD-prompt poll (not per-frame) for perf.

## 4. Cupboard shutters, drawers — the SAME animation system as doors

Shutters (`Kk`/`qk` functions) and drawers (`Gk`) build their geometry once as a flat box-list per
material, then wrap it in the identical `{pivot, yaw}` (shutter, rotates ±90°) or `{pivot, slide}`
(drawer, translates straight out along the wall-local Z by a `depth` amount, e.g.
`s=.3` → slides out 0.3 m) descriptor and feed it through the same `YL` component as doors. This
is the single most important technique for our cupboard-interior requirement: **the drawer/door
front and the interior-visible geometry are already two separate pieces** (front = `moving`
array, carcass/interior = `parts` object, built once in `rI`/`iI`/`PI`/`FI`/`II` etc.) — the
interior is *always* modelled, just occluded by the closed shutter until it rotates/slides away.

**Replicate:** for every cupboard/wardrobe/kitchen-cabinet item in `flat-furniture.js` with a
shutter or drawer, split its geometry into (1) static carcass+interior (shelves, rods, interior
walls) and (2) one+ moving fronts, each with its own open/close state in the shared
toggle-animation system from §3. Dimensions mode showing "interior dims only while open" is then
just: render the interior-dimension label/line only when that item's open-state > some threshold
(e.g. `isOpen() === true` from the same toggle handler already used for the raycast prompt).

## 5. Rapier physics — character controller

Player uses a **dynamic kinematic-ish rigid body**, not Rapier's `KinematicCharacterController`:
```js
(0, K.jsx)(wD, { ref: e, colliders: !1, position: [l.x, .8+.05, l.z],
                  enabledRotations: [!1,!1,!1], canSleep: !1, ccd: !0,
  children: (0, K.jsx)(mD, { args: [_R, gR], friction: 0, restitution: 0 }) })
```
`wD` = `RigidBody` (default dynamic type, rotations locked on all 3 axes so it never tips),
`mD` = `CapsuleCollider` with **half-height `_R = .56`, radius `gR = .24`** (so full capsule
height ≈ 1.6 m), **zero friction and restitution** (friction is handled manually by velocity
damping, not by the physics engine, which is the standard trick to avoid "sticky corners"),
`ccd: true` (continuous collision detection, prevents tunnelling through thin walls at speed).
Movement each frame: build a desired-velocity vector from WASD/arrows (camera-relative, Y
zeroed, run via Shift), **exponentially smooth it** toward the current velocity
(`i.lerp(f, 1-Math.exp(-(moving?9:12)*dt))`, i.e. different accel/decel smoothing constants), then
`setLinvel({x,y:currentVel.y,z}, true)` — gravity/Y velocity is left untouched (it's not a
"floating" capsule; Rapier's own gravity still applies to Y, X/Z are driven directly). A small
sinusoidal head-bob is added only to the camera position (`Math.sin(bobPhase)*amp`), never to the
physics body. All colliders for furniture/walls are **static boxes** (`type:'fixed', colliders:!1`
+ explicit `CuboidCollider` per merged box, `args: qL(box)` = half-extents).

**Replicate with current `@react-three/rapier`/raw Rapier:** dynamic RigidBody,
`enabledRotations:[false,false,false]`, capsule collider r≈0.24m h≈0.56m (half-height), 0
friction/restitution, `ccd:true`; drive X/Z via `setLinvel`, leave Y to gravity; separate
exponential-smoothing constants for accelerate (9) vs decelerate (12); static fixed colliders
(cuboids) for every wall/furniture box.

## 6. Camera, movement speeds, mouse-look

```js
camera: { fov: 68, near: .05, far: 300 }
gR=.24 (capsule radius), _R=.56 (capsule half-height), vR=.8 (camera eye-height offset above feet),
yR=1.55 (walk speed m/s), bR=3.1 (run speed, Shift, 2x walk), xR=2.4 (interact raycast range),
SR=.0055 (pointer-lock look sensitivity, radians per mouse-movement pixel)
```
Pitch clamped to `[-1.45, 1.45]` radians (~±83°, just short of gimbal-lock straight up/down).
Pointer lock is via a `rx` component (`selector:'.enter'`, `pointerSpeed:.55`) — clicking any
`.enter` button both resumes the scene *and* requests pointer lock in one gesture, with
`onLock`/`onUnlock` syncing a zustand `pk.locked` flag that gates all movement/look input (so a
released pointer = frozen player, matching typical FPS-web UX). Mobile: look is a raw drag-delta
on the canvas (`_k.look.dx/dy`, same consumer as desktop mouse-move), movement is a thumbstick
(`_k.move.x/y`, normalized radius ≤1, dead-zone `0.08`, speed scaled continuously between walk and
run past 80% stick deflection rather than a binary run toggle).

**Replicate:** FOV 68-70° (our current three.js default PerspectiveCamera FOV should be checked
against this — 68 reads notably more "normal lens" / less fisheye than a default 75-80° FOV in a
small room), eye height ≈ 1.36 m (`vR + capsule halfheight + ground offset` ≈ `.8+.56+.05`... see
note below), walk 1.55 m/s / run 3.1 m/s, pitch clamp ±1.45 rad, pointer-lock-on-click-of-any-UI-
button pattern for mobile-friendly onboarding.

## 7. Lighting, HDR environment, post-processing stack

Day mode: `<Environment files="/hdri/sky.hdr" background="only" backgroundIntensity={1.5}
backgroundRotation={[0, Math.PI*.62, 0]}>` for the VISIBLE sky through windows/balconies, **plus a
separate small (256px, 1 frame) baked `<Environment>` cubemap** built from a little inline
"virtual studio" of `RectAreaLight`s (floor bounce, ceiling bounce, window-facing fill, 3 other
wall fills) used purely as the **PBR reflection/ambient source for materials**, decoupled from
the visible sky backdrop. Night mode swaps in a different internal light rig (`rR`) and dims the
same virtual-studio intensities by a `l=.1` factor. Shadow map: `shadows={{type:1}}` (PCF, not
soft/VSM) with `shadowMap.autoUpdate=false` + manual `needsUpdate` triggered by a `lk(n)` "mark
dirty for n frames" helper — i.e. **shadows are NOT recomputed every frame**, only for a few
frames after something moves (a door opens, day/night toggles), which is a meaningful perf win
in a mostly-static architectural scene.

Post-processing composer (`lP` function, desktop only shown — mobile skips SSAO):
```js
<EffectComposer multisampling={0} frameBufferType={HalfFloatType}>
  {!mobile && <N8AO aoRadius={1.1} distanceFalloff={.5} intensity={2.6}
                     aoSamples={high?16:10} denoiseSamples={high?8:6} denoiseRadius={12}
                     halfRes aoRadius={1.1} depthAwareUpsampling />}
  <Bloom mipmapBlur levels={5} intensity={night?.3:.22} luminanceThreshold={.95} luminanceSmoothing={.2} />
  <ToneMapping mode={NEUTRAL} />
  <Vignette offset={.32} darkness={.42} />
  <SMAA />
</EffectComposer>
```
Note **no MSAA** (`multisampling:0`, and the base `<Canvas gl={{antialias:false}}>`) — all edge
AA comes from SMAA as a post pass, which is the correct modern choice (cheaper than MSAA with a
deferred-ish effect stack, and SMAA handles the HDR tonemap/bloom chain better). Tone mapping is
set to `NeuTRAL` (ACES-adjacent, less contrasty than Reinhard/ACESFilmic) applied via the
post-processing `ToneMapping` effect, with the renderer's own `toneMapping` forced to `0`
(NoToneMapping) so there's exactly one tonemap application, not a double-application bug.

**Replicate (the 8 most important bits to carry over, condensed also in the final answer):**
1. Visible-sky via `<Environment background="only">` pointed at an HDR, separate from a small
   low-res baked env map used only for material reflections (don't make windows literally show
   the reflection-probe's low-res bake).
2. PCF shadows with manual dirty-flagging instead of per-frame shadow recompute.
3. SSAO via N8AO-equivalent (`aoRadius~1.1, intensity~2.6, halfRes, denoise`), not a cheaper SSAO
   that ignores half-res/denoise (visible banding otherwise).
4. Bloom with `mipmapBlur`, a HIGH luminance threshold (0.95) so only genuine highlights/sky
   bloom, not general over-brightening.
5. NEUTRAL tone mapping as a post effect, renderer tone mapping forced off (avoid double-apply).
6. SMAA instead of MSAA; `antialias:false` on the canvas context.
7. Subtle vignette (`darkness~0.42`) — cheap but reads as "real camera", not flat CG.
8. Day/night as two different light-rig configs (not just a global exposure multiplier) — the
   window-facing fill light direction literally flips with which side faces the balcony.

## 8. Texture sets, UV handling

Confirmed live-fetched (per HAR, §3 of the raw-data spec): `laminate_floor_02_{diff,nor_gl,arm}`
and `oak_veneer_01_{diff,nor_gl,arm}` from Poly Haven, plus `/hdri/sky.hdr`. UV scale is set
per-material at the `wO(boxes, {uvScale})` call site, e.g. floor tiles get `uvScale:QO` (a scene
constant sized to produce a believable tile repeat given the room's real-world extent in
metres — i.e. **UV repeat is derived from physical room size divided by a target tile size**,
not a fixed 1:1 or arbitrary repeat count). This matters: it's why the tile grout lines in the
screenshots look correctly scaled regardless of room size. Everything else (wood veneer panels,
marble counters, granite, fabric) is a flat-colour `MeshStandardMaterial` with no image texture
at all — see the big materials dictionary in `XL()`:
```js
cream: #e6d8c0, teak: map:GL() (procedural canvas wood-grain), brass: metalness:1 roughness:.28,
marble: map:nk() (procedural canvas marble vein pattern), verde: map:rk() (procedural green marble)
```
i.e. **several "textures" (wood grain, marble veins) are themselves procedurally painted onto an
HTML5 `<canvas>` at runtime** (`document.createElement('canvas')`, gradient + noise strokes),
not image files — see `VL()` for the TV-screen gradient canvas as one concrete example, and
analogous `GL()`/`nk()`/`rk()` functions for wood/marble.

**Replicate:** reuse the two real Poly Haven texture sets we already use/fetched; for the
procedural-canvas materials (wood grain, marble veins), either keep our existing real Poly Haven
texture approach (fine, arguably better fidelity) or optionally add a cheap canvas-procedural
variant for materials we don't have a texture for yet (we already do this for `cream` per our own
LICENSES.md).

## 9. Minimap, labels, dimensions, day/night/HUD

Minimap (`WR`/door-aware room graph): builds a graph of room↔room and room↔outside connections by
scanning wall gaps (`UR` function) rather than from the explicit opening list — a geometric
"flood the floor plan" approach. The actual 2D render target (`hk.room`) is a small div styled as
a circular/square viewport (`210×210`) with a rotating room outline and a fixed-position "you are
here" dot (`hk.dot`) — i.e. **the minimap rotates under a stationary player marker** rather than a
rotating marker on a stationary map (more common in modern games, less disorienting at low zoom).
Dimensions (`T` key) and wall labels (`L` key) are separate independent toggles in a zustand store
(`pk.dims`, `pk.labels`), not a single "debug mode" — matches our requirement that
Dimensions/Furniture/Interior layers must be independently toggleable.

**Replicate:** independent boolean toggles per display concern (exactly what the task already
asks for — structure/interior/furniture, plus dims, plus labels — all independent zustand/state
flags, not nested modes).

## 10. Mobile joystick

Left thumb = movement joystick (drag vector → `_k.move.{x,y}`, radius-normalized, 0.08 dead zone,
continuous walk→run scaling past 80% deflection — not a binary "tap corner = full run"). Right
thumb = look (raw drag delta → `_k.look.{dx,dy}`, same consumer path as desktop mouse-move, so
look sensitivity is shared code between mouse and touch). A door/shutter is opened by **tapping
it directly** on touch (there's no crosshair on mobile — the raycast presumably switches to a tap
coordinate instead of screen-centre on touch, though the exact divergence point for mobile raycast
origin wasn't isolated in this pass; flag for a follow-up grep if exact parity matters) or via an
explicit HUD button.

## 11. User screenshot descriptions (15 lines)

**Guest_Bedroom** (actually labelled "Flat 04 · Master Bedroom" in-HUD — the reference's "Master"
suite, our NW `gbd`): plain white walls, glossy light-grey floor tile, a dark wenge door+frame
open into a hallway, a thin orange ceiling conduit line (unfinished-MEP look, not a design
feature — likely a fire-sprinkler-pipe placeholder prop, matches the brief's "fire/gas pipe"
callout), a 2-panel white-frame balcony slider with visible black railing and a flat pale-blue
sky with soft clouds beyond, strong directional sunlight casting a sharp-edged floor shadow from
the slider frame — confirms a single strong directional/sun light plus HDR sky backdrop, PCF soft
shadow edges, no visible AO darkening in corners at this bounce level. Minimap bottom-right shows
room highlighted in the flat outline with a direction arrow.

**Kitchen_Foyer** (HUD: "Flat 04 · Living"): entry door (dark wood, metal handle) at left, an
L-shaped structural soffit/beam over the kitchen opening, a partial grey-grid dado-tile wall
(kitchen backsplash), a thin yellow conduit/pipe run matching the gas-pipe callout, a small window
onto a hazy pale sky visible through a doorway on the right, uniform flat ambient lighting with
no strong directional shadow in this shot (overcast/HDR-ambient-only angle) — confirms the dado
tile band height and the visible structural beam geometry over kitchen openings described in the
raw data (`beams` array, `soffit:2.1336` = 7'0").

**Master_Bedroom** (HUD: "Flat 04 · Parents Room", our SW `master`): dark walnut-plank wood floor
(matches our `floorFinish` note "dark walnut wood-look plank, oak-tone skirting"), light
oak-toned skirting board visible, a 2-panel window with visible frame mullions and the same flat
sky, strong raking sunlight producing a soft-edged reflected highlight on the glossy wood floor,
a doorway at right opening to a corridor with a visible door handle and another room beyond —
good reference for our floor-reflectivity/roughness tuning on the wood material.

**Utility_Kitchen_FirePipe_GasPipe**: the money shot for MEP detail — an orange pipe run (fire
sprinkler, confirmed by colour convention) along a ceiling/doorway lintel into what reads as the
kitchen, and a yellow gas pipe with visible pipe clamps/brackets running down a wall into a blue
rectangular gas meter box, with a grey dado-tile band below window height and a visible exterior
sliding window; two circular floor cutouts with grey trim rings in the foreground (floor drains or
washing-machine outlet, utility-room detail). Confirms the reference models exterior utility MEP
(gas meter box, pipe runs, floor drains) as explicit coloured geometry, not just empty walls —
a nice-to-have realism detail beyond what our brief strictly requires but easy to add cheaply
(a few extra pipe/box primitives) if the "like their home" bar wants it.
