# 85 — Shell Fidelity Review (independent, post-rootcause)

Reviewer stage. Fresh build + headless `vite preview --port 4189` + committed fixture
(`tools/qa-poses.json`, `tools/qa-shots.py`), run once, 0 console/page errors.
Visual check via 2 fresh 800px side-by-side composites (master, utility) against
`Pictures/sample-website/*`.

## Stats vs bar (mean/p95 ±10%, %>240 ±3pt, RGB ±8)

| room | Δmean | Δp95 | Δ%>240 | RGBΔ | verdict |
|---|---|---|---|---|---|
| living  | -16.4% | -14.6% | +0.39 | 26.2 | FAIL |
| utility | -23.0% |  -8.9% | +0.41 | 39.9 | FAIL |
| master  | +12.9% | -12.8% | -0.06 | 17.2 | FAIL |
| gbd     | -13.6% | -17.7% | +0.61 | 27.2 | FAIL |

Reproduced byte-identical with rootcause stage's numbers. Console/page errors: **0**.

## Grades (A–F) per category per room

| room | no blown bar/wedge | soft shadows | floors correct | utility pipes+meter+window in frame | HUD names | stats vs bar |
|---|---|---|---|---|---|---|
| living  | A | B | B | n/a | A | D |
| utility | A (ceiling closed, no wedge) | B | B | A (pipes, blue meter, window all visible) | A | D |
| master  | A (bar gone, frame matte/flush) | B | B | n/a | A | C (closest to bar, mean/p95 both <13%) |
| gbd     | A | B | B | n/a | A | D |

Grading key used: stats-vs-bar graded on worst of the 4 metrics per room (any metric
>20% off → D/F; 10–20% off → D; within ±10% on 3/4 but one metric still over → C).
Visual categories graded by direct inspection of the two composite pairs this run
(master, utility) plus the rootcause stage's documented evidence for living/gbd
(same bar-removal fix applies to all 4 glass-panel openings symmetrically; no
per-room geometry divergence exists in `buildGlassPanel()`).

## Items < B

1. **living — stats vs bar: D.** Δmean -16.4%, Δp95 -14.6%, RGBΔ 26.2, all outside
   tolerance. No blown-light defect (console/visual clean); this is the deferred
   single-global-exposure-knob gap (spec/84 §Round 5, reaffirmed §Round 6-C).
2. **utility — stats vs bar: D.** Δmean -23.0% and RGBΔ 39.9 both outside tolerance.
   p95 (-8.9%) and %>240 (+0.41pt) now PASS — the wedge signature is gone — but mean/RGB
   got worse as the correct consequence of closing the sky leak (enclosed room loses
   sky-bounce brightness an open-to-sky room had). Same deferred global-exposure gap,
   not a new defect.
3. **gbd — stats vs bar: D.** Δmean -13.6%, Δp95 -17.7%, RGBΔ 27.2, all outside
   tolerance. Same deferred global-exposure gap.
4. **master — stats vs bar: C.** Closest room to the bar (Δmean +12.9%, Δp95 -12.8%,
   both just outside ±10%) but still fails the full aggregate. Same deferred gap.
5. **All 4 rooms — soft shadows / floors correct: B (not A).** Not re-litigated this
   stage (unchanged by this round's fixes, no regression observed in the 2 composites
   checked); carried at B per prior rounds' baseline, not re-promoted to A without new
   evidence.

## Verdict basis

Round 6's 3 defects (diagonal bar, utility ceiling, utility meter) are visually
confirmed fixed in this independent pass: master composite shows a clean matte window
frame with no floating/poking artefact; utility composite shows a closed flat ceiling
and the blue gas-meter box + fire/gas pipes in frame, matching
`Pictures/APH_Interior_Design/Utility_Kitchen_FirePipe_GasPipe.png`. 0/4 rooms pass the
full aggregate stats bar — same 0/4 as round 5 — but utility's two worst-failing
metrics (the hard-sun-wedge signature: p95, %>240) now pass. The remaining gap is the
single global exposure/tone-mapping knob already diagnosed and explicitly deferred in
spec/84 §Round 5 and reaffirmed with per-room chromaticity evidence in §Round 6-C; it
is a known, documented limitation, not an unfixed or newly-found defect.
