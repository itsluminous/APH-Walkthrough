// flat-data.js — canonical data model for Adarsh Park Heights 3 BHK Type D (user's flat, designer layout).
// Units: INCHES. Origin = outer NW corner of the flat. x → east, y → south, z → up.
// Provenance values: 'measured' (designer site dims printed on screenshots), 'brochure' (architect legend ft-in),
// 'derived' (arithmetic from measured/brochure), 'inferred' (model-flat photos / visual), 'estimated' (pixels only).
// Full schema + conflict log: spec/50-data-model-notes.md
import { FURNITURE_RAW } from './flat-furniture.js';

export const PROVENANCE = ['measured', 'brochure', 'derived', 'inferred', 'estimated'];

const WALL_INT = 6;   // estimated (sheet prints no wall thickness; pixel widths 0.45–0.65 ft)
const WALL_EXT = 9;   // estimated

const meta = {
  name: 'Adarsh Park Heights — 3 BHK Type D (Block G/H/J/K/L/M)',
  units: 'inches; x east, y south, z up; origin = outer NW corner of the flat',
  areas: {
    superBuiltUpSqft: 1860, superBuiltUpSqm: 172.8, carpetSqft: 1289, carpetSqm: 119.72,
    provenance: 'brochure',
  },
  ceilingHeight: { value: 114.5, provenance: 'derived', note: 'wardrobe 84.0 + loft 30.5 = kitchen tall unit 85.1 + loft 29.4 = 114.5; lofts meet the ceiling' },
  falseCeiling: { value: 109.5, provenance: 'derived', note: 'living and foyer: TV wall stack 8.0 + 12.0 + 59.0 + shelf 1.4 + 12.7 + shelf 1.4 + 15.0' },
  doorHeight: { value: 84.0, provenance: 'measured', note: 'kitchen_8 prints 84.0" entry opening height' },
  wallThickness: { interior: WALL_INT, exterior: WALL_EXT, provenance: 'estimated' },
  envelope: { x0: 0, y0: 0, x1: 440, y1: 573.7, provenance: 'derived' },
  rotationConvention: 'rotation = yaw in degrees of the item FRONT: 0 faces south (+y), 90 faces west (-x), 180 faces north (-y), 270 faces east (+x). x,y = footprint centre; w = width as seen from the front; d = depth back→front; elevation = z of the item bottom.',
  compass: 'architect sheet N = up. Designer living plan: W top / N right / E bottom / S left. master_bedroom_6: S top.',
};

// ---------------------------------------------------------------- rooms
// polygon = inner floor outline (inner wall faces), clockwise from NW.
const rooms = [
  { id: 'balcony15', name: 'Balcony (guest)', archLabel: '15 BALCONY', provenance: 'brochure',
    polygon: [[9, 9], [69, 9], [69, 147], [9, 147]], floorFinish: 'brown-grey stone tile (render)',
    openToSky: false, ceilingFinish: 'slab of the balcony above',
    notes: "5'0\" × 11'6\" legend. West of guest bedroom. Ceiling: slab of the floor above (inferred; the model flat is a single-storey mock-up, so its open sky does not apply)." },
  { id: 'gbd', name: 'Guest bedroom + dress (GBD)', archLabel: '7 BEDROOM + 8 DRESS', provenance: 'brochure',
    polygon: [[75, 9], [431, 9], [431, 75], [249, 75], [249, 147], [75, 147]],
    floorFinish: 'light grey large-format tile, white skirting (designer visual)',
    ceilingFinish: 'flat plaster',
    notes: "Bedroom 7 14'6\"×11'6\" open to Dress 8 15'2\"×5'6\" (no wall at north half). Dress 8 = 182\" (15'2\") to the outer E wall (431). Wardrobe 160.3\" on N wall + 42.2\" return on E wall require ≥206\" of N wall: available 356\"." },
  { id: 'toilet9', name: 'Guest bathroom', archLabel: '9 TOILET', provenance: 'brochure',
    polygon: [[255, 81], [351, 81], [351, 147], [255, 147]], floorFinish: 'dark grey tile; white marble-look walls',
    ceilingFinish: 'flat plaster',
    notes: "8'0\"×5'6\". SE notch of the guest suite; door in N wall from Dress 8; ventilator on E wall onto notch A." },
  { id: 'foyer', name: 'Foyer', archLabel: '1 FOYER', provenance: 'measured',
    polygon: [[322, 153], [431, 153], [431, 211.8], [322, 211.8]], floorFinish: 'grey tile ~24" (designer visual)',
    ceilingFinish: 'false ceiling with cove, LED',
    notes: 'Designer 109.0" (E–W, long axis) × 58.8" (N–S); legend 9\'0"×5\'0". Main door on E wall. W end opens into living at x=322, the line the designer measures both from. ceilingFinish: spec/10 describes the foyer cove/LED explicitly ("Ceiling: grey/dark false ceiling with cream cove and yellow cove light").' },
  { id: 'living', name: 'Living / Dining', archLabel: '2 LIVING + 4 DINING', provenance: 'measured',
    polygon: [[75, 153], [322, 153], [322, 349.3], [179.5, 349.3], [179.5, 289.5], [75, 289.5]],
    floorFinish: 'grey large-format tile (designer visual)',
    ceilingFinish: 'false ceiling with cove, LED',
    notes: 'L-shape per living_dining_2: N wall 247.0; west part 104.5 (E–W) × 136.5 (N–S); east part 142.5 × 196.3; jog 59.8. Legend living 20\'8"×11\'6" (=248×138) matches within 1.5".' },
  { id: 'balcony3', name: 'Balcony (living)', archLabel: '3 BALCONY', provenance: 'derived',
    polygon: [[9, 153], [69, 153], [69, 289.5], [9, 289.5]], floorFinish: 'brown-grey stone tile (render)',
    openToSky: false, ceilingFinish: 'slab of the balcony above',
    notes: "Legend 5'0\"×11'5\" (137). N–S set to 136.5 to align with the measured living west part; 0.5\" shorter than legend." },
  { id: 'kitchen', name: 'Kitchen', archLabel: '5 KITCHEN', provenance: 'measured',
    polygon: [[330.1, 217.8], [431, 217.8], [431, 347.9], [330.1, 347.9]], floorFinish: 'grey large tiles (designer visual)',
    ceilingFinish: 'flat plaster',
    notes: 'N–S 130.1 = hob-wall counter wall-to-corner (kitchen_6/7/8); legend 11\'0"=132. E–W 100.9 derived: the 109" foyer line less the 8.1" W wall; brochure says 9\'0"=108, but the designer\'s units only fit 100.9. U counter: hob E wall, sink S wall, fridge/tall unit N wall, entry on W wall. ceilingFinish: spec/40 (06.Kitchen photo) states "no false ceiling in the kitchen".' },
  { id: 'utility', name: 'Utility', archLabel: '6 UTILITY', provenance: 'brochure',
    polygon: [[329, 353.9], [431, 353.9], [431, 413.9], [329, 413.9]], floorFinish: 'dark grey anti-skid tile',
    openToSky: false, ceilingFinish: 'flat plaster (see spec/50 round-6 ambiguity resolution)',
    notes: "8'6\"×5'0\". Door + kitchen window on N wall; exterior sliding window on S wall over AC ledge; gas-meter end wall = E. openToSky flipped to false this round: Utility_Kitchen_FirePipe_GasPipe.png (the reference photo for this exact room) shows a plain flat ceiling overhead (soft, even, continuous — no sky/parapet visible), ruling out the task brief's generic 'open to sky' framing for THIS flat's utility specifically. The S wall's own openings (op_utility_slider, glazed, and op_utility_cable_shutter, a solid white shutter) match the reference's closed sliding window exactly; no parapet/geometry change was needed since the room's walls+openings were already modeled as a normal enclosed room, only the ceiling-generation flag was wrong. Previous 'true' value traced to a model-flat ventilator photo (spec/40) that is not this room; superseded by this room's own reference photo, which is strictly stronger evidence. See spec/50 for the full ambiguity note this supersedes." },
  { id: 'kids', name: 'Kids bedroom', archLabel: '10 BEDROOM', provenance: 'derived',
    polygon: [[9, 295.5], [173.5, 295.5], [173.5, 420.7], [9, 420.7]], floorFinish: 'grey tile (designer visual)',
    ceilingFinish: 'flat plaster',
    notes: 'N–S 125.2 = door+nook+wardrobe wall (kids_bedroom_2/5); legend 10\'6"=126. E–W 164.5 derived: E wall inner face = living jog x 179.5 − 6; legend 13\'0"=156 (+8.5", pixel box of sheet supports ~179.5 incl. wall). N wall = living TV wall.' },
  { id: 'toilet11', name: 'Common bathroom', archLabel: '11 TOILET', provenance: 'derived',
    polygon: [[227, 355.3], [323, 355.3], [323, 420.7], [227, 420.7]], floorFinish: 'dark grey tile; white marble-look walls',
    ceilingFinish: 'flat plaster',
    notes: "8'0\"×5'6\" legend; N–S 65.4 derived (N face = dining S inner 349.3 + 6; S face aligned with kids S wall 420.7). Door W wall N end from passage." },
  { id: 'passage', name: 'Passage', archLabel: '— (unnumbered)', provenance: 'derived',
    polygon: [[179.5, 349.3], [221, 349.3], [221, 420.7], [179.5, 420.7]], floorFinish: 'grey tile',
    ceilingFinish: 'flat plaster',
    notes: 'Width 41.5 derived (jog wall 179.5 to toilet-11 W wall 221). Architect estimated 3–5 ft. Arched tan wall "PAINT FROM CLIENT END" is the dining S wall east of this opening.' },
  { id: 'master', name: 'Master bedroom + dress', archLabel: '12 M. BEDROOM + 13 DRESS', provenance: 'derived',
    polygon: [[9, 426.7], [221, 426.7], [221, 498.7], [323, 498.7], [323, 564.7], [9, 564.7]],
    floorFinish: 'dark walnut wood-look plank, oak-tone skirting (designer + model flat)',
    ceilingFinish: 'flat plaster',
    notes: 'N–S 138 = legend 11\'6". E–W 212 derived (E face = Dress-13 W line 221 from east chain); legend 17\'0"=204 (+8", sheet pixels give ~220). Dress 13 8\'6"×5\'6" open to bedroom. Wardrobe S wall, return E wall of Dress 13, window W wall, door N wall E end.' },
  { id: 'toilet14', name: 'Master bathroom', archLabel: '14 TOILET', provenance: 'brochure',
    polygon: [[227, 426.7], [323, 426.7], [323, 492.7], [227, 492.7]], floorFinish: 'dark grey tile; white marble-look basin wall',
    ceilingFinish: 'flat plaster',
    notes: "8'0\"×5'6\". NE notch of master suite; door in S wall at E end (from Dress 13); DUCT outside its E wall N part." },
  { id: 'duct', name: 'Duct (outside)', archLabel: 'DUCT', provenance: 'estimated',
    polygon: [[332, 423], [344, 423], [344, 462], [332, 462]], floorFinish: 'n/a', exterior: true,
    notes: 'Size from sheet pixels only (~1 ft × 3.3 ft).' },
  { id: 'acledge', name: 'AC ledge (outside)', archLabel: 'AC LEDGE', provenance: 'estimated',
    polygon: [[344, 423], [431, 423], [431, 462], [344, 462]], floorFinish: 'n/a', exterior: true,
    notes: 'Depth from sheet pixels only (~3.3 ft).' },
];

// ---------------------------------------------------------------- openings
// x,y = centre of the opening on the wall centre-line; axis = direction the opening runs along ('x' or 'y').
// hinge = compass side of the hinge jamb; swingInto = room the leaf swings into. sill = z of bottom.
const openings = [
  { id: 'op_main_door', type: 'door', rooms: ['foyer', 'outside'], axis: 'y', x: 435.5, y: 174.5, width: 39.4, height: 84, sill: 0, hinge: 'N', swingInto: 'foyer', leaf: { type: 'single', thickness: 1.5, hinge: 'N', swing: 'foyer' }, provenance: 'inferred', notes: 'E wall of foyer, N end, hinged N. foyer4 (top view), foyer1 and the architect plan all put the leaf N of the bench. Width ~1000 mm from model-flat photo 01.' },
  { id: 'op_foyer_living', type: 'opening', rooms: ['foyer', 'living'], axis: 'y', x: 322, y: 182.4, width: 58.8, height: 114.5, sill: 0, leaf: { type: 'none', thickness: 0 }, provenance: 'measured', notes: 'Full foyer width and height: ceiling runs through (model-flat photo 01, foyer1).' },
  { id: 'op_kitchen_entry', type: 'opening', rooms: ['kitchen', 'living'], axis: 'y', x: 326.05, y: 286.9, width: 77.0, height: 84.0, sill: 0, leaf: { type: 'none', thickness: 0 }, provenance: 'derived', notes: 'Kitchen W wall between N stub 30.6 (= pooja back / fridge recess) and S stub 23.7 (breakfast-counter stub, kitchen_5). Height 84.0 printed (kitchen_8). Model flat: 1800–2000 mm.' },
  { id: 'op_kitchen_utility_door', type: 'door', rooms: ['kitchen', 'utility'], axis: 'x', x: 348.5, y: 350.9, width: 34.6, height: 84, sill: 0, hinge: 'W', swingInto: 'utility', leaf: { type: 'single', thickness: 1.5, hinge: 'W', swing: 'utility' }, provenance: 'derived', notes: 'S wall W end; the 63.8 sink counter ends at x=367.2, the door frame starts there (kitchen_3).' },
  { id: 'op_kitchen_window', type: 'window', rooms: ['kitchen', 'utility'], axis: 'x', x: 393, y: 350.9, width: 38, height: 38, sill: 44.5, leaf: { type: 'none', thickness: 1.5 }, provenance: 'measured', notes: 'Scaled off kitchen_3 against the printed 63.8 counter run: x 374-412, head level with the door.' },
  { id: 'op_gbd_door', type: 'door', rooms: ['gbd', 'living'], axis: 'x', x: 231, y: 150, width: 34, height: 84, sill: 0, hinge: 'E', swingInto: 'gbd', leaf: { type: 'single', thickness: 1.5, hinge: 'E', swing: 'gbd' }, provenance: 'inferred', notes: 'S wall, tight against the guest-bathroom wall, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); guest_bedroom_6.' },
  { id: 'op_toilet9_door', type: 'door', rooms: ['toilet9', 'gbd'], axis: 'x', x: 298, y: 78, width: 29, height: 84, sill: 0, hinge: 'E', swingInto: 'toilet9', leaf: { type: 'single', thickness: 1.5, hinge: 'E', swing: 'toilet9' }, provenance: 'inferred', notes: 'N wall between vanity and glass partition, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); guest_bedroom_3.' },
  { id: 'op_toilet9_vent', type: 'window', rooms: ['toilet9', 'outside'], axis: 'y', x: 355.5, y: 96, width: 22, height: 30, sill: 54, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'E wall, N part (guest_bedroom_3, reference geometry).' },
  { id: 'op_balcony15_slider', type: 'sliding', rooms: ['gbd', 'balcony15'], axis: 'y', x: 72, y: 78, width: 95, height: 84, sill: 0, leaf: { type: 'sliding2', thickness: 1.5 }, provenance: 'inferred', notes: 'Full-height 2-panel slider; plan scales to 95 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).' },
  { id: 'op_balcony3_slider', type: 'sliding', rooms: ['living', 'balcony3'], axis: 'y', x: 72, y: 221.3, width: 94, height: 84, sill: 0, leaf: { type: 'sliding2', thickness: 1.5 }, provenance: 'inferred', notes: 'Full-height 2-panel slider; plan scales to 94 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).' },
  { id: 'op_kids_door', type: 'door', rooms: ['kids', 'living'], axis: 'y', x: 176.5, y: 312.9, width: 34.8, height: 84, sill: 0, hinge: 'N', swingInto: 'kids', leaf: { type: 'single', thickness: 1.5, hinge: 'N', swing: 'kids' }, provenance: 'derived', notes: 'E wall N end: 125.2 − 30.4 nook − 60.0 wardrobe = 34.8 (incl. frame). Architect: NE corner.' },
  { id: 'op_kids_window', type: 'window', rooms: ['kids', 'outside'], axis: 'y', x: 4.5, y: 359, width: 71, height: 53, sill: 30, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'W exterior wall, centred (kids_bedroom_3); size from model flat ≈1800×1200, sill 900–1000.' },
  { id: 'op_toilet11_door', type: 'door', rooms: ['toilet11', 'passage'], axis: 'y', x: 224, y: 372, width: 30, height: 84, sill: 0, hinge: 'N', swingInto: 'toilet11', leaf: { type: 'single', thickness: 1.5, hinge: 'N', swing: 'toilet11' }, provenance: 'inferred', notes: 'W wall N end, hinged NW (architect; common_bathroom_3 door on short wall).' },
  { id: 'op_toilet11_vent', type: 'window', rooms: ['toilet11', 'utility'], axis: 'y', x: 326, y: 397, width: 24, height: 34, sill: 46, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'Louvered ventilator between common bath and utility (architect marks; utility_1 left wall).' },
  { id: 'op_master_door', type: 'door', rooms: ['master', 'passage'], axis: 'x', x: 199.5, y: 423.7, width: 36, height: 84, sill: 0, hinge: 'E', swingInto: 'master', leaf: { type: 'single', thickness: 1.5, hinge: 'E', swing: 'master' }, provenance: 'inferred', notes: 'N wall E end, hinged E, swings S (architect + master_bedroom_6).' },
  { id: 'op_master_window', type: 'window', rooms: ['master', 'outside'], axis: 'y', x: 4.5, y: 496, width: 94, height: 53, sill: 30, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'W exterior wall; plan scales to 94 wide (cross-checked against the architect plan pixels and spec/71 reference geometry).' },
  { id: 'op_toilet14_door', type: 'door', rooms: ['toilet14', 'master'], axis: 'x', x: 264, y: 495.7, width: 30, height: 84, sill: 0, hinge: 'E', swingInto: 'toilet14', leaf: { type: 'single', thickness: 1.5, hinge: 'E', swing: 'toilet14' }, provenance: 'inferred', notes: 'S wall beside the vanity, hinged E (cross-checked against the architect plan pixels and spec/71 reference geometry); master_bedroom_1/3.' },
  { id: 'op_toilet14_vent', type: 'window', rooms: ['toilet14', 'outside'], axis: 'y', x: 327.5, y: 481, width: 20, height: 30, sill: 54, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'E wall S part (architect ventilator marks).' },
  { id: 'op_utility_slider', type: 'sliding', rooms: ['utility', 'outside'], axis: 'x', x: 391, y: 418.4, width: 66, height: 48, sill: 42, leaf: { type: 'sliding2', thickness: 1.5 }, provenance: 'inferred', notes: 'Large 2-pane window, scaled off utility_4.' },
  { id: 'op_utility_cable_shutter', type: 'shutter', rooms: ['utility', 'outside'], axis: 'x', x: 340.8, y: 418.4, width: 21.6, height: 30, sill: 54, leaf: { type: 'none', thickness: 1.5 }, provenance: 'inferred', notes: 'Solid white hinged shutter for cable management, not a window (owner). Scaled off utility_7: about 6 in from the big window, up to the W corner, handle on the window side. Recess behind it is not drawn: inferred.' },
  { id: 'op_passage_dining', type: 'opening', rooms: ['living', 'passage'], axis: 'x', x: 200.25, y: 349.3, width: 41.5, height: 114.5, sill: 0, leaf: { type: 'none', thickness: 0 }, provenance: 'derived', notes: 'Dining S edge opens into the passage at full height (living_dining_12, model-flat photos 03/04).' },
];

// ---------------------------------------------------------------- walls (generated from room polygons)
function pointInPoly(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function roomAt(px, py) {
  return rooms.find(r => !r.exterior && pointInPoly(px, py, r.polygon));
}
function buildWalls() {
  const xs = new Set(), ys = new Set();
  rooms.forEach(r => r.polygon.forEach(([x, y]) => { xs.add(x); ys.add(y); }));
  const bx = [...xs].sort((a, b) => a - b), by = [...ys].sort((a, b) => a - b);
  const out = new Map();
  for (const r of rooms) {
    if (r.exterior) continue;
    const p = r.polygon, n = p.length;
    for (let i = 0; i < n; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[(i + 1) % n];
      const horizontal = y0 === y1;
      // outward normal for a clockwise polygon in screen coords (y down): edge dir rotated
      const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0);
      const nx = dy, ny = -dx; // outward for clockwise polygon in (x east, y south) coords
      const brks = (horizontal ? bx : by).filter(v => v > Math.min(x0, x1, y0, y1) && v < Math.max(horizontal ? x1 : y1, horizontal ? x0 : y0));
      const lo = horizontal ? Math.min(x0, x1) : Math.min(y0, y1);
      const hi = horizontal ? Math.max(x0, x1) : Math.max(y0, y1);
      const cuts = [lo, ...brks.filter(v => v > lo && v < hi), hi];
      let segs = [];
      for (let k = 0; k < cuts.length - 1; k++) {
        const a = cuts[k], b = cuts[k + 1], mid = (a + b) / 2;
        const probe = (t) => (horizontal ? roomAt(mid, y0 + ny * t) : roomAt(x0 + nx * t, mid));
        if (probe(0.05)) continue; // rooms open into each other here
        let other = null, gap = WALL_EXT;
        for (let i = 1; i < WALL_EXT * 10 && !other; i++) { other = probe(i / 10 + 0.05); if (other) gap = i / 10; }
        const exterior = !other;
        const last = segs[segs.length - 1];
        if (last && last.b === a && last.exterior === exterior && (last.other?.id === other?.id)) last.b = b;
        else segs.push({ a, b, exterior, other, gap });
      }
      for (const s of segs) {
        const t = s.gap;
        let rx0, ry0, rx1, ry1;
        if (horizontal) { rx0 = s.a; rx1 = s.b; ry0 = ny > 0 ? y0 : y0 - t; ry1 = ny > 0 ? y0 + t : y0; }
        else { ry0 = s.a; ry1 = s.b; rx0 = nx > 0 ? x0 : x0 - t; rx1 = nx > 0 ? x0 + t : x0; }
        const key = [rx0, ry0, rx1, ry1].map(v => v.toFixed(1)).join(',');
        const roomsHere = [r.id, s.other?.id].filter(Boolean);
        // exteriorFace: compass direction the OUTWARD normal (nx,ny) points, in this x-east/y-south
        // axis system (not derivable from x0/x1/y0/y1 alone once wall is inflated to a thickness
        // rectangle, since nx/ny is the only record of which side was "outside"). Only meaningful
        // for an exterior wall; interior walls carry no exteriorFace (there is no outside to face).
        let exteriorFace;
        if (s.exterior) {
          if (nx > 0) exteriorFace = 'E'; else if (nx < 0) exteriorFace = 'W';
          else if (ny > 0) exteriorFace = 'S'; else exteriorFace = 'N';
        }
        if (out.has(key)) { const w = out.get(key); roomsHere.forEach(id => { if (!w.rooms.includes(id)) w.rooms.push(id); }); }
        else out.set(key, { id: 'w' + (out.size + 1), x0: rx0, y0: ry0, x1: rx1, y1: ry1, thickness: t, exterior: s.exterior, ...(exteriorFace ? { exteriorFace } : {}), rooms: roomsHere, height: meta.ceilingHeight.value, provenance: 'derived' });
      }
    }
  }
  return [...out.values()];
}

// ---------------------------------------------------------------- furniture normalisation
const FACING_ROT = { S: 0, W: 90, N: 180, E: 270 };
function normaliseFurniture(raw) {
  return raw.map(it => {
    const [x0, y0, x1, y1] = it.bbox;
    const ew = x1 - x0, ns = y1 - y0;
    const facing = it.facing || 'S';
    const alongX = facing === 'N' || facing === 'S';
    const w = it.w ?? (alongX ? ew : ns);
    const d = it.d ?? (alongX ? ns : ew);
    const { bbox, facing: _f, z0, ...rest } = it;
    return { ...rest, x: (x0 + x1) / 2, y: (y0 + y1) / 2, rotation: FACING_ROT[facing], facing, w: +w.toFixed(2), d: +d.toFixed(2), h: it.h, elevation: z0 ?? 0, bbox: [x0, y0, x1, y1] };
  });
}

export const FLAT = {
  meta,
  rooms,
  walls: buildWalls(),
  openings,
  furniture: normaliseFurniture(FURNITURE_RAW),
  helpers: { pointInPoly },
};
export default FLAT;
