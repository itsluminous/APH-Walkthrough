# 00 — Architect's Floor Plan: "3 BHK TYPE - D UNIT" (Adarsh Park Heights)

Source image: `/Users/kupraki/repo/APH-Walkthrough/Pictures/APH_Model_Flat/Floor Plan - Type 3D.jpeg`
Image size: **3720 × 5261 px** (JPEG). The sheet is a rendered (3D top-down, furnished) marketing plan, not a dimensioned CAD drawing: the ONLY printed dimensions are those in the LEGEND table. No dimension strings are printed on the drawing itself, no wall thicknesses, no door widths, no scale bar.

Conventions used in this file:
- Units: everything printed is in **feet-inches** (`'` = feet, `"` = inches). Area tables are in SQ.MTS. and SQ.FT.
- Orientation: the sheet has a north arrow pointing straight up, so **image top = North**, right = East.
- Anything not printed on the sheet is tagged `(derived)` or `(estimated)`.

---

## 1. Title block / printed text (verbatim)

| Item | Printed text (verbatim) |
|---|---|
| Sheet title (top-left, blue caps) | `3 BHK TYPE - D UNIT` |
| Entry marker (right of plan, blue left-pointing triangle + text) | `ENTRY` |
| North arrow (bottom-left, below plan) | `N` above a compass symbol; arrow points **up** (image top = North) |
| Area heading 1 | `SUPER BUILT-UP AREA` / `(BLOCK - G, H, J, K, L, & M)` |
| Area table 1 header | `SQ.MTS.` \| `SQ.FT.` |
| Area table 1 values | `172.80` \| `1,860` |
| Area heading 2 | `CARPET AREA` |
| Area table 2 header | `SQ.MTS.` \| `SQ.FT.` |
| Area table 2 values | `119.72` \| `1,289` |
| Legend heading | `LEGEND` |
| On-plan text labels (besides numbers 1–15) | `DUCT` (rotated, inside an X-hatched square), `AC LEDGE` |

No built-up area figure, no "RERA carpet" qualifier, no scale, no drawing number, no date, no block/floor reference other than the `(BLOCK - G, H, J, K, L, & M)` note is printed.

---

## 2. Room / space legend (verbatim, ALL 15 entries)

Printed format is `<No.> <NAME> - <W x D>`; the sheet does not say which of the two figures is E-W vs N-S. The "Orientation of printed dims (derived)" column is my reading from the drawing.

| No. | Label (verbatim) | Dimensions (verbatim) | Unit | Orientation of printed dims (derived) |
|---|---|---|---|---|
| 1 | `FOYER` | `9'0" x 5'0"` | ft-in | 9'0" E-W × 5'0" N-S (derived) |
| 2 | `LIVING` | `20'8" x 11'6"` | ft-in | 20'8" E-W × 11'6" N-S (derived) |
| 3 | `BALCONY` | `5'0" x 11'5"` | ft-in | 5'0" E-W × 11'5" N-S (derived) |
| 4 | `DINING` | `12'0" x 11'6"` | ft-in | 12'0" E-W × 11'6" N-S (derived, see uncertainty) |
| 5 | `KITCHEN` | `9'0" x 11'0"` | ft-in | 9'0" E-W × 11'0" N-S (derived) |
| 6 | `UTILITY` | `8'6" x 5'0"` | ft-in | 8'6" E-W × 5'0" N-S (derived) |
| 7 | `BEDROOM` | `14'6" x 11'6"` | ft-in | 14'6" E-W × 11'6" N-S (derived) |
| 8 | `DRESS` | `15'2" x 5'6"` | ft-in | 15'2" E-W × 5'6" N-S (derived) |
| 9 | `TOILET` | `8'0" x 5'6"` | ft-in | 8'0" E-W × 5'6" N-S (derived) |
| 10 | `BEDROOM` | `13'0" x 10'6"` | ft-in | 13'0" E-W × 10'6" N-S (derived) |
| 11 | `TOILET` | `8'0" x 5'6"` | ft-in | 8'0" E-W × 5'6" N-S (derived) |
| 12 | `M. BEDROOM` | `17'0" x 11'6"` | ft-in | 17'0" E-W × 11'6" N-S (derived) |
| 13 | `DRESS` | `8'6" x 5'6"` | ft-in | 8'6" E-W × 5'6" N-S (derived) |
| 14 | `TOILET` | `8'0" x 5'6"` | ft-in | 8'0" E-W × 5'6" N-S (derived) |
| 15 | `BALCONY` | `5'0" x 11'6"` | ft-in | 5'0" E-W × 11'6" N-S (derived) |

Unlabelled / un-dimensioned spaces drawn on the plan: `DUCT` (X-hatched square), `AC LEDGE` (grey slab outside the utility), and a passage strip between the living/dining and the toilet block (no number, no dims).

Note: the sheet has two entries called `BEDROOM` (7 and 10), two called `DRESS` (8 and 13), three called `TOILET` (9, 11, 14) and two called `BALCONY` (3 and 15). Refer to them by number.

Sum check (not printed, derived): 15 room rectangles sum to ≈ 1,136 sq ft, vs. printed carpet area `1,289` sq ft (carpet also includes passage, foyer-to-dress corridor, wall-to-wall rounding). Super built-up `1,860` sq ft.

---

## 3. Adjacency, orientation, doors, windows

Plan north = image top (north arrow printed). The flat is roughly a rectangle with two notches cut out of its east side (see §4).

Overall arrangement (west → east, north → south):

```
N
 ┌───────────┬───────────────────┬──────────────────────────────┐
 │ 15 BALCONY│ 7 BEDROOM         │ 8 DRESS (wardrobes N & E)    │
 │           │                   ├──────────────────┬───────────┤
 │           │                   │ 9 TOILET         │ (outside  │
 ├───────────┼───────────────────┴──────────┬───────┤  notch)   │
 │ 3 BALCONY │ 2 LIVING                     │ passage│ 1 FOYER ◄ENTRY
 │           │                              ├───────┴───────────┤
 │           │               4 DINING       │ 5 KITCHEN         │
 ├───────────┴──────┬───────────┬───────────┼───────────────────┤
 │ 10 BEDROOM       │ passage   │ 11 TOILET │ 6 UTILITY         │
 │                  │           │           ├──────┬────────────┤
 ├──────────────────┴───────┬───┴───────────┤ DUCT │ AC LEDGE   │
 │ 12 M. BEDROOM            │ 14 TOILET     ├──────┴────────────┘
 │                          ├───────────────┤  (outside)
 │                          │ 13 DRESS      │
 └──────────────────────────┴───────────────┘
S
```

### Per-room adjacency (as drawn)

| No. | Room | North | East | South | West | Openings (as drawn) |
|---|---|---|---|---|---|---|
| 15 | BALCONY | exterior (railing) | 7 BEDROOM | 3 BALCONY (solid wall between them) | exterior (railing) | Full-height glazed/sliding door on its east wall into Bedroom 7 (grey glazing line, ≈ full room depth). No leaf swing drawn (sliding inferred). |
| 7 | BEDROOM | exterior wall (dresser/console drawn against it) | 8 DRESS — **open, no wall drawn** at the north half; 9 TOILET west wall at the south half | 2 LIVING (solid wall) | 15 BALCONY (sliding door) | Room entrance = opening at the SE corner where the south wall stops short (≈ 2'–3' gap between the end of the south wall and the toilet-9 west wall), connecting to the passage north of the Living/Foyer. No door leaf drawn. |
| 8 | DRESS | exterior wall | exterior wall | 9 TOILET (wall) and the outside notch (east part) | 7 BEDROOM (open) | Open to Bedroom 7. L-shaped wardrobe drawn along its north and east walls plus a dresser at its west end. Door to Toilet 9 is in its south wall. |
| 9 | TOILET | 8 DRESS | exterior notch (window/ventilator strip drawn on east wall) | passage / 1 FOYER (wall) | 7 BEDROOM (wall) | Door in **north** wall, roughly centred, hinged on the west side, swings **into** the toilet (leaf drawn inside). WC on east half, wash-basin counter on west wall. |
| 1 | FOYER | exterior notch (wall, shoe cabinet drawn against it) | **exterior — MAIN ENTRANCE** | 5 KITCHEN (wall) | passage to 2 LIVING (open) | **Main entry door on the EAST wall**, roughly in the lower (southern) half of the wall; `ENTRY` arrow points west into the flat. Leaf/swing not clearly drawn (hinge mark near the south end of the opening; swing into foyer inferred). |
| 2 | LIVING | 7 BEDROOM (wall) + passage (open, east end) | 4 DINING / passage to 1 FOYER (open) | 4 DINING (open) and 10 BEDROOM north wall | 3 BALCONY (sliding door) | Full-height glazed/sliding door on west wall to Balcony 3. TV console against north wall, L-sofa group facing north wall. |
| 3 | BALCONY | 15 BALCONY (solid wall) | 2 LIVING (sliding door) | exterior (railing) / 10 BEDROOM north wall line | exterior (railing) | Sliding door on east wall only. |
| 4 | DINING | 2 LIVING (open) | 5 KITCHEN (wall with wide opening/open counter at its NW) and 1 FOYER passage | 11 TOILET north wall and passage to 10/12 | 10 BEDROOM east wall / wardrobe | Open on north and west; six-seat table drawn. Kitchen entrance = open gap at the kitchen's west side, near the kitchen's NW corner (no door leaf drawn). |
| 5 | KITCHEN | 1 FOYER (wall) | exterior wall | 6 UTILITY (wall with window + door) | 4 DINING (open at north end; counter/wall at south end) | L-shaped counter along north and east walls (hob on east wall). Double-bowl sink on south wall. Window over sink into Utility. Door to Utility in the south wall at its **west** end, hinged at the SW corner, swings south into the utility. |
| 6 | UTILITY | 5 KITCHEN | exterior wall (washing machine + second appliance drawn against it) | `AC LEDGE` (outside) | 11 TOILET (wall; small ventilator marks) | Door from kitchen (north wall, west end). Window from kitchen (north wall, centre). |
| 10 | BEDROOM | 2 LIVING / 3 BALCONY line (wall) | passage to 12 (wall + full-height wardrobe on its east side) | 12 M. BEDROOM (wall) | exterior (window — grey glazing almost full length) | Entrance = opening at the **NE corner** in the east wall, from the dining/passage; no door leaf drawn. Window on west wall. Dresser against north wall. |
| 11 | TOILET | 4 DINING / passage (wall) | 6 UTILITY (wall, ventilator) | 14 TOILET (wall) | passage (wall) | Door in **west** wall at its north end, hinged at the NW corner, swings **into** the toilet (leaf drawn along the north wall). Basin on west wall, WC centre-north. |
| 12 | M. BEDROOM | 10 BEDROOM (wall) + passage opening at its NE | 13 DRESS (open) and 14 TOILET west wall | exterior wall | exterior (window — grey glazing) | Entrance = door in **north** wall at its **east** end (gap between Bedroom-10 wardrobe and Toilet-14 west wall), leaf drawn hinged on the east jamb swinging **south into** the bedroom. Dark wood flooring continues into 13. |
| 14 | TOILET | 11 TOILET (wall) | `DUCT` (north part) / exterior (south part); ventilator marks | 13 DRESS (wall) | 12 M. BEDROOM (wall) | Door in **south** wall, roughly centred, swings **into** the toilet (leaf drawn vertical from the south wall). Accessed only through Dress 13. Basin on west wall, WC north. |
| 13 | DRESS | 14 TOILET (wall) | exterior wall (L-wardrobe) | exterior wall (L-wardrobe) | 12 M. BEDROOM (open) | Open to Master Bedroom; L-shaped wardrobe along east and south walls. Door to Toilet 14 in its north wall. |
| — | DUCT | 6 UTILITY (SW corner) | `AC LEDGE` | exterior | 14 TOILET | X-hatched square, labelled `DUCT` (text rotated 90°). Outside the carpet envelope. |
| — | AC LEDGE | 6 UTILITY | exterior | exterior | DUCT | Grey slab, labelled `AC LEDGE`. |

### Main entrance
East outer wall of **1 FOYER**, marked by the printed `ENTRY` arrow (blue, pointing west). The foyer leads west into the open living/dining; the passage immediately north of the foyer/living leads to Toilet 9 and the Bedroom-7/Dress-8 suite.

### Flooring / finish as rendered (colours are the render's, not a spec)
- Cream/beige large-format tile: Foyer, Living, Dining, Kitchen, Bedroom 7, Dress 8, Bedroom 10, passages.
- Dark brown wood-look plank flooring: M. Bedroom 12 and Dress 13.
- Grey tile + black counter/wall band: Toilets 9, 11, 14.
- Brown-grey stone/tile: Balconies 3 & 15, Utility 6.
- Light grey: DUCT, AC LEDGE. Walls white. Wardrobes/kitchen counters light oak; kitchen counter top black; sofas blue; dining chairs brown/grey.

---

## 4. Bounding box and room coordinates (feet, derived)

Origin = **outer top-left (NW) corner** of the flat. x increases east, y increases south. Decimal feet.
Assumptions, all `(estimated)`: exterior wall 0.75 ft, interior wall 0.5 ft. The sheet prints no wall thicknesses. Coordinates are **derived** from the printed legend dims chained through the adjacencies in §3; where printed dims do not tile exactly, the mismatch is noted.

**Overall bounding box (derived):** ≈ **37.2 ft (E-W) × 47.9 ft (N-S)** outside-to-outside, i.e. 37'2" × 47'11" (derived).
Cross-check from pixels: the drawn outline is 2011 × 2671 px → at ≈ 54–56 px/ft (see §6) ≈ 36–37 ft × 48–49 ft. Consistent within ~3 %.

East-side notches (areas inside the bounding box but outside the flat) (derived):
- Notch A (east of Toilet 9, north of Foyer): x ≈ 29.75 → 37.2, y ≈ 6.75 → 12.25.
- Notch B (south-east, below the AC ledge and east of Toilet 14 / Dress 13): x ≈ 27.4 → 37.2, y ≈ 38.5 → 47.9. (The DUCT and AC LEDGE occupy x ≈ 27.4 → 37.2, y ≈ 35.25 → 38.5 and are outside the carpet envelope.)

| No. | Room | x0 (ft) | y0 (ft) | x1 (ft) | y1 (ft) | W × D used | Notes |
|---|---|---|---|---|---|---|---|
| 15 | BALCONY | 0.75 (derived) | 0.75 (derived) | 5.75 (derived) | 12.25 (derived) | 5'0" × 11'6" | |
| 7 | BEDROOM | 6.25 (derived) | 0.75 (derived) | 20.75 (derived) | 12.25 (derived) | 14'6" × 11'6" | |
| 8 | DRESS | 21.25 (derived) | 0.75 (derived) | 36.42 (derived) | 6.25 (derived) | 15'2" × 5'6" | east face = outer east wall |
| 9 | TOILET | 21.25 (derived) | 6.75 (derived) | 29.25 (derived) | 12.25 (derived) | 8'0" × 5'6" | chains exactly: 6.75 + 5.5 = 12.25 ✓ |
| 1 | FOYER | 27.42 (derived) | 12.75 (derived) | 36.42 (derived) | 17.75 (derived) | 9'0" × 5'0" | east face = outer east wall |
| 2 | LIVING | 6.25 (derived) | 12.75 (derived) | 26.92 (derived) | 24.25 (derived) | 20'8" × 11'6" | 26.92 + 0.5 wall = 27.42 = kitchen west face ✓ |
| 3 | BALCONY | 0.75 (derived) | 12.75 (derived) | 5.75 (derived) | 24.17 (derived) | 5'0" × 11'5" | |
| 5 | KITCHEN | 27.42 (derived) | 18.25 (derived) | 36.42 (derived) | 29.25 (derived) | 9'0" × 11'0" | |
| 4 | DINING | 14.92 (derived) | 17.75 (derived) | 26.92 (derived) | 29.25 (derived) | 12'0" × 11'6" | **UNCERTAIN** — open plan; the 12'0"×11'6" rectangle must overlap the Living band (table is drawn centred ≈ y 19–25). Placed flush to the kitchen wall line. See §5. |
| 6 | UTILITY | 27.92 (derived) | 29.75 (derived) | 36.42 (derived) | 34.75 (derived) | 8'6" × 5'0" | 36.42 − 8.5 = 27.92 = toilet-11 east wall line ✓ |
| 10 | BEDROOM | 0.75 (derived) | 24.67 (derived) | 13.75 (derived) | 35.17 (derived) | 13'0" × 10'6" | y0 = balcony-3 south + 0.5 wall |
| 11 | TOILET | 19.42 (derived) | 29.67 (derived) | 27.42 (derived) | 35.17 (derived) | 8'0" × 5'6" | east face shared with utility west wall |
| 12 | M. BEDROOM | 0.75 (derived) | 35.67 (derived) | 17.75 (derived) | 47.17 (derived) | 17'0" × 11'6" | south face = outer south wall |
| 14 | TOILET | 19.42 (derived) | 35.67 (derived) | 27.42 (derived) | 41.17 (derived) | 8'0" × 5'6" | |
| 13 | DRESS | 18.92 (derived) | 41.67 (derived) | 27.42 (derived) | 47.17 (derived) | 8'6" × 5'6" | 41.67 + 5.5 = 47.17 = M.Bed south ✓ |
| — | DUCT | 27.42 (derived) | 35.25 (derived) | 28.4 (estimated) | 38.5 (estimated) | not printed | size from pixels only |
| — | AC LEDGE | 28.4 (estimated) | 35.25 (derived) | 36.42 (derived) | 38.5 (estimated) | not printed | depth from pixels only |
| — | Passage (unnumbered) | 13.75 → 19.42 (derived) | 24.25 → 35.67 (derived) | | | not printed | between Bedroom 10 and toilets 11/14, leading to M. Bedroom door |

Tiling mismatches found while chaining (all flagged, none resolved by invention):
- Bedroom 10 east face (13.75) + 0.5 wall = 14.25, but Dining 12'0" measured back from the kitchen line gives 14.92 → **0.67 ft unexplained** (wardrobe depth or thicker wall; sheet silent).
- M. Bedroom east face (17.75) + 0.5 wall = 18.25, but Dress 13 (8'6") measured back from the toilet/kitchen line gives 18.92 → **0.67 ft unexplained**.
- Toilet 11 (5'6") placed flush to Bedroom-10 south line gives y 29.67–35.17; the toilet-11 north wall in pixels sits ≈ 1 ft further north (≈ 28.3). Minor.

---

## 5. Illegible / Uncertain

Every printed number in the legend and area tables was read at full resolution (crops of the 3720-px original) and is **legible**; no digit is in doubt. The uncertainties are all about geometry the sheet does not print:

| Item | Best reading / guess | Reason |
|---|---|---|
| Which legend figure is E-W vs N-S | As in §2 "Orientation (derived)" | Legend prints `W x D` without saying which axis; assigned from drawn proportions. |
| DINING (4) placement | 12'0" E-W between Bedroom-10 wall and kitchen wall; N-S band overlaps Living | Open-plan; a 12'0" × 11'6" rectangle cannot sit entirely south of the Living without overlapping Toilet 11. Treat the Living/Dining boundary as notional. |
| Wall thicknesses | 0.5 ft interior / 0.75 ft exterior (estimated) | Not printed; pixel wall widths ≈ 25–35 px ≈ 0.45–0.65 ft. |
| Door leaf/swing for Bedroom 7, Bedroom 10, Foyer entry, Kitchen→Dining | Openings identified; swings inferred or absent | No leaf drawn for Bedroom 7 and Bedroom 10 openings; entry-door leaf barely drawn (small hinge mark on south jamb). |
| Sliding vs hinged for balcony doors | Sliding (inferred) | Drawn as a continuous grey glazing line with no swing arc. |
| Toilet 9 east element | Window/ventilator onto Notch A (inferred) | Drawn as a light strip in the east wall; could be a louvre. |
| Ventilators on Toilets 11 and 14 east walls | Small ventilators (inferred) | Tiny grey marks only. |
| DUCT and AC LEDGE sizes | ≈ 1 ft × 3.3 ft and ≈ 8 ft × 3.3 ft (estimated) | No dimensions printed; from pixels only. |
| Unnumbered passage widths | ≈ 3–5 ft (estimated) | Not printed. |
| `(BLOCK - G, H, J, K, L, & M)` | Verbatim | Note the comma after `L` before `& M` is as printed. Block "I" is skipped on the sheet. |
| Filename vs title | File says `Type 3D`; sheet prints `3 BHK TYPE - D UNIT` | Same thing ("3 BHK, Type D"); flagging so nobody searches for a "Type 3D". |
| Area labels | `SUPER BUILT-UP AREA` and `CARPET AREA` only | No built-up (plinth) area and no RERA qualifier printed. |

---

## 6. Pixel reference

Image: `Floor Plan - Type 3D.jpeg`, **3720 × 5261 px**, portrait, near-white background (≈ RGB 248,247,245).

Measured outline of the flat (non-background pixels, scripted): **x 382 → 2393, y 720 → 3391** (2011 × 2671 px). The `ENTRY` arrow extends to x ≈ 2534 at y ≈ 1500 and is not part of the flat. Notch A east edge at y = 1200 is x ≈ 2024; below y ≈ 2801 the flat's east edge is x ≈ 1884.

Approximate scale (derived): 2011 px ÷ 37.2 ft ≈ **54 px/ft**; 2671 px ÷ 47.9 ft ≈ **56 px/ft**. Use ≈ 55 px/ft (≈ 4.6 px/inch) ± 3 %.

Room pixel boxes (eyeballed from the render at full resolution, ± ~30 px; walls included in the gaps):

| No. | Room | x0 | y0 | x1 | y1 |
|---|---|---|---|---|---|
| — | Flat outline (measured) | 382 | 720 | 2393 | 3391 |
| — | Notch A (outside) | 2024 | 1075 | 2393 | 1411 |
| — | Notch B (outside, SE) | 1884 | 2856 | 2393 | 3391 |
| 15 | BALCONY | 386 | 722 | 689 | 1394 |
| 7 | BEDROOM | 689 | 722 | 1512 | 1394 |
| 8 | DRESS | 1512 | 722 | 2393 | 1075 |
| 9 | TOILET | 1512 | 1075 | 2024 | 1411 |
| 1 | FOYER | 1882 | 1428 | 2393 | 1730 |
| 2 | LIVING | 689 | 1411 | 1882 | 2100 |
| 3 | BALCONY | 386 | 1411 | 689 | 2100 |
| 4 | DINING (open plan, table region) | 1193 | 1747 | 1882 | 2352 |
| 5 | KITCHEN | 1882 | 1730 | 2393 | 2369 |
| 6 | UTILITY | 1882 | 2369 | 2393 | 2654 |
| — | DUCT | 1882 | 2654 | 1932 | 2801 |
| — | AC LEDGE | 1932 | 2654 | 2393 | 2801 |
| 10 | BEDROOM | 386 | 2100 | 1193 | 2688 |
| 11 | TOILET | 1394 | 2318 | 1882 | 2705 |
| 12 | M. BEDROOM | 386 | 2705 | 1378 | 3391 |
| 14 | TOILET | 1394 | 2705 | 1882 | 3041 |
| 13 | DRESS | 1378 | 3041 | 1882 | 3391 |

Other sheet elements (px):

| Element | x0 | y0 | x1 | y1 |
|---|---|---|---|---|
| Title `3 BHK TYPE - D UNIT` | 420 | 386 | 1445 | 487 |
| `ENTRY` arrow + text | 2503 | 1495 | 2738 | 1562 |
| North arrow | 386 | 3730 | 504 | 3914 |
| Area tables (SBA + Carpet) | 386 | 4183 | 1445 | 4922 |
| `LEGEND` table | 2261 | 3679 | 3326 | 4922 |

Crops used for verification (not committed): `/tmp/aph_fp/legend.png`, `areas.png`, `north.png`, `plan_TL.png`, `plan_TR.png`, `plan_ML.png`, `plan_MR.png`.
