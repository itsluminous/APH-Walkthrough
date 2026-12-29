// Switches, sockets and other electric points. Positions are read off the designer's drawings (top views of each
// room and the elevations) and cross-checked with the Type 3D reference flat; the module mix on each plate comes
// from the reference flat. Items marked 'reference' are not drawn by the designer.
// [room, x, y, faces, height of centre, modules, source, layer, name]
// modules: s switch, S socket, d dimmer, k fan regulator, t TV, n network, g grille, o round outlet (light or AC), B distribution board
export const MODULE = { s: 'switch', S: 'socket', d: 'dimmer', k: 'fan regulator', t: 'TV point', n: 'network point', g: 'indicator', o: 'wall outlet', B: 'distribution board' };
const UNITS = { s: 1, S: 2, d: 1, k: 2, t: 1, n: 1, g: 2 };
const RAW = [
  ['foyer', 431, 200, 'W', 47, 'ss', 'foyer1'], ['foyer', 329, 211.8, 'N', 49, 'ssskg', 'foyer1'], ['foyer', 399, 153, 'S', 70, 'B', 'foyer4'], ['foyer', 416, 153, 'S', 70, 'B', 'foyer4'],
  ['living', 81, 153, 'S', 13, 'sS', 'reference'], ['living', 195.8, 153, 'S', 47, 's', 'living_dining_3'], ['living', 203, 153, 'S', 47, 'ksdss', 'living_dining_3'], ['living', 197.8, 153, 'S', 14, 'nn', 'living_dining_3'], ['living', 202.6, 153, 'S', 14, 'Ss', 'living_dining_3'],
  ['living', 75, 284, 'E', 47, 'ss', 'living_dining_14'], ['living', 137, 153, 'S', 87, 'o', 'living_dining_3'], ['living', 75, 210, 'E', 102, 'o', 'reference'], ['living', 235, 349.3, 'N', 14, 'Ss', 'living_dining_12'], ['living', 179.5, 340.5, 'E', 47, 'ss', 'living_dining_11'],
  ['living', 129.5, 289.5, 'N', 38, 't', 'living_dining_14'], ['living', 123, 289.5, 'N', 38, 'SssS', 'living_dining_14'],
  ['living', 113.6, 289.5, 'N', 14, 's', 'living_dining_14', 'bare'], ['living', 109, 289.5, 'N', 14, 'Ss', 'living_dining_14', 'bare'], ['living', 113.6, 289.08, 'N', 14, 's', 'living_dining_14', 'builtin'], ['living', 109, 289.08, 'N', 14, 'Ss', 'living_dining_14', 'builtin'],
  ['passage', 221, 393, 'W', 47, 'ss', 'kids_bedroom_3'],
  ['kitchen', 431, 317, 'W', 47, 'SsS', 'kitchen_1'], ['kitchen', 399.5, 217.8, 'S', 47, 'SS', 'kitchen_2'], ['kitchen', 355, 217.8, 'S', 46, 'S', 'kitchen_8'], ['kitchen', 369.4, 347.9, 'N', 47, 'ss', 'kitchen_3'],
  ['kitchen', 431, 281, 'W', 79, 'S', 'reference'], ['kitchen', 431, 281, 'W', 23, 'S', 'reference'], ['kitchen', 431, 337, 'W', 76, 'Ss', 'kitchen_7', 'bare'], ['kitchen', 430.58, 337, 'W', 76, 'Ss', 'kitchen_7', 'builtin'], ['kitchen', 379, 218.22, 'S', 44, 'Ss', 'kitchen_8', 'builtin', '15 A'],
  ['utility', 431, 378.5, 'W', 43, 'SSg', 'utility_3'], ['utility', 423, 353.9, 'S', 50, 'sss', 'utility_2'], ['utility', 423, 353.9, 'S', 100, 'Ss', 'utility_2'],
  ['gbd', 207.3, 147, 'N', 46, 's', 'guest_bedroom_6'], ['gbd', 193.8, 147, 'N', 22, 's', 'guest_bedroom_6'], ['gbd', 186, 147, 'N', 22, 'Sd', 'guest_bedroom_6'], ['gbd', 98, 147, 'N', 22, 'S', 'reference'], ['gbd', 93.8, 147, 'N', 22, 's', 'reference'],
  ['gbd', 75, 133, 'E', 47, 'ss', 'guest_bedroom_6'], ['gbd', 75, 65, 'E', 94, 'o', 'guest_bedroom_6'], ['gbd', 133, 147, 'N', 88, 'o', 'guest_bedroom_6'], ['gbd', 139, 9, 'S', 88, 'o', 'guest_bedroom_6'],
  ['gbd', 138, 9, 'S', 35, 't', 'reference'], ['gbd', 144.5, 9, 'S', 35, 'SsS', 'reference'], ['gbd', 84, 9, 'S', 10, 'SS', 'reference'], ['gbd', 89.6, 9, 'S', 10, 's', 'reference'], ['gbd', 275, 75, 'N', 47, 'ss', 'guest_bedroom_8'], ['gbd', 406, 9, 'S', 47, 'Ss', 'reference'],
  ['kids', 173.5, 338, 'W', 48, 'ss', 'kids_bedroom_1'], ['kids', 166, 360.7, 'N', 38, 'S', 'kids_bedroom_1', 'builtin', 'new point'], ['kids', 73.5, 295.5, 'S', 39, 't', 'kids_bedroom_3'], ['kids', 80, 295.5, 'S', 39, 'SssS', 'kids_bedroom_3'], ['kids', 26, 295.5, 'S', 11, 'SS', 'kids_bedroom_3'], ['kids', 31, 420.7, 'N', 26, 'sSs', 'kids_bedroom_3'],
  ['kids', 121, 420.7, 'N', 26, 'SsS', 'kids_bedroom_1'], ['kids', 128, 420.7, 'N', 26, 's', 'kids_bedroom_1'], ['kids', 74, 295.5, 'S', 88, 'o', 'kids_bedroom_3'], ['kids', 75, 420.7, 'N', 90, 'o', 'kids_bedroom_3'],
  ['master', 179, 564.7, 'N', 44, 'ss', 'master_bedroom_4'], ['master', 137.8, 564.7, 'N', 23, 's', 'master_bedroom_4'], ['master', 131, 564.7, 'N', 23, 'SsS', 'master_bedroom_4'], ['master', 43.5, 564.7, 'N', 23, 's', 'master_bedroom_6'], ['master', 38, 564.7, 'N', 23, 'SS', 'master_bedroom_6'],
  ['master', 175, 426.7, 'S', 47, 'ss', 'master_bedroom_6'], ['master', 120, 426.7, 'S', 41, 'SssS', 'master_bedroom_6'], ['master', 113, 426.7, 'S', 41, 't', 'master_bedroom_6'], ['master', 29, 426.7, 'S', 10, 'SS', 'master_bedroom_6'], ['master', 115, 426.7, 'S', 88, 'o', 'master_bedroom_6'], ['master', 90, 564.7, 'N', 88, 'o', 'master_bedroom_6'],
  ['master', 221, 474, 'W', 87, 'o', 'master_bedroom_6'], ['master', 221, 456, 'W', 98, 'o', 'master_bedroom_6'], ['master', 242.5, 498.7, 'S', 47, 'ss', 'master_bedroom_8'],
  ['toilet9', 279.5, 81, 'S', 49, 'Ss', 'guest_bedroom_1'], ['toilet9', 255, 103, 'E', 79.5, 'o', 'guest_bedroom_1'], ['toilet11', 227, 394, 'E', 49, 'Ss', 'common_bathroom_1'], ['toilet11', 238, 420.7, 'N', 79.5, 'o', 'common_bathroom_1'], ['toilet14', 244.5, 492.7, 'N', 49, 'Ss', 'master_bedroom_1'], ['toilet14', 227, 478, 'E', 81, 'o', 'master_bedroom_1'],
];
export const ELECTRICAL = RAW.map(([room, x, y, facing, z, mods, source, layer = 'structure', note], i) => {
  const m = [...mods], round = mods === 'o', board = mods === 'B', w = round ? 3 : board ? 14 : Math.max(3.4, m.reduce((s, c) => s + UNITS[c], 0) * 0.984 + 0.9), count = {};
  for (const c of m) count[c] = (count[c] || 0) + 1;
  const name = Object.entries(count).map(([c, n]) => (n > 1 ? `${n} ${MODULE[c].replace(/switch$/, 'switches').replace(/(socket|point)$/, '$1s')}` : MODULE[c])).join(', ');
  return { id: `el_${i}`, room, x, y, facing, z, mods: m, source, layer, w, h: round ? 3 : board ? 14 : 3.4, round, board, name: name[0].toUpperCase() + name.slice(1) + (note ? ` (${note})` : '') };
});
