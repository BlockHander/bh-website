// Looking at cells model: every number the pages quote and the figure draws. Pure data and functions; each scene reads
// one clock (seconds) through phase(), the fraction of its loop it is at.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const smooth = (a, b, x) => ease((x - a) / (b - a));
export const phase = (c, run) => ((c % run) + run) % run / run;
export const ends = (u, e = 0.06) => smooth(0, e, u) * (1 - smooth(1 - e, 1, u));

// ---------- 1.1 the scale of cells: typical sizes (m), on a log ruler from 1 nm to 1 mm ----------
export const SCALE = { run: 21, lo: -9, hi: -3 };
export const THINGS = [
  { name: "grosor de la membrana", size: 5e-9, note: "dos capas de lípidos" },
  { name: "ribosoma", size: 25e-9, note: "fabrica proteínas" },
  { name: "virus de la influenza", size: 100e-9, note: "no es una célula" },
  { name: "mitocondria", size: 1e-6, note: "alrededor de 1 µm de ancho" },
  { name: "<i>E. coli</i>", size: 2e-6, note: "una bacteria, de 2 µm de largo" },
  { name: "glóbulo rojo", size: 7.5e-6, note: "un disco de 7.5 µm de diámetro" },
  { name: "célula del hígado", size: 20e-6, note: "una célula animal típica" },
  { name: "óvulo humano", size: 120e-6, note: "alrededor de 0.12 mm, apenas visible" },
];
// the smallest detail each instrument separates (m): the eye at reading distance, the light microscope, the electron microscope
export const LIMITS = [['eye', 1e-4], ["microscopio óptico", 2e-7], ["microscopio electrónico", 2e-10]];
export const log10 = Math.log10;
export const thingAt = c => Math.min(THINGS.length - 1, Math.floor(phase(c, SCALE.run) * THINGS.length));
export const fmtSize = m => m >= 1e-3 ? `${+(m * 1e3).toPrecision(3)} mm` : m >= 1e-6 ? `${+(m * 1e6).toPrecision(3)} µm` : `${+(m * 1e9).toPrecision(3)} nm`;
// how many of one thing laid end to end span another
export const RBC_PER_MM = 1e-3 / THINGS[5].size;                       // ≈ 133

// ---------- 1.2 resolution: two points' blurred images (Airy patterns) and the Rayleigh limit ----------
export const RES = { run: 16, lambda: 500e-9, NA: 1.4, oil: 1.515 };
export const rayleigh = (lambda, NA) => 0.61 * lambda / NA;
export const D_LIMIT = rayleigh(RES.lambda, RES.NA);                    // 2.18e-7 m
export const D_DRY = rayleigh(RES.lambda, 0.95);                        // a dry lens: 3.21e-7 m
// Bessel J1 by its integral, and the Airy pattern in units where its first zero is at 1 (the Rayleigh distance)
const J1 = x => { let s = 0; const n = 64; for (let i = 0; i < n; i++) { const t = Math.PI * (i + 0.5) / n; s += Math.cos(t - x * Math.sin(t)); } return s / n; };
const Z1 = 3.8317;
export const airy = r => { const x = Z1 * Math.abs(r); return x < 1e-6 ? 1 : (2 * J1(x) / x) ** 2; };
// the two points' separation in Rayleigh units: from 2 down to 0.4 and back, once a run
export const sepAt = c => 1.2 + 0.8 * Math.cos(2 * Math.PI * phase(c, RES.run));
// the dip at the middle of the summed image, as a fraction of the peaks (resolved when there is a dip)
export const dip = s => { const mid = 2 * airy(s / 2); let peak = 0; for (let i = 0; i <= 200; i++) { const x = -s / 2 + s * i / 200 - 0.5; peak = Math.max(peak, airy(x + s / 2) + airy(x - s / 2)); } return 1 - mid / Math.max(peak, mid); };
export const DIP_RAYLEIGH = dip(1);                                     // ≈ 0.26

// ---------- 1.3 fluorescence: GFP's excitation and emission ----------
export const FLUOR = { run: 12, ex: 488, em: 507, wEx: 28, wEm: 30 };   // EGFP peaks (nm), sketched as smooth bumps
export const HC = 1239.84;                                              // h·c in eV·nm
export const eV = nm => HC / nm;
export const STOKES = FLUOR.em - FLUOR.ex;                              // 19 nm
export const LOST = eV(FLUOR.ex) - eV(FLUOR.em);                        // energy left behind, eV
export const bump = (x, mu, w) => Math.exp(-(((x - mu) / w) ** 2));
// the emission bump is skewed long, as real emission spectra are: wider on the red side
export const exc = x => bump(x, FLUOR.ex, x < FLUOR.ex ? FLUOR.wEx * 1.4 : FLUOR.wEx * 0.6);
export const emi = x => bump(x, FLUOR.em, x < FLUOR.em ? FLUOR.wEm * 0.5 : FLUOR.wEm * 1.3);
// the filter cube: light passed to the sample, and light passed to the eye (nm)
export const FILTER = { ex: [470, 495], em: [510, 550], mirror: 500 };

// ---------- 1.4 the electron microscope: an electron's wavelength ----------
export const EM = { run: 6, kV: 100, n: 18 };
const h = 6.62607015e-34, me = 9.1093837e-31, e = 1.602176634e-19, c0 = 2.99792458e8;
export const lambdaE = V => h / Math.sqrt(2 * me * e * V * (1 + e * V / (2 * me * c0 * c0)));
export const lambdaClassic = V => h / Math.sqrt(2 * me * e * V);
export const L100 = lambdaE(EM.kV * 1e3);                               // 3.70e-12 m
export const L100C = lambdaClassic(EM.kV * 1e3);                        // 3.88e-12 m
export const RATIO = RES.lambda / L100;                                 // ≈ 135,000
export const EM_RES = 2e-10;                                            // a good TEM on a thin section, m
export const CRYO_RES = 1.2e-10;                                        // the best cryo-EM maps (2020), m

// ---------- 1.5 fractionation: relative centrifugal force, and the four standard spins ----------
export const SPIN = { run: 16, r: 10, rpm: 10000 };                    // cm, rev/min
export const rcf = (rcm, rpm) => 1.118e-5 * rcm * rpm * rpm;            // ω²r/g with r in cm: (2π/60)² / 981 = 1.118e-5
export const RCF = rcf(SPIN.r, SPIN.rpm);                               // 11,180 × g
export const rpmFor = (g, rcm) => Math.sqrt(g / (1.118e-5 * rcm));
export const STEPS = [
  { g: 1000, time: "10 min", pellet: "núcleos y células completas" },
  { g: 20000, time: "20 min", pellet: "mitocondrias, lisosomas, peroxisomas" },
  { g: 80000, time: "1 h", pellet: "microsomas (fragmentos del RE y de la membrana plasmática)" },
  { g: 150000, time: "3 h", pellet: "ribosomas y complejos grandes" },
];
export const stepAt = c => Math.min(STEPS.length - 1, Math.floor(phase(c, SPIN.run) * STEPS.length));
