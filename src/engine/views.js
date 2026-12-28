// Good standing points per room: [x, y, lookX, lookY, pitch] in plan inches.
export const VIEWS = {
  living: { at: [286, 236, 120, 218, -0.06], probe: [215, 235] }, foyer: { at: [412, 168, 329, 205, -0.05] }, dining: { at: [192, 212, 300, 290, -0.03] },
  kitchen: { at: [341, 256, 424, 296, -0.08], probe: [367, 285] }, utility: { at: [342, 396, 412, 366, -0.12], probe: [379, 392] }, gbd: { at: [150, 122, 292, 22, -0.03], probe: [170, 78] },
  balcony15: { at: [40, 128, 36, 20, -0.02] }, balcony3: { at: [40, 270, 34, 160, -0.02] }, toilet9: { at: [305, 90, 262, 124, -0.16], probe: [298, 105] }, kids: { at: [48, 372, 173, 356, -0.02], probe: [85, 358] },
  passage: { at: [200, 330, 200, 420, -0.02] }, toilet11: { at: [244, 366, 282, 420, -0.2], probe: [274, 385] }, master: { at: [66, 446, 262, 556, -0.04], probe: [150, 470] }, toilet14: { at: [266, 484, 232, 446, -0.18], probe: [264, 465] },
};
export const ROOM_LIST = [['living', 'Living'], ['dining', 'Dining'], ['foyer', 'Foyer'], ['kitchen', 'Kitchen'], ['utility', 'Utility'], ['master', 'Master bedroom'], ['toilet14', 'Master bath'], ['kids', 'Kids bedroom'], ['gbd', 'Guest bedroom'], ['toilet9', 'Guest bath'], ['toilet11', 'Common bath'], ['balcony3', 'Living balcony'], ['balcony15', 'Guest balcony']];
