export const mod = (a, n) => ((a % n) + n) % n;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (x) => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
