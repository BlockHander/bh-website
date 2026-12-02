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
  { key: 'strings', name: 'strings', how: "弓でこする、またははじく弦", play: "G4q B4q D5h", timbre: 'strings' },
  { key: 'woodwinds', name: 'woodwinds', how: "管に空気をふきこむ", play: "G5q B5q D6h", timbre: 'flute' },
  { key: 'brass', name: 'brass', how: "マウスピースの中でくちびるをふるわせる", play: "G4q B4q D5h", timbre: 'trumpet' },
  { key: 'percussion', name: 'percussion', how: "たたく、ふる、こする", play: "C3e' C3e' C3q' C3e' C3e' C3q'", timbre: 'piano' },
];

// ---------- MU:Re7 sound is a vibration: a plucked string, a struck drum ----------
export const PLUCK = 3;                           // seconds between plucks (divides RUN)
export const SHAKES = 2;                          // back-and-forths a second, as drawn (slowed down a great deal to see)
// how far the string's middle is pulled now: a pluck that dies away
export const swing = c => { const t = c % PLUCK; return Math.exp(-1.3 * t) * Math.cos(2 * Math.PI * SHAKES * t); };

// ---------- MU:Re7 the violin family: bigger is lower. Lowest open string of each (standard tuning) ----------
// sizes are the body-and-neck lengths as drawn, in proportion to real full-size instruments (about 60, 67, 120 and 180 cm)
export const STRINGS = [
  { name: "バイオリン", s: 0.6, low: 'G3', cm: 60 },
  { name: "ビオラ", s: 0.67, low: 'C3', cm: 67 },
  { name: "チェロ", s: 1.2, low: 'C2', cm: 120 },
  { name: "コントラバス", s: 1.8, low: 'E1', cm: 180 },
];
// woodwinds: how each makes its sound
export const WOODWINDS = [
  { name: "フルート", reed: "リードなし：穴に空気をふきかける" },
  { name: "クラリネット", reed: "リード1枚" },
  { name: "オーボエ", reed: "リード2枚（ダブルリード）" },
  { name: "ファゴット", reed: "リード2枚（ダブルリード）" },
];

// ---------- MU:Re7 brass and percussion ----------
export const BRASS = ['trumpet', "ホルン", 'trombone', 'tuba'];
export const PERC = [
  { name: "太鼓", how: 'struck', pitched: false },
  { name: "木琴", how: 'struck', pitched: true },
  { name: "三角形", how: 'struck', pitched: false },
  { name: "マラカス", how: 'shaken', pitched: false },
];
export const HIT = 1;                              // seconds between mallet strokes (divides RUN)
export const hitU = c => frac(c / HIT);

// ---------- MU:Re7 timbre: one pitch, three tone colors. The partials (how strong each overtone is) are the ones the
// book's own synthesizer plays (site/js/music.js, TIMBRES), so the wave drawn is the wave heard ----------
export const TIMBRES = [
  { name: "フルート", p: [1, 0.18, 0.06, 0.02] },
  { name: "クラリネット", p: [1, 0.02, 0.6, 0.02, 0.35, 0.02, 0.2, 0.01, 0.1] },
  { name: "トランペット", p: [0.7, 1, 0.9, 0.7, 0.5, 0.35, 0.25, 0.15] },
];
export const TONE_NOTE = 'A4';
// the wave at x (in cycles), scaled so its biggest swing is 1
export const wave = (p, x) => p.reduce((t, a, k) => t + a * Math.sin(2 * Math.PI * (k + 1) * x), 0);
export const peak = p => { let m = 0; for (let i = 0; i < 400; i++) m = Math.max(m, Math.abs(wave(p, i / 400))); return m; };
export const SLIDE = 2;                            // seconds for the wave to slide one cycle (divides RUN)

// ---------- MU:Pr4 dynamics: loud and soft ----------
export const DYN = [['pp', 'pianissimo', "とても弱く"], ['p', 'piano', 'soft'], ['mp', "メゾ・ピアノ", "やや弱く"], ['mf', "メゾ・フォルテ", "やや強く"], ['f', 'forte', 'loud'], ['ff', 'fortissimo', "とても強く"]];
// loudness through the run: a crescendo from pp to ff, held, then a decrescendo back
export const level = c => { const u = U(c); return 0.12 + 0.88 * (smooth(0.05, 0.45, u) - smooth(0.55, 0.95, u)); };
export const dynAt = c => DYN[Math.min(Math.floor(level(c) * DYN.length), DYN.length - 1)];
export const phase = c => { const u = U(c); return u < 0.05 ? 'pianissimo' : u < 0.45 ? "クレッシェンド：だんだん大きく" : u < 0.55 ? 'fortissimo' : u < 0.95 ? "デクレッシェンド：だんだん小さく" : 'pianissimo'; };
