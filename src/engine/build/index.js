import { FLAT } from '../../data/flat-data.js';
import { Kit } from './kit.js';
import { buildShell } from './shell.js';
import { buildFurniture } from './furniture.js';
export function buildHome() { const k = new Kit(); buildShell(k, FLAT); buildFurniture(k, FLAT); k.packCharts(); return k; }
export { FLAT };
