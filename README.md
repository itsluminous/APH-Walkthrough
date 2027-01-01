# Adarsh Park Heights: 3 BHK Type D walkthrough

A website of one specific flat, as laid out by its interior designer: a first-person **3D walk**
and a **2D floor plan**, with switches for interior work, furniture, dimensions, labels, day/night
and units. Static Vite build, no server needed.

## Run it

```bash
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # production build into docs/
npm run preview   # serves docs/ at http://127.0.0.1:4173
```

Every push to `main` is checked, built and published to GitHub Pages by `.github/workflows/pages.yml`.
One-time setup in the GitHub repo: Settings > Pages > Source: **GitHub Actions**. Changes to geometry or
colours need `npm run bake` before pushing; the workflow does not bake the lighting.

## Controls

| | Laptop | Phone |
|---|---|---|
| Walk | `W A S D`, arrows; `Shift` to hurry | drag with the left thumb |
| Look | mouse (or click and drag) | drag with the right thumb |
| Open doors, cupboards, drawers | click or `E` | tap |
| Duck to look under things | `X` | Duck |
| Fly above the flat with the roof off, and land on the nearest free floor | `Y` | Fly / Land |
| Zoom | scroll, or pinch on a trackpad | pinch |
| Proposed / Current design | `P` | Options |
| Interior / Furniture / Dimensions / Labels / Night / Units | `I` `F` `T` `L` `N` `U` | Options |
| Whole plan back in view | `0` | |
| Floor plan | `M` | Plan |
| What a piece is made of | `C`, then aim or click | Materials, then tap |

With Dimensions on, the room, its openings and the big pieces are labelled. Within about 5 ft of a piece every
size appears (W width, H height, D depth), and a card describes whatever is in the middle of the view.

With Interior off, what the builder supplies stays: bathroom basins and mirrors, the kitchen sink and the shower
glass. The granite tops on steel brackets under those sinks are an assumption.

On a laptop each button shows its shortcut letter in red.

## How the 3D works

- `src/data/*` holds every measurement in inches (x east, y south, z up). `src/engine/coords.js` is the
  only place that converts it to 3D. South is `+Z`; any other choice mirrors the flat.
- `src/engine/build/*` turns the data into geometry. The page and the light baker share it.
- **Light is precomputed.** `npm run bake` path-traces the flat on the GPU in headless Chromium and writes
  `public/assets/light/*.lm`, one file per combination of day/night, interior and furniture,
  and with the interior on also per design (`p` = proposed). Pieces that differ carry `plan: 'current' | 'proposed'` in
  `src/data/flat-furniture.js`; `src/data/layers.js` decides what shows.
  Direct sun, reflections and moving doors are live.
- **After changing geometry or data, run `npm run bake`** (about 10 minutes), then `npm run build`. The page
  refuses light files that don't match the model.

## Materials

`src/data/materials.js` follows the designer's material selection sheet: `FINISHES` lists each finish with its
code, `WORKS` says which finish each piece uses. To change a choice, edit it there; if the colour changes too,
edit `src/engine/build/palette.js` and bake again. `status` marks items not chosen yet (`open`), supplied by
the owner (`client`), or needing confirmation (`check`). Colours are matched by eye from photographed samples.

## Changes from the designer's drawings

The utility leaves out the hanging broom unit and the cupboard opposite the utility door, at the owner's request.
`npm run check` fails if either comes back.
Hinges and clamps are matte grey, as the interior team confirmed after the drawings were made.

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
finer distinction.

The schema and every logged conflict between the architect plan and the designer screenshots are in
[`spec/50-data-model-notes.md`](./spec/50-data-model-notes.md).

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
| `src/main.js`, `index.html`, `src/ui/app.css` | Interface and saved settings |
| `src/data/flat-data.js` | Rooms, walls, openings: source of truth |
| `src/data/flat-furniture.js` | Every furniture and joinery item with its printed dimensions |
| `src/data/electrical.js` | Every switch, socket and electric point; `reference` marks those the designer does not draw |
| `src/data/materials.js` | Chosen laminates, granite, handles and fabric, and which piece uses what |
| `src/ui/materials-panel.js` | The Materials panel |
| `src/data/plan2d.js`, `minimap.js`, `units.js` | 2D plan, minimap, unit formatting |
| `src/engine/build/shell.js` | Walls, doors, windows, false ceiling, lamps, pipes |
| `src/engine/build/furniture.js`, `joinery.js`, `plants.js` | Kitchen, wardrobes, furniture, plants |
| `src/engine/build/palette.js` | All colours and finishes |
| `src/engine/scene.js`, `materials.js`, `player.js`, `notes.js` | Rendering, reflections, walking, 3D dimensions |
| `tools/bake/` | Light baker |
| `spec/` | Notes transcribed from the plan, screenshots and photos. Specs 70 and up describe the previous engine. |

## Checks

```bash
npm run check                    # data: mirroring, door swings, overlaps, ceiling height, every room reachable
npm run build && npm test        # drives the built site as a laptop and a phone
node tools/shots.mjs out '{"night":true}' living kitchen   # screenshots
```
