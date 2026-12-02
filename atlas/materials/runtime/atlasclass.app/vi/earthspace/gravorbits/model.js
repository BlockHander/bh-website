// Orbits and gravity: every number the pages quote and the figure draws. Pure functions of one clock (seconds).
// Real data carry their source; made-up data for an example are marked hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- constants (CODATA 2018; NASA planetary fact sheets) ----------
export const G = 6.674e-11;                     // N·m²/kg²
export const M_SUN = 1.989e30, M_EARTH = 5.972e24, M_MOON = 7.342e22;   // kg
export const GM_E = 3.986e14;                   // m³/s², Earth
export const R_E = 6371;                        // km, mean radius
export const AU = 1.496e11, YEAR = 3.156e7, DAY = 86400, SIDEREAL_DAY = 86164;   // m, s, s, s

// position on an orbit at time fraction u (0 at perihelion), by Kepler's equation M = E − e sin E
export function kepler(u, e) {
  const Mn = TAU * u; let E = Mn;
  for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - Mn) / (1 - e * Math.cos(E));
  return { x: Math.cos(E) - e, y: Math.sqrt(1 - e * e) * Math.sin(E), E };   // in units of a, focus at the origin
}
export const rAt = (u, e) => { const p = kepler(u, e); return Math.hypot(p.x, p.y); };

// ---------- 3.1 ellipses ----------
// [name, semi-major axis AU, sidereal period years, eccentricity] (NASA fact sheets; periods from days ÷ 365.25)
export const PLANETS = [
  ["Thủy ngân", 0.387, 0.2408, 0.206], ["Venus", 0.723, 0.6152, 0.007], ["Trái Đất", 1.000, 1.0000, 0.017], ["Sao Hỏa", 1.524, 1.8808, 0.093],
  ["Sao Mộc", 5.203, 11.862, 0.049], ["Sao Thổ", 9.537, 29.457, 0.057], ["Sao Thiên Vương", 19.19, 84.01, 0.046], ["Sao Hải Vương", 30.07, 164.79, 0.010],
];
export const HALLEY = { e: 0.967, a: 17.8, T: 75.3 };                     // Halley's Comet (approximate)
export const ELL = { run: 10, e: 0.5 };                                   // the figure's orbit
export const EARTH_PERI = 1 - PLANETS[2][3], EARTH_APH = 1 + PLANETS[2][3]; // AU: 0.983 and 1.017
export const PERI_KM = AU / 1e9 * EARTH_PERI, APH_KM = AU / 1e9 * EARTH_APH;  // millions of km: 147.1, 152.1

// ---------- 3.2 equal areas ----------
export const AREA = { run: 12, e: 0.6, slice: 0.1 };                     // a wedge is 1/10 of a period
// speed at distance r on an orbit (vis-viva, in units where a = 1 and the mean speed of a circle is 1): v² = 2/r − 1
export const speed = (r) => Math.sqrt(2 / r - 1);
export const SPEED_RATIO = e => (1 + e) / (1 - e);                        // perihelion speed ÷ aphelion speed
export const EARTH_V_RATIO = SPEED_RATIO(PLANETS[2][3]);                  // 1.035

// ---------- 3.3 the third law ----------
export const third = a => a ** 1.5;                                        // T in years for a in AU (around the Sun)
export const EX3 = { a: 4 };                                               // hypothetical asteroid: 4 AU → 8 years
export const THIRD = { run: 16, lo: -0.6, hi: 1.6 };                       // log₁₀ a on the graph
export const probeA = c => 10 ** sweep(c, -0.45, 1.5, THIRD.run);

// ---------- 3.4 Newton's gravity ----------
export const force = (m1, m2, r) => G * m1 * m2 / r ** 2;
export const F_SUN_EARTH = force(M_SUN, M_EARTH, AU);                     // 3.54 × 10²² N
// Kepler's third law, from Newton: T² = 4π² a³ / (G M), so M = 4π² a³ / (G T²)
export const massFrom = (a, T) => 4 * Math.PI ** 2 * a ** 3 / (G * T ** 2);
export const M_SUN_CALC = massFrom(AU, YEAR);                             // 1.99 × 10³⁰ kg
export const NEWT = { run: 12, rLo: 1, rHi: 3 };
export const rNow = c => sweep(c, NEWT.rLo, NEWT.rHi, NEWT.run);          // separation, in units of the starting distance
export const W_EX = { kg: 60 };                                            // hypothetical student
export const WEIGHT = force(M_EARTH, W_EX.kg, R_E * 1000);                 // 589 N at Earth's surface

// ---------- 3.5 satellites ----------
export const orbitV = rKm => Math.sqrt(GM_E / (rKm * 1000));               // m/s for a circular orbit
export const orbitT = rKm => TAU * rKm * 1000 / orbitV(rKm);               // s
export const ISS = { alt: 420 };                                           // km, about (NASA)
export const ISS_R = R_E + ISS.alt;
export const ISS_V = orbitV(ISS_R), ISS_T = orbitT(ISS_R);                // 7.66 km/s, 92.8 min
// geostationary: one turn per sidereal day, so r³ = GM T² / 4π²
export const GEO_R = Math.cbrt(GM_E * SIDEREAL_DAY ** 2 / (4 * Math.PI ** 2)) / 1000;   // 42,164 km from Earth's center
export const GEO_ALT = GEO_R - R_E, GEO_V = orbitV(GEO_R);
export const SATS = { run: 30 };
export const ISS_LAPS = Math.round(SIDEREAL_DAY / ISS_T);                  // the figure rounds 15.5 laps per GEO lap to this
export const MOON = { a: 384400, T: 27.32 };                               // km, days (sidereal)
