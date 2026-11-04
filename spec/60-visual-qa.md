# Visual QA — 2D plan + 3D walkthrough

Method: Playwright 1.55 (`channel="chrome"`, headless, `--use-gl=angle --use-angle=swiftshader
--enable-unsafe-swiftshader`) against a local `python3 -m http.server`, with `localStorage`
cleared before each run. Desktop at 1440×900, mobile at the iPhone 13 device descriptor
(390×844). Screenshots covered: 2D full/inches/zoomed-living/kitchen/master; every one of the
13 navigable rooms in 3D (base view + 3×90° rotation, with and without the Dimensions overlay);
mobile 2D and 3D. Two real bugs were found and fixed before most of these screenshots were
taken; details below. `node tools/check-data.mjs` passes (`ALL CHECKS PASSED`) and was used
throughout as a second, independent check on furniture/opening geometry.

## (a) 2D plan

**Layout reads correctly as the 3 BHK Type D.** Guest suite (GBD + guest bathroom) sits NE,
with its own balcony to the W; the living/dining L-shape occupies the centre with a second
balcony on its W side; the foyer and main door sit on the E edge; the kitchen is SE, directly
below the foyer, with the utility room below the kitchen; the kids bedroom is SW-centre; the
master bedroom is SW at the bottom, with the dress area and master bathroom to its E. This
matches the spec's room list and relative layout exactly.

- **Door swings**: plausible throughout — arcs sweep into the room the `swingInto` field names
  (e.g. main door swings into the foyer, kids door swings into kids bedroom), consistent with
  `flat-data.js`'s `openings[]`.
- **Furniture symbols**: readable at the whole-flat zoom (sofa L-shape, beds, wardrobe outlines,
  kitchen counter/sink icons) and get clearer on a room zoom; icons are simple flat shapes but
  distinguishable by silhouette.
- **Dimension labels**: legible at the whole-flat view and get cleaner on a room zoom. At the
  whole-flat zoom some labels in dense corners (foyer/kitchen/utility junction, kids/passage/
  common-bath junction) sit close together but remain individually readable — no illegible
  overlap was observed in the 2D view (3D is a different story, see below).
- **Provenance colours**: all three (`measured` green, `brochure` amber, `derived/inferred/
  estimated` grey) are visible on dimension text and the toolbar legend chips in every
  screenshot.
- **Anchor numbers** (units = inches): **247.0"** (living N wall), **109.0"** (foyer E–W, also
  reused as kitchen E–W since they share a wall), **58.8"** (foyer N–S), **130.1"** (kitchen
  N–S), **125.2"** (kids bedroom N–S) — all five confirmed visible at a room-zoom crop. **160.3"**
  (the GBD wardrobe run noted in `flat-data.js` line 37) is a wardrobe-interior figure, not one
  of the room-perimeter dimension lines the plan draws automatically; it wasn't visible at the
  zoom levels captured (whole-flat and GBD-corner crop) and would need a hover/tooltip on that
  specific wardrobe item to confirm on screen — not a rendering defect, just not one of the
  lines this view draws.

## 2D bug found and fixed: plan collapsed to a 150px-tall strip

**Before fixing anything else**, the very first full-page screenshot showed the entire 2D plan
rendered inside a **150px-tall strip** at the top of the 1440×900 viewport, with the rest of
the window solid black — reproduced identically after setting units and after a room zoom.

Root cause: `plan2d.js`'s `init()` ran `el.style.position = el.style.position || 'relative';`.
`index.html`'s stylesheet already declares `#view2d { position: absolute; inset: 0; }` so the
view fills `#viewport` under the toolbar — but an **inline** style always wins over a
stylesheet rule regardless of selector specificity, and `el.style.position` reads back as `''`
(not `'absolute'`) for a value that was only ever set in CSS, so the `|| 'relative'` fallback
always fired and silently overwrote the stylesheet's `absolute; inset:0` with an inline
`relative`. With `position: relative` and no explicit height, `#view2d` collapsed to its
content's auto height; the `<svg width="100%" height="100%">` inside, against a height-less
parent, fell back to the UA default replaced-element size — exactly 150px, matching what was
observed. Fixed by deleting the inline override in `plan2d.js` (comment left in place
explaining why) so the stylesheet's `position: absolute; inset: 0` applies and the
`ResizeObserver`-driven `handleResize()` correctly sizes the SVG to the real viewport. Verified
live (SVG grew from 1440×150 to 1440×841) and confirmed across every subsequent 2D screenshot.

## (b) 3D walkthrough, per room

Furniture-containment and opening-placement checks (`tools/check-data.mjs`) pass with no
findings, and a raycast taken from the camera's actual in-app position in several rooms (kids:
nearest surface 70.95", passage: 41.05", toilet11: 144.5") confirmed the close/cramped-looking
views are genuine, correctly-positioned renders of a real small room or corridor — not a
camera-placement or clipping bug. Camera pitch was also confirmed level (`rotation.x = 0`) in
every room via direct state dump; what first looked like an upward-tilted camera in some
screenshots is dark ceiling geometry at normal FOV, not a pitch bug.

- **Living/Dining**: L-sofa + chaise, round/large coffee tables, rug, TV console, wall-mounted
  TV, floating shelves, split-AC units all present and placed sensibly relative to the balcony
  and kitchen openings. Detail level is basic (flat boxes, no visible cushion tufting or sofa
  arm shaping) but proportions read correctly.
- **Kitchen**: dado/backsplash tile texture renders as a real tiled grid (not a flat colour),
  counters and an overhead chimney/hob hood block are visible; the dedicated hob-ring and sink
  meshes were not clearly in frame in the captured angles (partially occluded by a tall
  cabinet) — present in the furniture list (`flat-furniture.js` kitchen counter/hob entries)
  but not confirmed visually at this specific camera angle.
- **Utility**: wall cabinet, gas meter + pipe, tall corner unit all present; sparse but matches
  a utility room.
- **GBD / guest bathroom / balconies**: open sightlines through the living room and foyer are
  visible from these rooms (e.g. the foyer's round sunburst mirror is visible from inside GBD)
  — this is the open floor plan working as designed, not furniture bleeding through a wall.
  Loft shutter lines and a wardrobe panel are visible in GBD; the guest bathroom's fixtures
  were mostly out of the single captured angle.
- **Kids bedroom / passage / common bathroom**: at these rooms' default facing, the camera
  looks directly at a nearby plain wall (kids: E wall at ~71", passage: a corridor wall at
  ~41") with no baseboard, trim or paint texture breaking it up, so the frame is dominated by a
  flat brown/grey rectangle. Geometrically correct, but reads as under-detailed up close — see
  fix-list below.
- **Master bedroom + dress / master bathroom**: wardrobe shutters with vertical seam lines,
  loft with recessed-knob dots, dresser, mirror all present; master bathroom shows vanity,
  WC, mirror, shower zone.
- **Floating / sunk / outside-room / wrong-facing furniture**: none confirmed. Everything
  checked against `check-data.mjs`'s containment rules passed, and nothing in the screenshots
  showed a piece clipping through a wall boundary or sitting outside its own room polygon.
- **Lighting**: hemisphere light + one or two per-room point lights scaled by floor area;
  no room rendered pitch black or blown-out white in these screenshots. Reasonable.
- **Textures**: the dado/backsplash tile and wallpaper textures tile without visible seams at
  the distances captured.

## 3D bug found and fixed #1: "Dimensions" toggle did nothing in 3D

Toggling the toolbar's **Dimensions** button off (`aria-pressed` correctly flipped to `false`)
had **zero visual effect** in the 3D view — every furniture and room-name label stayed on
screen. Root cause: `walk3d.js` built every label as a `CSS2DObject` and set
`labelsGroup.visible = !!state.dimensions` on their parent `THREE.Group`, but
`CSS2DRenderer.render()` (three.js 0.160.0) checks **only each object's own `.visible` flag** —
`const visible = (object.visible === true) && ...` — with no ancestor-visibility inheritance,
unlike `WebGLRenderer`'s normal scene-graph traversal for ordinary meshes. So the group-level
toggle was silently a no-op for every CSS2D label. Fixed by also setting `.visible` on each
`CSS2DObject` child in `applyState()`. Verified: toggling Dimensions off now hides every label
in the 3D view.

## 3D bug found and fixed #2: every furniture/room label visible from (almost) anywhere

With the toggle fixed, every 3D room screenshot still showed a dense, frequently illegible pile
of dimension-label text — not just the current room's own labels, but neighbouring rooms' too
(e.g. standing in Living/Dining showed master bathroom, kitchen, utility and passage labels all
overlapping at once). Root cause: `hideLabelsBeyond()` (called every frame) culled furniture
labels only past **25 feet (300")** — far larger than the flat's own longest run (~37 ft overall,
but no single room anywhere near that), so from almost any room nearly all ~112 furniture
labels across the *whole* flat stayed visible simultaneously — and **room-name labels were
explicitly exempted from culling entirely** (`if (obj.userData.kind !== 'furniture') { ...
continue; }` always left them on). Fixed by tightening the furniture cull to 9 ft and applying
the same style of distance cull to room-name labels at 16 ft (both still generous for their
purpose — a nightstand-sized item's label needs to disappear well before 25 ft, while a room
name is meant to help with orientation across a slightly bigger span). Verified: the
balcony/TV-wall view (previously cluttered with kitchen/utility labels) is now clean, showing
only nearby labels; views that still show heavy overlap (e.g. standing in the open living/
dining area looking toward the kitchen/passage) are now showing only genuinely nearby rooms'
labels, which is the open floor plan working as intended rather than the whole flat's worth of
text landing on one screen.

## (c) Mobile (390×844, iPhone 13)

- **2D**: toolbar wraps cleanly into three rows (view/furniture/dimensions buttons; units/room
  select/help; provenance legend) and the floor plan fits the portrait viewport with labels
  still legible at this scale.
- **3D**: the touch-controls hint overlay and joystick are present. The hint overlay itself had
  a bug — see below.

## 3D bug found and fixed #3: mobile touch-controls hint was unreadable

On mobile, the "Touch controls" hint box (center-screen overlay shown on first entering 3D)
rendered with dimension-label text bleeding through it almost at full strength, despite the
box's CSS (`.w3d-hint .box { background:#1c1f24; ... }`) measuring a correct, fully opaque
background colour in computed styles. This was a compositing/stacking issue, not a CSS value
issue: `CSS2DRenderer` writes a `transform: translate(...)` on every individual label `<div>`
every frame, and the label-renderer container (`labelRenderer.domElement`) was left at the
default `z-index: auto` — which, combined with the per-frame transforms, was visually
out-stacking the hint overlay's explicit `z-index: 20` sibling on screen even though standard
DOM z-index rules say the later, explicitly-indexed sibling should win. Fixed by (1) pinning
`labelRenderer.domElement` to an explicit low `z-index: 1`, well below every toolbar/overlay
z-index used elsewhere, and (2) adding `isolation: isolate` to `.w3d-hint` as defense in depth
so it always forms its own stacking context. Verified: the hint box now renders fully opaque
and legible on mobile, with no label text showing through.

## (d) Prioritised fix list

1. **[Fixed]** 2D plan collapsed to a 150px strip (`plan2d.js` inline `position:relative`
   clobbering the stylesheet's `position:absolute;inset:0`). Highest priority — this made the
   2D view almost entirely unusable before the fix.
2. **[Fixed]** 3D "Dimensions" toggle had no effect (`CSS2DObject.visible` not set per-child).
3. **[Fixed]** 3D dimension/room labels visible from nearly anywhere in the flat at once
   (25 ft furniture-label cull radius, and no cull at all on room-name labels).
4. **[Fixed]** Mobile touch-controls hint box unreadable (label-layer stacking over the hint).
5. **[Not fixed — out of scope / needs data, not code]** Kids bedroom and the passage both
   spawn the camera facing a plain, texture-less wall at close range (~3.5–6 ft), reading as a
   flat colour swatch filling much of the frame. A baseboard/skirting strip or a subtle paint
   texture on interior walls generally (not specific to these two rooms) would reduce this
   without touching any furniture or dimension data — left as a recommendation rather than
   implemented, since it's a broader rendering-style change beyond the two targeted bug fixes
   above and risked widening scope past "polish the two view engines."
6. **[Not fixed — recommendation]** Kitchen's hob-ring and sink fixtures weren't confirmed
   visible from the camera angles captured in this pass (likely present, just not in frame/
   partially occluded by a tall cabinet in this specific view). Worth a follow-up look from a
   couple of in-room orbit angles if kitchen fixture detail matters for final sign-off.
7. **No furniture item was found to need a facing/position correction.** Every item checked
   against `tools/check-data.mjs`'s containment rules passed, and the one piece I suspected
   might be misplaced at first glance (a dark round object visible from inside GBD) turned out
   to be the foyer's own "Round sunburst mirror" (`foy_mirror`, `room: 'foyer'` in
   `flat-furniture.js`), correctly visible through the open foyer/living/GBD sightline — not a
   data error.

## Files changed

Only `plan2d.js` and `walk3d.js` were touched (per the task's scope: `flat-data.js` and
`flat-furniture.js` were not edited). All changes are small, localized, and annotated inline
with the root cause. `node --check` passes on all six JS files; `node tools/check-data.mjs`
still reports `ALL CHECKS PASSED`.
