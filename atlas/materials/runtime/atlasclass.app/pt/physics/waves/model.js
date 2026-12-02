// Waves, sound and physical optics model: every number the pages quote and the figure draws. Pure functions of one
// clock (seconds); each scene loops on its own run, and every moving thing's period divides that run. The figure's
// waves are slowed to be seen (a 40 Hz string drawn at one cycle in 2 s); the text and readouts give the real numbers.
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const ease = u => (u = clamp01(u), u * u * (3 - 2 * u));
export const phase = (c, p) => ((c % p) + p) % p;                                    // seconds into the current loop
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => ease((u - a) / (b - a));
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;   // a → b → a, period p
export const gauss = s => Math.exp(-s * s);
const TAU = 2 * Math.PI;

// ---------- constants (the AP Physics 2 table of information) ----------
export const C_LIGHT = 3.00e8;    // m/s
export const V_SOUND = 343;       // m/s, in air at 20 °C

// ---------- 14.1 a pulse on a string, and a longitudinal wave in a row of coils ----------
export const STRING = { FT: 64.0, mu: 0.0100 };                                       // N, kg/m
export const V_STRING = Math.sqrt(STRING.FT / STRING.mu);                             // 80.0 m/s
export const V_STRING4 = Math.sqrt(4 * STRING.FT / STRING.mu);                        // tension ×4: speed ×2
export const PULSE = { run: 10, half: 5, from: -7.5, to: 7.5, w: 0.9, A: 1.0, lam: 3.0, per: 2.5, xi: 0.32 };
export const pulseX = c => PULSE.from + (PULSE.to - PULSE.from) * phase(c, PULSE.run) / PULSE.run;   // the pulse's peak
export const pulseV = (PULSE.to - PULSE.from) / PULSE.run;                            // drawn speed, units/s
export const pulseY = (x, c) => PULSE.A * gauss((x - pulseX(c)) / PULSE.w);
// longitudinal: each coil is pushed along x by ξ = A sin(kx − ωt); compressions where neighbours crowd (dξ/dx most negative)
export const longXi = (x, c) => PULSE.xi * Math.sin(TAU * (x / PULSE.lam - c / PULSE.per));
export const longComp = c => PULSE.lam * (0.5 + c / PULSE.per);                       // one compression's x (mod λ)

// ---------- 14.2 a periodic wave: 40.0 Hz on the same string ----------
export const PER = { f: 40.0, A: 3.0, run: 8, Td: 2 };                               // Hz; amplitude in cm; drawn period, s
export const PER_LAM = V_STRING / PER.f;                                              // 2.00 m
export const PER_T = 1 / PER.f;                                                       // 0.0250 s
export const PER_X0 = 1.5;                                                            // m: the marked point of the string
// y(x, t) = A cos(2π(x/λ − ft)), drawn with the slowed clock: one period every Td seconds
export const perY = (x, c) => PER.A * Math.cos(TAU * (x / PER_LAM - c / PER.Td));
export const perTime = c => phase(c, PER.run) / PER.Td * PER_T;                       // real seconds into the loop
export const SOUND = { f: 440 };                                                       // a tuning fork's A
export const SOUND_LAM = V_SOUND / SOUND.f;                                           // 0.780 m

// ---------- 14.3 a pulse meets a boundary: light string into heavy (×4), and heavy into light ----------
// same tension, so v ∝ 1/√μ: a 4× heavier string carries the pulse at half speed. String displacement:
// reflected fraction r = (v₂ − v₁)/(v₂ + v₁), transmitted t = 2v₂/(v₂ + v₁)
export const BND = { run: 14, L: 5, start: -7, w: 0.5, A: 1.0, rows: [{ v1: 2, v2: 1, t0: 2 }, { v1: 1, v2: 2, t0: 0 }] };
export const reflF = (v1, v2) => (v2 - v1) / (v2 + v1);
export const transF = (v1, v2) => 2 * v2 / (v2 + v1);
export const BND_MU = 4;                                                               // the heavy string is 4× the mass per length
export const V_HEAVY = Math.sqrt(STRING.FT / (BND_MU * STRING.mu));                   // 40.0 m/s
export function bndY(row, x, c) {
  const { v1, v2, t0 } = BND.rows[row], { start, w, A } = BND, t = phase(c, BND.run) - t0, ta = -start / v1, s = t - ta;
  if (t < 0) return 0;
  if (x <= 0) return A * gauss((x - start - v1 * t) / w) + A * reflF(v1, v2) * gauss((-x - v1 * s) / w);
  return A * transF(v1, v2) * gauss((x * v1 / v2 - v1 * s) / w);
}

// ---------- 14.3 polarization: unpolarized light, a polarizer, and an analyzer turning 0° → 90° → 0° ----------
export const POL = { run: 16, per: 1, lam: 1.6 };
export const polAngle = c => sweep(c, 0, 90, POL.run);                                // the analyzer's axis from vertical, degrees
export const polPass = c => Math.cos(polAngle(c) * Math.PI / 180);                    // the field (amplitude) let through

// ---------- 14.4 electromagnetic waves: an FM station, and green light ----------
export const EM = { run: 8, per: 2, lam: 3.0 };
export const FM = { f: 100e6 };                                                       // Hz
export const FM_LAM = C_LIGHT / FM.f;                                                 // 3.00 m
export const GREEN = { lam: 550e-9 };
export const GREEN_F = C_LIGHT / GREEN.lam;                                           // 5.45 × 10¹⁴ Hz
export const SPECTRUM = ['radio', 'microwave', 'infrared', 'visible', 'ultraviolet', 'X-ray', 'gamma'];

// ---------- 14.5 the Doppler effect: a source swinging back and forth, sending out a crest every Te seconds ----------
export const DOP = { run: 12, amp: 1.8, v: 1.5, Te: 0.5, life: 3.0 };
export const dopX = c => DOP.amp * Math.sin(TAU * c / DOP.run);                       // the source's x
export const dopV = c => DOP.amp * TAU / DOP.run * Math.cos(TAU * c / DOP.run);       // its velocity
export const DOP_RATIO = DOP.amp * TAU / DOP.run / DOP.v;                              // top speed ÷ wave speed

// ---------- 14.6 superposition and beats ----------
export const SUP = { run: 10, L: 5, from: 7, w: 0.6, A: 0.8 };
export const supX = c => SUP.from * (1 - 2 * phase(c, SUP.run) / SUP.run);            // the right-moving pulse is at −supX
export const BEAT = { f1: 10, f2: 12 };                                               // Hz, drawn over one real second
export const BEAT_F = Math.abs(BEAT.f1 - BEAT.f2);
export const beatT = c => phase(c, SUP.run) / SUP.run;                                // the drawn second, 0 … 1
export const beatY = t => Math.cos(TAU * BEAT.f1 * t) + Math.cos(TAU * BEAT.f2 * t);
export const FORKS = { f1: 440, f2: 444 };
export const FORKS_BEAT = Math.abs(FORKS.f1 - FORKS.f2);

// ---------- 14.6 standing waves: a string in its third harmonic, an open pipe and a closed pipe ----------
export const STAND = { run: 6, Td: 1.5, n: 3, L: 0.80 };                              // the string: n, length in m
export const STAND_F1 = V_STRING / (2 * STAND.L);                                     // 50.0 Hz
export const standF = n => n * STAND_F1;
export const STAND_LAM = 2 * STAND.L / STAND.n;                                       // 0.533 m
export const standCos = c => Math.cos(TAU * c / STAND.Td);
export const PIPE = { L: 0.500 };
export const OPEN_F = n => n * V_SOUND / (2 * PIPE.L);                                // 343, 686, …
export const CLOSED_F = n => n * V_SOUND / (4 * PIPE.L);                              // n odd: 171.5, 514.5, …

// ---------- 14.7 single-slit diffraction ----------
export const SS = { lam: 600e-9, a: 0.0600e-3, L: 2.00 };
export const SS_Y1 = SS.lam * SS.L / SS.a;                                             // 0.0200 m: the first dark fringe
export const SLIT = { run: 16, per: 1, lamD: 0.5, screen: 6, lo: 2.5, hi: 5 };        // drawn: λ, the screen's distance, a/λ swept
export const slitA = c => SLIT.lamD * sweep(c, SLIT.hi, SLIT.lo, SLIT.run);            // the drawn slit width
const sinc = x => Math.abs(x) < 1e-9 ? 1 : Math.sin(x) / x;
export const singleI = (sinT, a, lam) => sinc(Math.PI * a * sinT / lam) ** 2;

// ---------- 14.8 two slits and a grating ----------
export const DS = { lam: 600e-9, d: 0.250e-3, L: 2.00 };
export const DS_DY = DS.lam * DS.L / DS.d;                                             // 4.80 mm between bright fringes
export const DBL = { run: 12, per: 1, lamD: 0.5, d: 3.0, a: 1.0, screen: 6 };          // drawn
export const doubleI = sinT => Math.cos(Math.PI * DBL.d * sinT / DBL.lamD) ** 2 * singleI(sinT, DBL.a, DBL.lamD);
export const DBL_YM = m => DBL.screen * Math.tan(Math.asin(m * DBL.lamD / DBL.d));     // drawn screen height of order m
export const dblProbe = c => sweep(c, 0, DBL_YM(2), DBL.run);                          // a point on the screen, swept to the 2nd bright fringe
export function dblPath(y) {                                                            // ΔD, in drawn units, from the two slits to (screen, y)
  const s = DBL.screen, h = DBL.d / 2;
  return Math.hypot(s, y + h) - Math.hypot(s, y - h);
}
export const GRATING = { lines: 600 };                                                 // lines per mm
export const GRATING_D = 1e-3 / GRATING.lines;                                         // m
export const gratingDeg = lam => Math.asin(lam / GRATING_D) * 180 / Math.PI;           // first order
export const RED = 700e-9, VIOLET = 400e-9;

// ---------- 14.9 thin films ----------
export const SOAP = { n: 1.33, lam: 600e-9 };
export const SOAP_T = SOAP.lam / (4 * SOAP.n);                                          // 112.8 nm: thinnest bright film (one phase flip)
export const AR = { n: 1.38, glass: 1.50, lam: 550e-9 };                                // MgF₂ on glass
export const AR_T = AR.lam / (4 * AR.n);                                                // 99.6 nm
export const FILM = { run: 12, per: 1.5, lo: 40, hi: 240, n: SOAP.n, lam: 600 };        // drawn: thickness in nm, swept
export const filmT = c => sweep(c, FILM.lo, FILM.hi, FILM.run);
// the phase lag of the second reflection behind the first, in cycles: 2nt/λ for the extra path, plus ½ for the one flip
export const filmLag = tn => 2 * FILM.n * tn / FILM.lam + 0.5;
export const filmAmp = tn => Math.abs(Math.cos(Math.PI * filmLag(tn)));                 // the two reflections combined, 0 … 1
