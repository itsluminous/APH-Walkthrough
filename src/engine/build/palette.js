// Material table shared by the renderer and the light baker, so bounce light uses the same colours.
// color: sRGB hex. albedo (optional): average colour once the texture is applied, for the baker.
export const PALETTE = {
  wallCream:   { color: 0xece9de, rough: 0.92 },
  wallWhite:   { color: 0xf2f1ec, rough: 0.92 },
  ceiling:     { color: 0xf6f5f1, rough: 0.95 },
  marbleTile:  { color: 0xffffff, albedo: 0xe9e7e3, rough: 0.16, tex: 'marbleTile' },
  dado:        { color: 0xffffff, albedo: 0xeeeeec, rough: 0.2, tex: 'dado' },
  floorTile:   { color: 0xffffff, albedo: 0xcdc3b3, rough: 0.12, tex: 'floorTile', reflect: 1 },
  floorWood:   { color: 0xffffff, albedo: 0x745038, rough: 0.42, tex: 'woodFloor', reflect: 0.55 },
  bathTile:    { color: 0xffffff, albedo: 0x6d6761, rough: 0.45, tex: 'bathTile', reflect: 0.35 },
  stoneTile:   { color: 0xffffff, albedo: 0x877b6c, rough: 0.6, tex: 'stoneTile' },
  tileSkirt:   { color: 0xd2c8b8, rough: 0.25 },
  darkSkirt:   { color: 0x77716a, rough: 0.4 },
  woodSkirt:   { color: 0x4a2c1c, rough: 0.45 },
  // joinery
  cream:       { color: 0xe6dbca, rough: 0.2 },                     // 105 HGL Pale Shadow (high gloss)
  creamMatt:   { color: 0xe4d8c6, rough: 0.55 },                    // 105 ZM Pale Shadow (matt)
  ivory:       { color: 0xe9e3d5, rough: 0.2 },                     // 5G MR-887
  kcream:      { color: 0xddd4c3, rough: 0.2 },                     // 5G MR-856
  coffee:      { color: 0xeee7dc, rough: 0.28 },                    // Cold Coffee L129
  carcass:     { color: 0xeeebe3, rough: 0.55 },                    // standard off white
  linenGrey:   { color: 0xffffff, albedo: 0xa3a3a1, rough: 0.7, tex: 'linenLam', tint: 0xadadab },  // 7415 SF
  linenBeige:  { color: 0xffffff, albedo: 0xc8bdaf, rough: 0.7, tex: 'linenLam', tint: 0xd4c8ba },  // 1111 SF
  wood:        { color: 0xffffff, albedo: 0xb98a65, rough: 0.48, tex: 'walnut' }, // 734 TD Clorofilla Teak
  woodDark:    { color: 0x9c8c82, albedo: 0x6e4a33, rough: 0.42, tex: 'walnut' },
  wenge:       { color: 0x4d4541, albedo: 0x35281f, rough: 0.45, tex: 'walnut' },
  granite:     { color: 0xffffff, albedo: 0x222122, rough: 0.12, tex: 'granite' }, // Galaxy Black
  marble:      { color: 0xffffff, albedo: 0xe9e7e3, rough: 0.14, tex: 'marble' },
  copper:      { color: 0xd29b80, rough: 0.26, metal: 0.9, albedo: 0xa67860 },    // rose gold
  gold:        { color: 0xc79a48, rough: 0.32, metal: 0.9, albedo: 0x8f6d32 },
  steel:       { color: 0xc4c7ca, rough: 0.28, metal: 0.9, albedo: 0x9b9da0 },
  darkSteel:   { color: 0x6d7177, rough: 0.36, metal: 0.75, albedo: 0x55585c },
  clamp:       { color: 0xb6b6b5, rough: 0.5 },                     // light matte grey, sampled from the interior team's corrected TV unit view
  silver:      { color: 0xb4b6b8, rough: 0.34, metal: 0.35, albedo: 0xa2a4a6 },  // appliance fronts
  black:       { color: 0x171717, rough: 0.4 },
  blackGlass:  { color: 0x08090a, rough: 0.06 },
  smoke:       { color: 0x141516, rough: 0.07, opacity: 0.62, glass: true },      // black tinted glass
  glass:       { color: 0xdfeef2, rough: 0.03, opacity: 0.1, glass: true },
  panelGlass:  { color: 0xc9dde0, rough: 0.04, opacity: 0.36, glass: true },     // clear glass in a small frame, with enough body to read as glass
  frosted:     { color: 0xe8f0f2, rough: 0.4, opacity: 0.75, glass: true },
  upvc:        { color: 0xf4f5f4, rough: 0.35 },
  rail:        { color: 0x26282a, rough: 0.45, metal: 0.3 },
  ceramic:     { color: 0xf7f7f5, rough: 0.1 },
  mirror:      { color: 0xf4f7f8, rough: 0.02, metal: 1, albedo: 0xb8bcbd },
  terracotta:  { color: 0xffffff, albedo: 0xc4926f, rough: 0.9, tex: 'terracotta' },
  wallpaper:   { color: 0xffffff, albedo: 0xece7df, rough: 0.85, tex: 'wallpaper' },
  sofa:        { color: 0xffffff, albedo: 0xcbbfa9, rough: 0.95, tex: 'fabric', tint: 0xd6cab4 },
  cushion:     { color: 0xffffff, albedo: 0xb3a48d, rough: 0.95, tex: 'fabric', tint: 0xbcad96 },
  tan:         { color: 0xffffff, albedo: 0x884a30, rough: 0.8, tex: 'fabric', tint: 0x9c5636 }, // IBIZA 739
  drape:       { color: 0xffffff, albedo: 0x9f9084, rough: 0.95, tex: 'fabric', tint: 0xab9c90 },
  linen:       { color: 0xffffff, albedo: 0xe9e6e0, rough: 0.95, tex: 'fabric', tint: 0xf1eee8 },
  greyFabric:  { color: 0xffffff, albedo: 0x75757a, rough: 0.95, tex: 'fabric', tint: 0x7b7b80 },
  sheer:       { color: 0xffffff, rough: 0.95, opacity: 0.5, glass: true, noenv: true },
  rug:         { color: 0xffffff, albedo: 0x4c4d50, rough: 1, tex: 'rug' },
  leaf:        { color: 0x5d7f3c, rough: 0.6, side: 2 },
  leafDark:    { color: 0x35552f, rough: 0.55, side: 2 },
  leafOlive:   { color: 0x8a9440, rough: 0.65, side: 2 },
  pampas:      { color: 0xcbbda4, rough: 1, side: 2 },
  flower:      { color: 0x9c2f2a, rough: 0.7, side: 2 },
  stem:        { color: 0x6a543c, rough: 0.8 },
  soil:        { color: 0x3b2c22, rough: 1 },
  concrete:    { color: 0x6b6c6d, rough: 0.85 },
  plate:       { color: 0xf4f3ef, rough: 0.35 },
  plateDark:   { color: 0x9a9995, rough: 0.5 },
  gasYellow:   { color: 0xe9b51f, rough: 0.4 },
  fireOrange:  { color: 0xd9682a, rough: 0.4 },
  meter:       { color: 0xd9dbdc, rough: 0.5 },
  acWhite:     { color: 0xf5f6f6, rough: 0.35 },
  blind:       { color: 0xffffff, albedo: 0xe9dcc2, rough: 0.8, tex: 'blind' },
  painting:    { color: 0xffffff, albedo: 0x8c7862, rough: 0.7, tex: 'painting' },
  laptopScreen:{ color: 0xffffff, albedo: 0x555b77, rough: 0.2, tex: 'laptop' },
  food:        { color: 0xffffff, albedo: 0xb09a6a, rough: 0.38, tex: 'food' },  // everything in the fridge, see food.js
  lamp:        { color: 0xffffff, rough: 0.5, lamp: true },
  led:         { color: 0xffe2a8, rough: 0.6, lamp: true },
};
