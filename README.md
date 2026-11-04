# Adarsh Park Heights — 3 BHK Type D Viewer

An interactive, dimensionally-accurate web viewer for one specific flat: Adarsh Park Heights,
3 BHK Type D, Bangalore, as laid out by the owner's interior designer. It renders the same flat
two ways in one static page — a **2D floor plan** and a **first-person 3D walkthrough** — with
toggles for furniture, dimensions, and units. No build step, no server-side code: open it in a
browser or host it as a static site.

## What this is (and isn't)

This is a personal as-built/as-designed reference model, not a generic floor-plan tool. Every
wall, room, opening and furniture item is hand-transcribed from this flat's own architect plan
and interior-designer screenshots (see **Data provenance** below) — nothing is parametric or
user-editable. If you're looking for a floor-plan *editor*, this isn't it; if you want to see
exactly how this flat is laid out, with real numbers and an honest account of which numbers are
solid and which are estimated, that's what it's for.

## Running it locally

No install, no build. From the repo root:

```bash
python3 -m http.server
```

Then open `http://localhost:8000/` in a browser. Any static file server works equally well
(e.g. `npx serve`, VS Code's Live Server) — the app is plain ES modules loaded directly by the
browser, with three.js pulled from a CDN via an `importmap` in `index.html`. An internet
connection is required on first load (for the three.js CDN import), but no build/bundle step is
involved at any point.

## Publishing on GitHub Pages

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
3. Branch: `main` (or whichever branch holds this code), folder: `/ (root)`.
4. Save. GitHub Pages will serve `index.html` directly — the included `.nojekyll` file (empty,
   by design) tells Pages to skip its default Jekyll processing step, which would otherwise
   ignore files/folders starting with an underscore and can mangle some static-site layouts.
5. Wait for the deployment to finish (Settings → Pages shows the live URL once it's up).

Everything the page needs is either a relative import (same-origin, works under any subpath
GitHub Pages serves the repo at) or an `https://` CDN import — there are no absolute `/`-rooted
paths and no server-side dependencies, so it works unmodified under a GitHub Pages project URL
(`https://<user>.github.io/<repo>/`).

## Controls

Full control reference is also in the in-app **Help (?)** button, top-right of the toolbar.

**2D Plan** — mouse: drag to pan, wheel to zoom (toward the cursor), double-click a room to zoom
to it. Touch: one-finger drag to pan, pinch to zoom, double-tap a room to zoom to it. Keyboard:
arrow keys pan, `+`/`-` zoom, `0` or `F` fits the whole flat. Hover (or tap) furniture for its
name, dimensions, provenance, material and source.

**3D Walkthrough** — mouse+keyboard: click the view to lock the pointer and look around,
`W A S D` or arrow keys to move, `Shift` to run, `Esc` releases the pointer (then `Q`/`E` turn
left/right while unlocked). Touch: drag anywhere to look, the on-screen joystick (bottom-left)
moves you.

**Toolbar toggles** — `Furniture` and `Dimensions` show/hide in both views without reloading;
`Units` cycles ft-in → inches → mm for every dimension shown; `Jump to room…` recentres/teleports
to a room in whichever view is active. All toolbar state persists across reloads via
`localStorage`.

## Data provenance — read this before trusting a number

Accuracy of dimensions and layout is this project's top priority. **No dimension in this model
was invented.** Every wall, room polygon, opening and furniture item carries a `provenance` tag,
and the UI colour-codes dimension text and furniture-label borders by it (see the legend chips
in the toolbar, and the **Help** overlay's accuracy note):

| Provenance | Colour | Meaning |
|---|---|---|
| `measured` | green `#3BA55D` | A number printed directly on the designer's site-measurement screenshots. |
| `brochure` | amber `#E0A526` | A number from the architect's floor-plan legend (ft-in only, no sub-foot precision). |
| `derived` | grey `#9AA0A6` | Arithmetic from measured/brochure numbers (e.g. "wall A minus wall B"). |
| `inferred` | grey `#9AA0A6` | Read from the *model flat*'s photos — a similar but not identical unit — because this flat's own source material didn't cover it. |
| `estimated` | grey `#9AA0A6` | Scaled off sheet pixels where nothing was printed anywhere (e.g. wall thickness). |

The toolbar legend and in-app labels collapse `derived`/`inferred`/`estimated` into one grey
"derived / inferred / estimated" bucket, since all three mean "not read off a printed number for
this exact flat" — but the underlying per-item tag in the data (and every tooltip) keeps the
finer distinction. The current data set: 45 furniture items measured, 61 inferred (model-flat
photos), 6 derived — logged by `tools/check-data.mjs`.

**Full schema, the coordinate system, per-room dimension sourcing, and every logged conflict
between the architect plan and the designer screenshots are in
[`spec/50-data-model-notes.md`](./spec/50-data-model-notes.md)** — also linked from the in-app
Help overlay. Where a conflict couldn't be resolved, it's documented there rather than silently
picked.

## Source material

- `spec/00-floor-plan.md` — the architect's plan, brochure legend dimensions (ft-in).
- `spec/10-foyer-living-dining.md`, `spec/20-kitchen-utility-bath.md`, `spec/30-bedrooms.md` —
  the interior designer's own screenshots, with dimensions as printed (inches).
- `spec/40-model-flat.md` — photos of the builder's model flat (a similar, not identical, unit);
  used only to infer details the above don't cover, and always tagged `inferred`.
- `spec/50-data-model-notes.md` — the schema reference for `flat-data.js`, and the conflict log.
- `Pictures/` — the underlying screenshots and photos the specs above transcribe.

## File map

| File | Role |
|---|---|
| `index.html` | Page shell, toolbar markup, Help overlay markup, CSS, the three.js CDN `importmap`. |
| `app.js` | Top-level controller: owns UI state, persists it to `localStorage`, switches between the 2D/3D views (lazy-inits each on first use, keeps exactly one visible), wires the toolbar and Help overlay. |
| `units.js` | Inch-based dimension formatting/conversion (`fmt`, `fmtDims`) for the three display units. |
| `flat-data.js` | Canonical data model: rooms (polygons), openings (doors/windows), walls (generated from room polygons), and normalised furniture placements. Every room/opening carries a `provenance` tag. **Source of truth for geometry.** |
| `flat-furniture.js` | Raw furniture item authoring list (type, footprint, material, provenance, notes) that `flat-data.js` normalises. |
| `plan2d.js` | The 2D floor-plan renderer: pure SVG, pan/zoom/pinch, dimension lines, furniture icons, tooltips. |
| `walk3d.js` | The 3D walkthrough renderer: three.js scene (walls/floors/ceiling/furniture/lighting), desktop pointer-lock + keyboard and mobile joystick+drag-look navigation, collision against room polygons, floating labels. |
| `spec/` | The text specs described above — the actual source of truth this whole app transcribes. |
| `tools/check-data.mjs` | Data integrity check: positive dimensions, furniture inside its room, openings on a real wall, room-area totals vs. the brochure carpet area. Run with `node tools/check-data.mjs`. |
| `Pictures/` | Source screenshots/photos referenced by the specs. |
| `.nojekyll` | Empty marker file telling GitHub Pages to skip Jekyll processing. |

## Verifying changes

```bash
node --check app.js && node --check units.js && node --check flat-data.js \
  && node --check flat-furniture.js && node --check plan2d.js && node --check walk3d.js
node tools/check-data.mjs
```

The second command re-validates the data model (dimensions, furniture containment, opening
placement, provenance counts) and prints `ALL CHECKS PASSED` on success.
