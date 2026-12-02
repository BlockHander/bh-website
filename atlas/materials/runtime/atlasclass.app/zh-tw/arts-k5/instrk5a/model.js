// Instruments model: every family, size, note and loudness the chapter shows comes from here. Pure functions, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 12;                            // seconds
export const STILL = 4.6;                         // the moment a reader with reduced motion sees
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);              // 0 → 1 over a run
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
// which of n turns, each an equal share of the run, is now (0 … n − 1), and how far through it (0..1)
export const turn = (c, n) => Math.min(Math.floor(U(c) * n), n - 1);
export const turnU = (c, n) => frac(U(c) * n);

// ---------- opener: the four families of the orchestra ----------
export const FAMILIES = [
  { key: 'strings', name: 'strings', how: "用弓拉或用手指撥的弦", play: "G4q B4q D5h", timbre: 'strings' },
  { key: 'woodwinds', name: 'woodwinds', how: "把空氣吹進管子裡", play: "G5q B5q D6h", timbre: 'flute' },
  { key: 'brass', name: 'brass', how: "嘴唇在吹口裡振動", play: "G4q B4q D5h", timbre: 'trumpet' },
  { key: 'percussion', name: 'percussion', how: "被敲擊、搖動或刮擦", play: "C3e' C3e' C3q' C3e' C3e' C3q'", timbre: 'piano' },
];

// ---------- MU:Re7 sound is a vibration: a plucked string, a struck drum ----------
export const PLUCK = 3;                           // seconds between plucks (divides RUN)
export const SHAKES = 2;                          // back-and-forths a second, as drawn (slowed down a great deal to see)
// how far the string's middle is pulled now: a pluck that dies away
export const swing = c => { const t = c % PLUCK; return Math.exp(-1.3 * t) * Math.cos(2 * Math.PI * SHAKES * t); };

// ---------- MU:Re7 the violin family: bigger is lower. Lowest open string of each (standard tuning) ----------
// sizes are the body-and-neck lengths as drawn, in proportion to real full-size instruments (about 60, 67, 120 and 180 cm)
export const STRINGS = [
  { name: "小提琴", s: 0.6, low: 'G3', cm: 60 },
  { name: "中提琴", s: 0.67, low: 'C3', cm: 67 },
  { name: "大提琴", s: 1.2, low: 'C2', cm: 120 },
  { name: "低音提琴", s: 1.8, low: 'E1', cm: 180 },
];
// woodwinds: how each makes its sound
export const WOODWINDS = [
  { name: "長笛", reed: "沒有簧片:你對著孔洞吹氣" },
  { name: "豎笛", reed: "一片簧片" },
  { name: "雙簧管", reed: "兩片簧片(雙簧片)" },
  { name: "低音管", reed: "兩片簧片(雙簧片)" },
];

// ---------- MU:Re7 brass and percussion ----------
export const BRASS = ['trumpet', "法國號", 'trombone', 'tuba'];
export const PERC = [
  { name: "鼓", how: 'struck', pitched: false },
  { name: "木琴", how: 'struck', pitched: true },
  { name: "三角形", how: 'struck', pitched: false },
  { name: "沙鈴", how: 'shaken', pitched: false },
];
export const HIT = 1;                              // seconds between mallet strokes (divides RUN)
export const hitU = c => frac(c / HIT);

// ---------- MU:Re7 timbre: one pitch, three tone colors. The partials (how strong each overtone is) are the ones the
// book's own synthesizer plays (site/js/music.js, TIMBRES), so the wave drawn is the wave heard ----------
export const TIMBRES = [
  { name: "長笛", p: [1, 0.18, 0.06, 0.02] },
  { name: "豎笛", p: [1, 0.02, 0.6, 0.02, 0.35, 0.02, 0.2, 0.01, 0.1] },
  { name: "小號", p: [0.7, 1, 0.9, 0.7, 0.5, 0.35, 0.25, 0.15] },
];
export const TONE_NOTE = 'A4';
// the wave at x (in cycles), scaled so its biggest swing is 1
export const wave = (p, x) => p.reduce((t, a, k) => t + a * Math.sin(2 * Math.PI * (k + 1) * x), 0);
export const peak = p => { let m = 0; for (let i = 0; i < 400; i++) m = Math.max(m, Math.abs(wave(p, i / 400))); return m; };
export const SLIDE = 2;                            // seconds for the wave to slide one cycle (divides RUN)

// ---------- MU:Pr4 dynamics: loud and soft ----------
export const DYN = [['pp', 'pianissimo', "很弱"], ['p', 'piano', 'soft'], ['mp', "mezzo piano", "中弱"], ['mf', "mezzo forte", "中強"], ['f', 'forte', 'loud'], ['ff', 'fortissimo', "很強"]];
// loudness through the run: a crescendo from pp to ff, held, then a decrescendo back
export const level = c => { const u = U(c); return 0.12 + 0.88 * (smooth(0.05, 0.45, u) - smooth(0.55, 0.95, u)); };
export const dynAt = c => DYN[Math.min(Math.floor(level(c) * DYN.length), DYN.length - 1)];
export const phase = c => { const u = U(c); return u < 0.05 ? 'pianissimo' : u < 0.45 ? "漸強:越來越大聲" : u < 0.55 ? 'fortissimo' : u < 0.95 ? "漸弱:越來越小聲" : 'pianissimo'; };
