// Which pieces show for a given set of switches. A piece marked plan: 'current' or 'proposed' belongs to one design only;
// its layer reads e.g. 'builtin:proposed'. The proposed changes are interior work, so with the interior off the current design stands.
export const planOf = (s) => (s.interior && s.proposed ? 'proposed' : 'current');
export const layerOf = (it) => (it.plan ? `${it.layer}:${it.plan}` : it.layer);
export function layerOn(layer, s) {
  const [base, plan] = layer.split(':'); if (plan && plan !== planOf(s)) return false;
  return base === 'structure' || (base === 'bare' && !s.interior) || (base === 'builtin' && !!s.interior) || (base === 'loose' && !!s.furniture);
}
