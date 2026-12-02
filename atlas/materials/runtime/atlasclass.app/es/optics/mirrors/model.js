// Mirrors and reflection: every number the pages quote and the figure draws. Lengths in cm, angles in degrees.
// Sign convention (the usual one for mirrors): s_o > 0 for a real object in front; s_i > 0 for a real image in front
// of the mirror, s_i < 0 for a virtual one behind it; f = R/2 > 0 for a concave mirror, f < 0 for a convex one;
// M = −s_i/s_o, negative for an inverted image. Each scene reads one clock through T(s, key), looped by its run.

export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;   // a → b → a, period p
const D = Math.PI / 180;
export const sind = a => Math.sin(a * D), cosd = a => Math.cos(a * D), asind = x => Math.asin(x) / D;

export const STOP = { hold: 2.4, move: 1.6 };
const PATH = [0, 1, 2, 3, 2, 1];
export const RUN_SLIDE = PATH.length * (STOP.hold + STOP.move);      // 24 s
export const RUN = { plane: 16, caustic: 16, concave: RUN_SLIDE, convex: RUN_SLIDE, corner: 20 };
// the still moments: each slide held at its third stop, the sweeps part-way
export const STILL = { plane: 4, caustic: 5.6, concave: 2 * (STOP.hold + STOP.move) + 1.2, convex: 2 * (STOP.hold + STOP.move) + 1.2, corner: 5 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
// an object sliding through the stops and back, holding at each
export function slide(stops, c) {
  const t = c % RUN_SLIDE, seg = STOP.hold + STOP.move, k = Math.floor(t / seg), u = ease((t - k * seg - STOP.hold) / STOP.move);
  const a = stops[PATH[k]], b = stops[PATH[(k + 1) % PATH.length]];
  return a + (b - a) * u;
}

// ---------- 2.1 a plane mirror, and how tall it must be to see yourself whole ----------
export const PERSON = { h: 170, eye: 160 };                           // cm
export const TOP_HIT = (PERSON.h + PERSON.eye) / 2;                    // 165: where the ray from the top of the head reflects
export const FOOT_HIT = PERSON.eye / 2;                                // 80: where the ray from the feet reflects
export const MIRROR_NEED = TOP_HIT - FOOT_HIT;                         // 85 = h/2, whatever the distance
export const PL = { lo: 60, hi: 160 };                                 // how far the person stands, cm
export const planeD = c => sweep(c, PL.lo, PL.hi, RUN.plane);
// two mirrors at an angle α: N = 360/α − 1 images, when 360/α is a whole number
export const imagesOf = a => 360 / a - 1;

// ---------- 2.2 spherical aberration: a concave mirror's edge rays cross the axis short of F ----------
export const R = 20.0;                                                 // radius of curvature
export const F = R / 2;                                                // 10: the paraxial focal length
// a ray parallel to the axis at height h reflects across the axis R/(2 cos θ) from the center, sin θ = h/R:
// measured from the mirror, at
export const crossAt = h => R - R / (2 * Math.sqrt(1 - (h / R) ** 2));
export const CA = { lo: 2.5, hi: 9.5, ex: 8 };                         // the rays' half-aperture, cm
export const capOf = c => sweep(c, CA.lo, CA.hi, RUN.caustic);
export const LSA = h => F - crossAt(h);                                 // longitudinal spherical aberration

// ---------- 2.3–2.4 the mirror equation 1/s_o + 1/s_i = 1/f ----------
export const imageAt = (f, so) => 1 / (1 / f - 1 / so);
export const magOf = (f, so) => -imageAt(f, so) / so;
export const kindOf = (f, so) => {
  const si = imageAt(f, so), m = Math.abs(si / so);
  if (!Number.isFinite(si) || Math.abs(si) > 1e4) return "no hay imagen: los rayos salen paralelos";
  return `${si > 0 ? "real, invertida" : "virtual, derecha"}, ${Math.abs(m - 1) < 0.01 ? "del mismo tamaño" : m > 1 ? 'enlarged' : 'reduced'}`;
};
export const CONCAVE = { f: F, h: 5, stops: [30, 20, 15, 5], ex: 15, x: [-35, 20], ap: 11 };
export const CONVEX = { f: -F, h: 5, stops: [30, 20, 10, 5], ex: 20, x: [-35, 25], ap: 11 };
export const BOARD_Y = 12;
export const optic = { concave: CONCAVE, convex: CONVEX };
export const soOf = (scene, c) => slide(optic[scene].stops, c);
// a car's passenger mirror (convex), for the worked example: R = 1.6 m, a car 12 m behind
export const CAR = { R: 160, so: 1200 };
export const CAR_F = -CAR.R / 2, CAR_SI = imageAt(CAR_F, CAR.so), CAR_M = magOf(CAR_F, CAR.so);

// ---------- 2.5 two mirrors at an angle: two reflections turn a ray through 2α (deviation 360° − 2α) ----------
export const CO = { lo: 76, hi: 120, len: 8, hit: 5, inDir: 200 };   // the angle between the mirrors sweeps lo…hi; the ray
export const cornerAngle = c => sweep(c, CO.lo, CO.hi, RUN.corner);  // comes in heading 200° and first meets the floor mirror at x = 5
export const deviationOf = a => 360 - 2 * a;
// trace the ray: mirror A along 0°, mirror B along α, each CO.len long from the vertex; up to 4 reflections
export function cornerPath(a) {
  const mir = [[1, 0], [cosd(a), sind(a)]];
  let p = [CO.hit + 6 * cosd(CO.inDir - 180), 6 * sind(CO.inDir - 180)], d = [cosd(CO.inDir), sind(CO.inDir)];
  const pts = [p.slice()]; let last = -1, hits = 0;
  for (let k = 0; k < 5; k++) {
    let best = null;
    mir.forEach(([ux, uy], i) => {
      if (i === last) return;
      const den = d[0] * uy - d[1] * ux; if (Math.abs(den) < 1e-9) return;
      const t = (p[1] * ux - p[0] * uy) / den, u = (p[0] + t * d[0]) * ux + (p[1] + t * d[1]) * uy;   // along the ray, along the mirror
      if (t > 1e-6 && u > 0 && u < CO.len && (!best || t < best.t)) best = { t, i, ux, uy };
    });
    if (!best) break;
    p = [p[0] + best.t * d[0], p[1] + best.t * d[1]]; pts.push(p.slice()); hits++;
    const nx = -best.uy, ny = best.ux, dn = d[0] * nx + d[1] * ny; d = [d[0] - 2 * dn * nx, d[1] - 2 * dn * ny]; last = best.i;
  }
  pts.push([p[0] + 9 * d[0], p[1] + 9 * d[1]]);
  return { pts, hits, out: Math.atan2(d[1], d[0]) / D };
}
// the angle between the ray going in and the ray coming out
export const turned = a => { const o = cornerPath(a).out; return ((CO.inDir - o) % 360 + 360) % 360; };
