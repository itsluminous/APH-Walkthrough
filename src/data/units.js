// units.js — unit conversion + formatting for the APH viewer. All stored dimensions are INCHES (see flat-data.js).
export const UNITS = ['ftin', 'in', 'mm'];
export const UNIT_LABEL = { ftin: 'ft-in', in: 'inches', mm: 'mm' };

// Round to the nearest 1/2 inch, return { feet, inches, half } where `half` is true if there's a residual 0.5".
function roundToHalfInch(inches) {
  const sign = inches < 0 ? -1 : 1;
  const abs = Math.abs(inches);
  const totalHalves = Math.round(abs * 2);
  const roundedInches = totalHalves / 2;
  const feet = Math.floor(roundedInches / 12);
  const rem = roundedInches - feet * 12;
  return { sign, feet, rem };
}

/**
 * Format a value in inches for display.
 * - 'ftin': e.g. 11'6" (feet always shown if non-zero; inches shown even if 0, unless feet>0 and inches===0 -> still show 0"? no:
 *   convention: always show feet' and inches", EXCEPT when feet===0, in which case show inches only, e.g. 0'5" -> 5".
 *   Half inches shown with a ½ glyph, e.g. 11'6½".
 * - 'in': one decimal place with a trailing ", e.g. 138.0"
 * - 'mm': integer with a trailing ' mm', e.g. 3505 mm (1 inch = 25.4 mm)
 */
export function fmt(inches, unit) {
  if (inches == null || Number.isNaN(inches)) return '—';
  switch (unit) {
    case 'in':
      return `${inches.toFixed(1)}"`;
    case 'mm':
      return `${Math.round(inches * 25.4)} mm`;
    case 'ftin':
    default: {
      const { sign, feet, rem } = roundToHalfInch(inches);
      const wholeIn = Math.floor(rem);
      const half = rem - wholeIn >= 0.5 - 1e-9 && rem - wholeIn < 1 - 1e-9;
      const inStr = half ? `${wholeIn}\u00BD` : `${wholeIn}`;
      const prefix = sign < 0 ? '-' : '';
      if (feet === 0) return `${prefix}${inStr}"`;
      return `${prefix}${feet}'${inStr}"`;
    }
  }
}

/** Format W × D × H as a single string in the given unit, e.g. "11'6\" × 5'6\" × 7'0\"". */
export function fmtDims(w, d, h, unit) {
  return `${fmt(w, unit)} × ${fmt(d, unit)} × ${fmt(h, unit)}`;
}
