// Chosen finishes, from the designer's material selection sheet. One entry per finish, then one
// entry per piece of interior work saying which finish goes where. `pal` is the 3D palette colour.
// status: 'open' = not chosen yet, 'client' = supplied by the owner, 'check' = sheet needs confirming.
export const FINISHES = {
  teak:   { code: '734 TD', name: 'Clorofilla Teak', kind: 'Fine Touch wood laminate', pal: 'wood' },
  hgl:    { code: '105 HGL', name: 'Pale Shadow', kind: 'Fine Touch high-gloss laminate', pal: 'cream' },
  zm:     { code: '105 ZM', name: 'Pale Shadow', kind: 'Matt laminate', pal: 'creamMatt' },
  coffee: { code: 'L129', name: 'Cold Coffee', kind: 'Light gloss finish', pal: 'coffee' },
  mr856:  { code: '5G MR-856', name: '', kind: 'Glossy laminate', pal: 'kcream', note: 'The sheet lists MR-856 and MR-887 for the kitchen without saying which goes where. Shown here: MR-856 below, MR-887 above.' },
  mr887:  { code: '5G MR-887', name: '', kind: 'Glossy laminate', pal: 'ivory' },
  white:  { code: '', name: 'Standard off white', kind: 'Inside laminate', pal: 'carcass' },
  linenG: { code: '7415 SF', name: '', kind: 'Inside laminate, grey linen', pal: 'linenGrey' },
  linenB: { code: '1111 SF', name: '', kind: 'Inside laminate, beige linen', pal: 'linenBeige' },
  ibiza:  { code: 'IBIZA 739', name: '', kind: 'Seat fabric, rust brown', pal: 'tan' },
  galaxy: { code: '', name: 'Galaxy Black', kind: 'Granite, 40 mm nosing', pal: 'granite' },
  granite:{ code: '', name: 'Black granite', kind: 'Counter by owner', pal: 'granite', status: 'client' },
  bar12:  { code: '', name: '12" rose gold handle', kind: 'Handle', pal: 'copper' },
  gprof:  { code: '', name: 'Rose gold G profile', kind: 'Handle', pal: 'copper' },
  knob:   { code: '', name: 'Rose gold knob', kind: 'Handle', pal: 'copper' },
  cut:    { code: '', name: 'Cut handle', kind: 'Slot cut in the shutter, no hardware' },
  ext:    { code: '', name: '5 mm shutter extension', kind: 'Finger pull, no hardware' },
  lock:   { code: '', name: 'Shutter locks', kind: 'Hardware', pal: 'black' },
  clamp:  { code: '', name: 'Light matte grey', kind: 'Hinges and clamps, colour from the interior team', pal: 'clamp' },
  clear:  { code: '', name: 'Clear glass', kind: 'Glass', pal: 'glass' },
  tinted: { code: '', name: 'Black tinted glass, black profile', kind: 'Profile shutter', pal: 'smoke' },
  mirror: { code: '', name: 'Plain mirror', kind: 'Mirror', pal: 'mirror' },
  led:    { code: '', name: 'Profile light', kind: 'LED', pal: 'led' },
  spot:   { code: '', name: 'Spot light', kind: 'LED', pal: 'led' },
  post:   { code: '', name: 'Metal leg', kind: 'Metal', pal: 'black' },
  paper:  { code: '', name: 'Not selected yet', kind: 'Wallpaper, pattern shown is from the 3D views', pal: 'wallpaper', status: 'open' },
  paint:  { code: '', name: 'Texture paint', kind: 'By owner', pal: 'terracotta', status: 'client' },
  blind:  { code: '', name: 'Printed blind', kind: 'By owner', pal: 'blind', status: 'client' },
  tiles:  { code: '', name: 'Existing wall tiles', kind: 'Already on site', pal: 'dado' },
  wallpaint: { code: '', name: 'Same paint as the passage walls', kind: 'Wall paint', pal: 'wallCream' },
  plaster:{ code: '', name: 'White, not listed in the sheet', kind: 'Ceiling', pal: 'ceiling', status: 'open' },
};

const W = (id, room, name, items, parts, plan) => ({ id, room, name, items, parts, plan }); // plan: only in the 'current' or the 'proposed' design
const wardrobe = (id, room, name, items) => W(id, room, name, items, [['Lower band, end panel and plinth', 'teak'], ['Shutters', 'hgl'], ['Inside', 'linenG'], ['Wardrobe handles', 'bar12'], ['Loft handles', 'knob'], ['Locks', 'lock'], ['Clamps', 'clamp']]);
const dresser = (id, room, items) => W(id, room, 'Dresser and mirror', items, [['Drawer unit', 'teak'], ['Mirror frame', 'zm'], ['Mirror', 'mirror'], ['Inside', 'linenB'], ['Handles', 'cut']]);
const vanity = (id, room, items, open) => W(id, room, 'Vanity', items, [[open ? 'Top band and open shelf' : 'Top band', 'teak'], ['Shutters', 'hgl'], ['Inside', 'white'], ['Handles', 'cut'], ['Clamps', 'clamp']]);

export const WORKS = [
  W('foyer', 'foyer', 'Shoe rack, bench and tall unit', ['foy_bench', 'foy_shoerack', 'foy_tallunit'], [['Wood parts', 'teak'], ['Light shutters', 'hgl'], ['Inside', 'white'], ['Seat', 'ibiza'], ['Handles', 'cut'], ['Clamps', 'clamp']]),
  W('foyerpaint', 'foyer', 'Wall texture', ['foy_texturepaint'], [['Wall', 'paint']]),
  W('ceiling_f', 'foyer', 'False ceiling', [], [['Ceiling', 'plaster']]),
  W('tv', 'living', 'TV unit and shelves', ['liv_tvconsole', 'liv_displaycolumn', 'liv_shelf_upper', 'liv_shelf_lower'], [['Top, column and shelves', 'teak'], ['Console fronts', 'coffee'], ['Inside', 'linenB'], ['Column door and drop-down centres', 'clear'], ['Column light', 'led'], ['Clamps', 'clamp'], ['Handles', 'cut']]),
  W('tvwall', 'living', 'TV wall', ['liv_tvwallpaper'], [['Wallpaper', 'paper']]),
  W('fskirt', 'living', 'Tall unit side skirting', ['foy_side_skirt'], [['Skirting', 'teak']], 'proposed'),
  W('pooja', 'living', 'Pooja unit', ['liv_pooja', 'liv_stool_outer'], [['Frame, crown and sit-out bench', 'teak'], ['Drawer and shutters', 'hgl'], ['Inside', 'white'], ['Lights', 'spot'], ['Handles', 'cut'], ['Blind', 'blind'], ['Clamps', 'clamp']]),
  W('breakfast', 'living', 'Breakfast counter', ['din_breakfast_top', 'din_breakfast_post'], [['Top', 'galaxy'], ['Leg', 'post'], ['Clamps', 'clamp']]),
  W('arch', 'living', 'Arch wall', ['liv_archwall'], [['Wall', 'paint']]),
  W('ceiling_l', 'living', 'False ceiling', [], [['Ceiling', 'plaster']]),
  W('pipebox', 'living', 'Pipe cover above the master door', ['pas_pipebox'], [['False ceiling, painted like the wall', 'wallpaint']], 'proposed'),
  W('kbase', 'kitchen', 'Base cabinets and tall unit', ['kit_base_left', 'kit_drawers_hob', 'kit_base_right', 'kit_sink_base', 'kit_base_fridgewall', 'kit_tallunit'], [['Shutters and drawers', 'mr856'], ['Inside', 'white'], ['Handles', 'gprof'], ['Clamps', 'clamp']]),
  W('kover', 'kitchen', 'Overhead cabinets', ['kit_overhead_left', 'kit_overhead_right', 'kit_overhead_fridgewall'], [['Shutters', 'mr887'], ['Glass shutters', 'tinted'], ['Inside', 'white'], ['Handles', 'ext'], ['Clamps', 'clamp']]),
  W('kshelf', 'kitchen', 'Open shelves', ['kit_shelfbox_left', 'kit_shelfbox_right'], [['Shelves', 'teak']]),
  W('kloft', 'kitchen', 'Lofts', ['kit_loft_hob', 'kit_loft_fridgewall'], [['Shutters', 'mr887'], ['Inside', 'white'], ['Handles', 'knob'], ['Clamps', 'clamp']]),
  W('kcounter', 'kitchen', 'Counter', ['kit_counter_hob', 'kit_counter_sink', 'kit_counter_fridgewall'], [['Top', 'granite']]),
  W('kdado', 'kitchen', 'Wall tiles', ['kit_dado_hob', 'kit_dado_sink'], [['Tiles', 'tiles']]),
  W('ubase', 'utility', 'Sink cabinet', ['utl_sinkbase', 'utl_counter'], [['Shutters', 'mr887'], ['Counter', 'galaxy'], ['Inside', 'white'], ['Handles', 'knob'], ['Clamps', 'clamp']], 'current'),
  W('uwm', 'utility', 'Washing machine box', ['utl_wm_platform'], [['Lid and sides', 'teak']], 'current'),
  W('ucounter', 'utility', 'Sink counter', ['utl_counter_new'], [['Counter and upstand', 'galaxy']], 'proposed'),
  W('uwall', 'utility', 'Wall cabinet', ['utl_wallcab_end'], [['Shutters', 'mr887'], ['Inside', 'white'], ['Handles', 'ext'], ['Clamps', 'clamp']]),
  wardrobe('mwardrobe', 'master', 'Wardrobe and loft', ['mas_wardrobe', 'mas_return', 'mas_loft', 'mas_return_loft']), dresser('mdresser', 'master', ['mas_dresser', 'mas_mirror']),
  vanity('mvanity', 'toilet14', ['mb_vanity'], true),
  W('kwardrobe', 'kids', 'Wardrobe and loft', ['kid_wardrobe', 'kid_loft'], [['Lower band and plinth', 'teak'], ['Shutters', 'hgl'], ['Inside', 'linenG'], ['Wardrobe handles', 'bar12'], ['Loft handles', 'knob'], ['Clamps', 'clamp']]),
  W('kside', 'kids', 'Wardrobe side below the study table', ['kid_side_panel'], [['Side panel', 'teak']], 'proposed'),
  W('kstudy', 'kids', 'Study table and overhead', ['kid_nook_table', 'kid_overhead', 'kid_nook_backlight'], [['Table and open shelf', 'teak'], ['Shutters', 'hgl'], ['Inside', 'linenB'], ['Light', 'led'], ['Overhead handles', 'ext'], ['Clamps', 'clamp']]),
  wardrobe('gwardrobe', 'gbd', 'Wardrobe and loft', ['gbd_wardrobe', 'gbd_return', 'gbd_loft', 'gbd_return_loft']), dresser('gdresser', 'gbd', ['gbd_dresser', 'gbd_mirror']),
  vanity('gvanity', 'toilet9', ['gb_vanity'], true),
  vanity('cvanity', 'toilet11', ['cb_vanity'], false),
];
const byItem = new Map(WORKS.flatMap((w) => w.items.map((i) => [i, w])));
export const workOf = (itemId) => byItem.get(itemId) || null;
export const label = (f) => [f.code, f.name].filter(Boolean).join(' ');
