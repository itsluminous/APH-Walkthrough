# Reference Type 3D geometry vs. our flat-data.js — side-by-side comparison

Source: `spec/71-reference-type3d-raw.json` (the `PD` object literal mined verbatim from
`Pictures/sample-website/Walkthrough_files/index-CUZcRHrW.js`, the live aph-04.pages.dev bundle).
All reference numbers below are converted px→metres (÷69) → inches (×39.3701) and are
**wall-centerline-to-centerline rects** (the reference stores one box per wall segment, including
its own ~6-9" thickness; see §2). Our `flat-data.js` numbers are **inner floor-face polygons**.
A straight "ref rect width − our inner width" is therefore NOT the same thing as a
discrepancy — part of every difference is simply "includes one or two half-wall-thicknesses".
Each row below states the raw reference number next to our inner number and separately calls
out whether the gap looks like pure wall-thickness accounting or an actual disagreement.

## 0. Critical finding: suite naming is swapped, not the geometry

The reference's "Master Bedroom + Dress + Toilet" suite sits in the **NW corner** of the flat
(reference y 37–277, x 192–816) and its "Parents Bedroom + Dress + Toilet" suite sits in the
**SW corner** (reference y 540/772–1010, x 90–627). Centroid-matching every reference room
against our room polygons (no axis flip, no rotation — direct x↔x, y↔y) shows:

- reference **"Master Bedroom/Dress/Toilet"** (NW) ⟷ our **`gbd` (Guest Bedroom+Dress) / `toilet9`**
- reference **"Parents Bedroom/Dress/Toilet"** (SW) ⟷ our **`master` (Master Bedroom+Dress) / `toilet14`**

Both describe the same physical Type 3D unit; the live demo site simply uses "Master" for the
NW (guest, in our designer's own terminology) suite and "Parents" for the SW (master, in our
terminology) suite. This is a labeling choice on the reference's part, not a layout difference —
flagged here so nobody "fixes" `flat-data.js` room names to match the reference by mistake. The
rest of this document uses **our** room names and cross-references the reference by its own
label in parentheses.

## 1. Axis / orientation confirmation

Reference total footprint: x 77→830 px (429.6"), y 22→1024 px (571.7"). Ours: envelope
x 0→446", y 0→573.7". Within ~16" (plausible: reference rect is wall-centerline to
centerline including the full exterior wall thickness on both sides; ours is the outer
envelope at `x0,y0,x1,y1` in flat-data.js `meta.envelope`, also centerline-ish). No rotation
or mirroring is needed — reference sheet-x maps straight onto our x (east), reference
sheet-y (which runs down the page, screen convention) maps straight onto our y (south). This
matches our own compass note (architect sheet N = up) once reference-y is read as "distance
south from the N wall", exactly like ours.

## 2. Room dimensions (inner floor, W × D in inches)

| Room (ours) | Reference label | Ref rect (wall-CL, in) | Our inner (in) | Diff | Verdict |
|---|---|---|---|---|---|
| `foyer` | Foyer | 116.4 × 138.1 | 109.0 × 58.8 | W: 7.4 (≈2 half-walls, OK). **D: 79.3"** | **Reference Foyer rect spans foyer+a chunk of the corridor toward the entry (y 162–404 covers what we split into foyer 153–211.8 AND part of kitchen's north stub / the corridor). Not a true room-for-room match on depth** — treat ref Foyer D as not comparable; W matches well. |
| `kitchen` | Kitchen | 101.6 × 131.2 | 109.0 × 130.1 | W: −7.4 (ref smaller — opposite sign from foyer, i.e. NOT pure wall padding), D: 1.1 | D matches almost exactly (measured, high confidence). W gap (7.4") exceeds plain half-wall accounting both ways — see discrepancy #1 below. |
| `utility` | Utility | 101.6 × 55.3 | 102.0 × 60.0 | W: 0.4, D: 4.7 | W matches almost exactly. D gap 4.7" — see discrepancy #2. |
| `kids` | Kids Room | 156.9 × 125.5 | 164.5 × 125.2 | W: 7.6, D: 0.3 | D matches almost exactly. W gap ≈ one wall thickness (our W is `derived`, noted in flat-data.js as "+8.5\" vs legend" already) — consistent, not a new conflict. |
| `toilet9` | Master Toilet | 96.4 × 65.6 | 96.0 × 66.0 | 0.4 / 0.4 | Matches closely. |
| `toilet11` | Common Toilet | 95.9 × 65.6 | 96.0 × 65.4 | 0.1 / 0.2 | Matches closely. |
| `toilet14` | Parents Toilet | 95.9 × 64.5 | 96.0 × 66.0 | 0.1 / 1.5 | Matches closely. |
| `passage` | Passage | 47.4 × 139.8 | 47.5 × 71.4 | W: 0.1, **D: 68.4"** | W matches exactly. D mismatch is structural: reference's one "Passage" rect (y 527–772) spans what we split into `passage` (349.3–420.7) **plus** the full depth alongside `kids`/`toilet11`/`master` doors — the reference evidently models one long corridor strip the full depth of the kids+bath+master block, not just our short jog-to-jog passage. See discrepancy #3. |
| `gbd` | Master Bedroom + Master Dress | 175.2×136.9 + 180.9×64.5 (two rects) | single L-shape, bedroom 174×136.5ish + dress 182×65.5ish by our notes | ~1-2" | Matches well once split the same way. |
| `master` | Parents Room + Parents Dress | 203.7×135.8 + 102.7×64.5 | master bbox 320×138 (bedroom part ~218×138 per our notes) + dress ~180×64.5 | Bedroom-portion W: reference 203.7 vs our derived 218 → **14.3" gap**, already flagged in our own `master` room note ("legend 17'0"=204 ... sheet pixels give ~220") | **Reference's 203.7" lines up almost exactly with the architect brochure legend (204")**, not with our `derived` 218" pixel-measurement. See discrepancy #4. |
| `living`+`dining` (combined) | Living + Dining | 151.8×142.6 + 109.0×210.0 | L-shape: N wall 247.0, west part 104.5×136.5, east part 142.5×196.3 | Living W 151.8 vs our west-part-ish ~104.5/142.5 depending which edge; Dining D 210.0 vs our east-part D 196.3 → **13.7" gap** | See discrepancy #5. |
| `balcony15` | Master Balcony | 59.3 × 136.9 | 60 × 138 (legend 5'0"×11'6") | 0.7 / 1.1 | Matches closely. |
| `balcony3` | Living Balcony | 59.3 × 135.8 | 60 × 136.5 | 0.7 / 0.7 | Matches closely. |

## 3. Walls, thickness

Reference wall thickness samples (centerline rect's short side): exterior walls 8.0–8.6"
(ours: `WALL_EXT = 9`, estimated), interior walls 5.7–7.4", clustering around 6.3–6.8" (ours:
`WALL_INT = 6`, estimated). **Good corroboration of our estimated wall thicknesses** — the
reference's independently-authored plan lands within ~1" of our guess on both counts, which is
reassuring given ours was flagged `estimated` (no printed wall thickness on the source sheets).

## 4. Doors / openings — full table (reference, converted)

| Ref wall rect (px) | Between | Kind | Width (in) | Hinge | Swing | Sill/Head | Our equivalent opening |
|---|---|---|---|---|---|---|---|
| [499,150,830,162] | Master Dress ↔ Master Toilet/Foyer corridor | door | 28.0 | end | 1 | — | `op_toilet9_door` (30.0") — close |
| [77,277,830,289] | NW suite ↔ Living/Dining/Foyer block | door | 33.1 | end | −1 | — | `op_gbd_door` (36.0") — reasonably close |
| [447,634,816,645] | Dining/Kitchen ↔ Common Toilet/Utility | door (upvc) + window | 33.1 door / 36.5 window | start / — | 1 / — | window sill 1.1 m = 43.3" | `op_kitchen_utility_door` (34.6") + `op_kitchen_window` (40.0", sill 44") — both close |
| [638,742,830,752] | Utility ↔ Kitchen | **open** (no door) | 69.6 | — | — | — | `op_kitchen_entry` is an `opening` type too (77.0") — consistent kind, width gap noted |
| [90,760,447,772] | Kids/Passage ↔ Parents(=our master) Room | door | 32.5 | end | 1 | — | `op_master_door` (36.0") — close |
| [447,885,627,897] | Parents Toilet ↔ Parents Dress | door | 30.2 | end | −1 | — | `op_toilet14_door` (30.0") — matches almost exactly |
| [181,37,192,277] | Master Bedroom ↔ Master Balcony | slider | 94.7 | — | — | head 2.1336 m = 84.0" | `op_balcony15_slider` (72.0") — **22.7" gap, see discrepancy below** |
| [181,289,192,527] | Living ↔ Living Balcony | slider | 93.6 | — | — | head 84.0" | `op_balcony3_slider` (72.0") — same 21.6" gap pattern |
| [77,540,90,1010] | Kids+Parents block ↔ outside (W wall) | 2× window | 71.3, 94.1 | — | — | — | `op_kids_window` (72.0") + `op_master_window` (72.0") — kids matches, master's reference window (94.1") is notably wider |
| [679,162,690,277] | Master(=our guest) Toilet ↔ outside notch | vent | 21.1 | — | — | — | `op_toilet9_vent` (24.0") — close |
| [816,289,830,742] | Foyer/Kitchen/Utility ↔ outside (E wall) | **entry** | 37.7 | start | −1 | — | `op_main_door` (39.4") — close |
| [365,540,376,760] | Kids Room ↔ Passage | door | 32.0 | start | −1 | — | `op_kids_door` (34.8") — close |
| [447,645,459,885] | Common+Parents Toilet ↔ Passage | door | 26.8 | start | 1 | — | `op_toilet11_door` (30.0") — close |
| [627,645,638,1010] | Toilets/Dress ↔ Utility/Kitchen block | 2× vent | 24.0 (sill 1.1m/43.3", head 2m/78.7"), 20.0 | — | — | — | `op_toilet11_vent` (24", sill 72") + `op_toilet14_vent` (20", sill 60") — widths match, sills differ |

## 5. Top 5 discrepancies > 3" — judgement

1. **Kitchen width: 101.6" (ref) vs 109.0" (ours), 7.4" gap, opposite sign to the foyer's wall-padding gap.**
   Ours is `measured` provenance (`kitchen_6/7/8` printed dims, cross-checked against the shared
   E wall with the 109"-foyer). **Ours is more credible** — it is a direct site measurement
   with an internal consistency check (shared wall with foyer), while the reference number is
   reverse-engineered pixel geometry from a bundle with no stated measurement source.

2. **Utility depth: 55.3" (ref) vs 60.0" (ours), 4.7" gap.** Ours is `brochure` (8'6"×5'0" legend
   = 60"×102"). The reference's 55.3" doesn't match any printed legend figure either. **Ours is
   more credible** (traceable to a printed architect dimension); the reference gap likely comes
   from where exactly its wall-centerline rect was drawn relative to the AC-ledge/exterior wall.

3. **Passage depth: 71.4" (ours) vs 139.8" (ref), ~68" gap — a modeling-granularity difference,
   not a factual disagreement.** The reference uses one long "Passage" rect for the whole
   corridor run past kids/common-toilet/master-door; we split the same physical run into a
   `passage` room polygon (the jog-to-jog chokepoint only) plus separate wall-adjacent floor
   that's folded into `kids`/`master`/`toilet11`'s own polygons. **Neither is wrong** — this is
   two different ways of carving up the same corridor, not a dimension conflict. No action
   needed; flagged so a reviewer doesn't mistake it for a 68" error.

4. **Master bedroom portion width: 218" (ours, `derived`) vs 204" (our own brochure legend) vs
   203.7" (reference).** The reference's figure lines up with the architect brochure legend to
   within 0.3", while our own `derived` figure (pixel-measured off the architect sheet, already
   flagged in `flat-data.js`'s own room note as "+14\", sheet pixels give ~220") is the outlier.
   **The brochure legend (and by extension the reference) is more credible here** — a second,
   independently-built pixel extraction converging on the same 204"-ish number as the printed
   legend is good evidence our own sheet-pixel reading overshot. This is a candidate to revisit
   in `flat-data.js`, but per instructions **flat-data.js is not edited in this stage** — flagging
   for the next stage that owns room geometry.

5. **Balcony slider width: ~94" (ref, both balconies) vs 72" (ours, both balconies), ~22" gap.**
   Ours is `inferred` from model-flat photos ("2-panel slider ≈1800-2000mm" — i.e. ours already
   anticipated it might run up to ~79", still short of the reference's 94.7"/93.6"). The
   reference width is suspiciously close to the full balcony-wall-minus-jamb-allowance span
   (balcony inner W ≈ 59-60", wall-to-wall opening ~95" doesn't fit inside a 60"-wide balcony
   wall run at all when that wall is the *shared* long wall, not the end wall) — **this looks
   like the reference measured the slider along the long axis of a balcony that's physically
   perpendicular to how we modeled it, i.e. likely a reference-side rect-orientation artifact**,
   not a more-credible real-world measurement. Recommend keeping our 72" `inferred` figure (it's
   at least physically consistent with the balcony's own 136.9" long dimension) but note the
   mismatch for anyone revisiting balcony glazing.

## 6. What to do with this

Per the task instructions, `flat-data.js` is **not edited** in this stage. Discrepancies #4
and #5 are flagged for whichever later stage owns room-geometry edits; #1/#2 confirm our
existing numbers are more credible and need no change; #3 is a non-issue (modeling choice, not
a factual gap).
