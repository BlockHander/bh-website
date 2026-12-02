// Stereochemistry model: every number the pages quote and the figure draws. The specific rotation of (S)-2-butanol is
// about +13° neat (TCI lists 13°, other suppliers up to 13.9°); its density 0.81 g/mL (specific gravity 0.81, TCI).
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}

// ---------- 4.1 a molecule and its mirror image ----------
export const MIRROR = { run: 16 };
// the right-hand molecule turns about its vertical axis; it never matches the left
export const mirrorTurn = c => TAU * c / MIRROR.run;

// ---------- 4.2 CIP priorities on (S)-butan-2-ol: atomic numbers of the atoms on the stereocenter ----------
export const Z = { H: 1, C: 6, N: 7, O: 8, F: 9, Cl: 17, Br: 35, I: 53 };
// geom 'sbutanol': stereocenter 1; neighbors O 2, ethyl C 3, methyl C 0, H 8. Ethyl beats methyl at the next atoms:
// (C, H, H) against (H, H, H)
export const CIP = { center: 1, order: [2, 3, 0, 8], names: ['OH', 'CH₂CH₃', 'CH₃', 'H'], label: 'S' };
export const CIPRUN = { run: 9 };
export const cipU = c => (((c % CIPRUN.run) + CIPRUN.run) % CIPRUN.run) / CIPRUN.run;

// ---------- 4.3 optical rotation ----------
export const ROT = { spec: 13, l: 1, d: 0.81 };            // [α] (°·mL·g⁻¹·dm⁻¹), tube length (dm), neat density (g/mL)
export const observed = (ee, c = ROT.d, l = ROT.l) => ROT.spec * l * c * ee;   // α = [α] l c, times the excess
export const SAMPLES = [{ ee: 1, name: "(S) tinh khiết" }, { ee: 0.5, name: "75% S, 25% R" }, { ee: 0, name: "raxemic: 50% S, 50% R" }, { ee: -1, name: "(R) tinh khiết" }];
export const POL = { hold: 3.2, move: 1.0, speed: 2.2 };
export const polAt = c => steps(c, SAMPLES.length, POL.hold, POL.move);
export const sampleNow = c => { const { i, j, u } = polAt(c); return SAMPLES[u < 0.5 ? i : j]; };
export const eePct = (fS) => 100 * (2 * fS - 1);

// ---------- 4.4 tartaric acid: two stereocenters, three stereoisomers ----------
export const TART = [
  { key: 'rrtart', name: "axit (2R,3R)-tartaric", cip: 'R,R', active: true, note: "tự nhiên, (+)" },
  { key: 'sstart', name: "axit (2S,3S)-tartaric", cip: 'S,S', active: true, note: "đối quang của nó, (−)" },
  { key: 'mesotart', name: "axit meso-tartaric", cip: 'R,S', active: false, note: "một mặt phẳng gương bên trong: không bất đối" },
];
export const maxStereo = n => 2 ** n;

// ---------- 4.5 cis and trans 2-butene ----------
export const EZ = { hold: 3, move: 1.2 };
export const ezAt = c => steps(c, 2, EZ.hold, EZ.move);
export const BUTENE = [{ key: 'cisbutene', name: "cis-but-2-en", ez: 'Z', bp: 3.7 }, { key: 'transbutene', name: "trans-but-2-en", ez: 'E', bp: 0.9 }];

export const STILL = { mirror: 3, cip: 6, polar: 2, tart: 0, ez: 1 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
