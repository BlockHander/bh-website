// Protein function model (oxygen binding): every number the pages quote and the figure draws. Pure functions of one
// clock (seconds); every loop closes on its run.
// Sources: P50 of myoglobin and hemoglobin, pO2 in lungs and tissues: Lehninger, Principles of Biochemistry (8th ed.),
// ch. 5 (Mb 0.26 kPa = 2.8 torr; Hb 3.5 kPa ≈ 26 torr; lungs ≈ 13 kPa = 100 torr; resting tissue ≈ 4 kPa = 30 torr);
// Hill coefficient 2.8 and stripped hemoglobin's P50 of about 1 torr: Berg, Biochemistry, ch. 7; Bohr coefficient
// Δlog P50/ΔpH ≈ −0.48 for whole human blood; fetal blood P50 ≈ 19 torr.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;

// ---------- 2.1 binding a ligand: θ = [L] / ([L] + Kd) (a hypothetical protein, Kd in µM) ----------
export const KD = { Kd: 2, max: 20, run: 12 };
export const theta = (L, Kd) => L / (L + Kd);
export const kdL = c => sweep(c, 0, KD.max, KD.run);

// ---------- 2.2 myoglobin and hemoglobin ----------
export const O2 = { mbP50: 2.8, hbP50: 26, n: 2.8, lungs: 100, tissue: 30, exercise: 20, max: 100, run: 14 };   // torr
export const hill = (p, P50, n) => p ** n / (p ** n + P50 ** n);
export const thMb = p => hill(p, O2.mbP50, 1);
export const thHb = (p, P50 = O2.hbP50) => hill(p, P50, O2.n);
export const unload = (th, a = O2.lungs, b = O2.tissue) => th(a) - th(b);   // fraction of sites emptied between a and b
export const pNow = c => sweep(c, 0, O2.max, O2.run);
export const TORR_KPA = 0.1333;

// ---------- 2.3 hemoglobin's four subunits, T to R ----------
export const TR = { run: 16, at: [2, 5, 7, 8.6], off: [11.4, 12.4, 13.4, 14.4] };   // each heme's O₂ arrives, then leaves
export const bound = c => { const t = c % TR.run; return TR.at.filter((a, i) => t >= a && t < TR.off[i]).length; };
// the shift to R: none with 0–1 bound, most of it as the second and third bind
export const rState = c => { const t = c % TR.run; return smooth(4.4, 7.4, t) * (1 - smooth(12.2, 14.2, t)); };
export const HB = { alpha: 141, beta: 146, sickle: 6 };            // residues per chain; position of the sickle-cell change in β
export const CO_X = 250;                                           // how many times more tightly CO binds hemoglobin than O₂

// ---------- 2.4 the Hill plot ----------
export const hillY = (th) => Math.log10(th / (1 - th));

// ---------- 2.5 Bohr effect and BPG ----------
export const BOHR = { coef: -0.48, pH0: 7.4, pH1: 7.2, run: 12 };
export const p50pH = pH => O2.hbP50 * 10 ** (BOHR.coef * (pH - BOHR.pH0));
export const pHNow = c => sweep(c, BOHR.pH0, BOHR.pH1, BOHR.run);
export const STRIPPED = 1, FETAL = 19;                             // torr: hemoglobin without BPG; fetal blood
