// The ONE mapping between plan space and scene space.
// Plan: inches, x east, y SOUTH, z up (flat-data.js). Scene: metres, +X east, +Y up, +Z SOUTH.
// South must be +Z: any other choice mirrors the flat (tools/check-data.mjs tests this).
export const M = 0.0254;
export const toScene = (x, y, z = 0) => [x * M, z * M, y * M];
export const toPlan = (X, Z) => [X / M, Z / M];
// Yaw about +Y in three.js: yaw 0 looks north (-Z), positive turns left (west).
export const headingFromYaw = (yaw) => -yaw; // clockwise-from-north radians, for the plan/minimap
export const yawFacing = (dx, dy) => Math.atan2(-dx, -dy); // plan direction (dx east, dy south) -> yaw
