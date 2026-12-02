// The Sun and the stars: every number the pages quote and the figure draws. Pure functions of one clock (seconds).
// Real data carry their source; values rounded for a figure say so; numbers made up for an example are hypothetical.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(1, Math.max(0, u)), u * u * (3 - 2 * u));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const lerp = (a, b, u) => a + (b - a) * u;

// ---------- the Sun (IAU 2015 nominal values; NASA Sun fact sheet) ----------
export const C = 2.998e8;                                  // m/s
export const SUN = {
  L: 3.828e26,            // W, nominal solar luminosity (IAU 2015 Resolution B3)
  R: 6.957e5,             // km, nominal radius
  M: 1.989e30,            // kg
  surface: 5772,          // K, effective temperature of the photosphere
  core: 15.7,             // million K at the center (standard solar model)
  coreR: 0.25, radR: 0.7, // core to a quarter of the radius, radiative zone to about 0.7, convective zone above
  age: 4.6,               // billion years (meteorites date the solar system to 4.57 billion years)
  life: 10,               // billion years on the main sequence, about
};
// ---------- 1.1 fusion: four hydrogen nuclei become one helium nucleus (proton-proton chain) ----------
// atomic masses in unified atomic mass units (AME 2020): hydrogen-1 and helium-4
export const MASS = { H: 1.007825, He: 4.002603 };
export const U_MEV = 931.494;                                                    // MeV per u
export const DM = 4 * MASS.H - MASS.He;                                          // 0.028697 u
export const DM_FRAC = DM / (4 * MASS.H);                                        // 0.71% of the mass is lost
export const E_MEV = DM * U_MEV;                                                 // 26.7 MeV per helium nucleus
export const LOSS = SUN.L / C ** 2;                                              // 4.26 × 10⁹ kg of mass a second
export const FUSED = LOSS / DM_FRAC;                                             // 6.0 × 10¹¹ kg of hydrogen a second
export const FUSE = { run: 8 };
// the fusion inset: four protons close in (0…0.45), merge (0.45…0.55), the helium nucleus and energy leave (0.55…1)
export const fuseU = c => frac(c / FUSE.run);
// convection cells turn and a photon works its way out of the core, once per CORE.run
export const CORE = { run: 16, cells: 10 };

// ---------- 1.2 sunlight spreading out: the inverse-square law ----------
export const AU = 1.496e11;                                                      // m
export const flux = d => SUN.L / (4 * Math.PI * (d * AU) ** 2);                  // W/m² at d AU
export const SOLAR = flux(1);                                                    // 1,361 W/m²
export const LIGHT_S = AU / C;                                                   // 499 s: 8.3 minutes
// NASA planetary fact sheets: semi-major axes in AU
export const PLANETS = [["Venus", 0.723], ["Tierra", 1], ["Marte", 1.524], ["Júpiter", 5.203]];
export const FLUX = { run: 6 };
// solar cycle: total irradiance swings about 0.1% over the roughly 11-year sunspot cycle (NASA SORCE)
export const CYCLE = { years: 11, swing: 0.1 };

// ---------- 1.3 the Sun's life ----------
// stages in billions of years from its birth; approximate (standard models of a 1-solar-mass star)
export const STAGES = [
  { key: 'proto', name: "protoestrella", t0: 0, t1: 0.05 },
  { key: 'main', name: "secuencia principal: el hidrógeno se fusiona en el núcleo", t0: 0.05, t1: 10 },
  { key: 'giant', name: "gigante roja: el núcleo se contrae y las capas externas se hinchan", t0: 10, t1: 11 },
  { key: 'dwarf', name: "enana blanca: un núcleo caliente del tamaño de la Tierra que se enfría", t0: 11, t1: 12.5 },
];
// the young Sun was about 70% as luminous as today (faint young Sun; standard solar models)
export const YOUNG = 0.7;
export const LIFE = { run: 18, span: 12.5 };
export const lifeT = c => LIFE.span * smooth(frac(c / LIFE.run) / 0.92);        // billion years, holding at the end
export const stageAt = t => STAGES.find(s => t < s.t1) ?? STAGES.at(-1);
// the figure's Sun radius (schematic, not to scale: a red giant swells to about 200 times the Sun's radius)
export function lifeR(t) {
  if (t < 0.05) return lerp(1.6, 1, t / 0.05);
  if (t < 10) return 1 + 0.12 * t / 10;
  if (t < 11) return 1.12 + 2.4 * Math.sin(Math.PI * Math.min(1, (t - 10) / 0.9) / 2);
  return Math.max(0.25, 3.52 - 3.27 * smooth((t - 11) / 0.25));
}
export const GIANT_R = 200;                                                      // times today's radius, about (reaching about 1 AU)
export const DWARF = { size: "cerca del tamaño de la Tierra", mass: 0.54 };            // solar masses (models)

// ---------- 1.4 stars of every mass: the H-R diagram ----------
// approximate data (temperatures K, luminosities in Suns); from published catalogues, rounded
export const STARS = [
  { name: "Sol", T: 5772, L: 1, kind: 'main' },
  { name: "Sirio A", T: 9940, L: 25.4, kind: 'main' },
  { name: "Próxima Centauri", T: 3042, L: 0.0017, kind: 'main' },
  { name: "Rigel", T: 12100, L: 120000, kind: 'super' },
  { name: "Betelgeuse", T: 3600, L: 100000, kind: 'super' },
  { name: "Sirio B", T: 25000, L: 0.056, kind: 'dwarf' },
];
// main-sequence rules of thumb: L ≈ M^3.5 (Suns), and life ≈ fuel ÷ rate of burning ≈ 10 billion yr × M / L
export const MS = { exp: 3.5, lifeSun: 10 };
export const lum = m => m ** MS.exp;
export const msLife = m => MS.lifeSun * m / lum(m);                              // billion years: 10 × M^−2.5
export const LIFE_EX = [0.5, 1, 2, 10].map(m => ({ m, L: lum(m), t: msLife(m) }));
// a main-sequence surface temperature for mass m (rough fit: T ≈ 5772 K × M^0.55, rounded rule)
export const msT = m => SUN.surface * m ** 0.55;
// the figure's axes: x is log10 of temperature, hot on the left (40,000 K) to cool on the right (2,500 K); y is log10 L
export const HR = { tHot: 40000, tCool: 2500, lLo: -4, lHi: 6, run: 20, mLo: 0.2, mHi: 15 };
export const hrX = T => Math.log10(HR.tHot / T);                                 // 0 at 40,000 K, rising to the right
export const hrM = c => HR.mLo * (HR.mHi / HR.mLo) ** sweep(c, 0, 1, HR.run);    // the probe's mass, swept on a log scale

// ---------- 1.5 where the elements come from ----------
// the shells of a massive star near the end (schematic radii in the figure, outermost first)
export const SHELLS = [
  { key: 'sH', el: 'H', name: "hidrógeno", fuses: "hidrógeno → helio", r: 4 },
  { key: 'sHe', el: "He", name: "helio", fuses: "helio → carbono, oxígeno", r: 3.2 },
  { key: 'sC', el: 'C', name: "carbono", fuses: "carbono → neón, magnesio", r: 2.5 },
  { key: 'sO', el: 'O', name: "oxígeno y neón", fuses: "oxígeno → silicio, azufre", r: 1.9 },
  { key: 'sSi', el: "Si", name: "silicio", fuses: "silicio → hierro, níquel", r: 1.3 },
  { key: 'sFe', el: "Fe", name: "hierro", fuses: "nada: fusionar hierro requiere energía", r: 0.7 },
];
export const CHANDRA = 1.4;                                                      // solar masses: an iron core collapses about here
export const SN_MIN = 8;                                                         // stars above about 8 Suns end as supernovae
// the triple-alpha process: three helium-4 nuclei make carbon-12 (exactly 12 u by definition)
export const C12 = 12;
export const DM3 = 3 * MASS.He - C12;                                            // 0.007809 u
export const E3_MEV = DM3 * U_MEV;                                               // 7.27 MeV
export const ALPHA = { run: 9 };
export const alphaU = c => frac(c / ALPHA.run);
// the most tightly bound nuclei: binding energy per nucleon, MeV (AME 2020)
export const BIND = { Fe56: 8.790, Ni62: 8.795, He4: 7.074, U238: 7.570 };
