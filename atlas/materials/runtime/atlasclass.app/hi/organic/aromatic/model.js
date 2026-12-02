// Conjugated and aromatic compounds model: every number the pages quote and the figure draws. Heats of hydrogenation
// (kJ/mol, Wade): cyclohexene 120, cyclohexa-1,3-diene 232, benzene 208; three isolated C=C would be 3 × 120.
// Nitration product distributions (% ortho, meta, para): OpenStax Organic Chemistry Table 16.1.
const TAU = 2 * Math.PI;
const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = x => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export function steps(c, n, hold, move = 0.9) {
  const T = hold + move, t = ((c % (n * T)) + n * T) % (n * T), i = Math.floor(t / T), r = t - i * T;
  return { i, j: (i + 1) % n, u: smooth((r - hold) / move) };
}
// a reaction run on the clock: hold at each of n states, move between them, then run back to the start.
// Returns { u (0 … n − 1), lap (how many runs so far) }.
export function run(c, n, hold = 1.4, move = 1.6, back = 1.2) {
  const T = n * hold + (n - 1) * move + back, lap = Math.floor(c / T), t = c - lap * T;
  for (let k = 0; k < n; k++) {
    const s = k * (hold + move);
    if (t < s + hold) return { u: k, lap };
    if (k < n - 1 && t < s + hold + move) return { u: k + smooth((t - s - hold) / move), lap };
  }
  return { u: (n - 1) * (1 - smooth((t - (n * hold + (n - 1) * move)) / back)), lap };
}

// ---------- 8.1 Diels–Alder: buta-1,3-diene + ethylene → cyclohexene, one step ----------
export const DA = { states: ["डाइईन + डाइईनरागी", "संक्रमण अवस्था", 'cyclohexene'], hold: 1.4, move: 2.0 };
export const daAt = c => run(c, 3, DA.hold, DA.move);

// ---------- 8.2 benzene's stability ----------
export const HH = { cyclohexene: 120, diene: 232, benzene: 208 };
export const expected = () => 3 * HH.cyclohexene;
export const resonance = () => expected() - HH.benzene;
export const STAB = [
  { name: 'cyclohexene', html: 'cyclohexene', dH: HH.cyclohexene, key: 'cyclohexene' },
  { name: "साइक्लोहेक्सा-1,3-डाइईन", html: "साइक्लोहेक्सा-<br>1,3-डाइईन", dH: HH.diene, key: 'cyclohexadiene' },
  { name: "“साइक्लोहेक्साट्राइईन” (3 × 120)", html: "3 × 120, यदि<br>कोई विशेषता न हो", dH: expected(), key: null },
  { name: 'benzene', html: 'benzene', dH: HH.benzene, key: 'benzene' },
];

// ---------- 8.3 Hückel's rule ----------
export const RINGS = [
  { key: 'benzene', name: 'benzene', n: 6, pi: 6, ring: [0, 1, 2, 3, 4, 5] },
  { key: 'cyclobutadiene', name: 'cyclobutadiene', n: 4, pi: 4, ring: [0, 1, 2, 3] },
  { key: 'cp', name: "साइक्लोपेंटाडाइएनिल ऋणायन", n: 5, pi: 6, ring: [0, 1, 2, 3, 4] },
  { key: 'pyridine', name: 'pyridine', n: 6, pi: 6, ring: [0, 1, 2, 3, 4, 5] },
  { key: 'pyrrole', name: 'pyrrole', n: 5, pi: 6, ring: [0, 1, 2, 3, 4] },
];
export const huckel = pi => (pi - 2) % 4 === 0 ? 'aromatic' : pi % 4 === 0 ? 'antiaromatic' : 'neither';
// the Frost circle: levels of a ring of n p orbitals, in units of |β| below α: x, y on a circle, vertex down
export const frost = n => Array.from({ length: n }, (_, k) => ({ x: Math.sin(2 * Math.PI * k / n), y: -Math.cos(2 * Math.PI * k / n) }));
// fill electrons: lowest level first, degenerate pairs by Hund's rule. Returns electrons per level.
export function fill(n, pi) {
  const L = frost(n), order = L.map((l, k) => k).sort((a, b) => L[a].y - L[b].y), out = L.map(() => 0);
  let left = pi;
  for (let g = 0; g < order.length && left > 0;) {
    const grp = order.filter(k => Math.abs(L[k].y - L[order[g]].y) < 1e-6);
    for (let pass = 0; pass < 2; pass++) for (const k of grp) if (left > 0) { out[k]++; left--; }
    g += grp.length;
  }
  return out;
}
export const HK = { hold: 2.6, move: 0.9 };
export const hkAt = c => steps(c, RINGS.length, HK.hold, HK.move);

// ---------- 8.4 nitration of benzene: the σ complex ----------
export const EAS = { states: ["बेंज़ीन + NO₂⁺", "σ संकुल (ऐरीनियम आयन)", "नाइट्रोबेंज़ीन + H⁺"], hold: 1.4, move: 1.9 };
export const easAt = c => run(c, 3, EAS.hold, EAS.move);

// ---------- 8.5 substituent effects: where nitration goes (OpenStax Table 16.1) ----------
export const DIRECT = [
  { key: 'phenol', name: 'phenol', group: '–OH', ring: [1, 2, 3, 4, 5, 6], o: 50, m: 0, p: 50, kind: 'activating, ortho/para' },
  { key: 'toluene', name: 'toluene', group: '–CH₃', ring: [1, 2, 3, 4, 5, 6], o: 63, m: 3, p: 34, kind: 'activating, ortho/para' },
  { key: 'chlorobenzene', name: 'chlorobenzene', group: '–Cl', ring: [1, 2, 3, 4, 5, 6], o: 35, m: 1, p: 64, kind: 'deactivating, ortho/para' },
  { key: 'benzaldehyde', name: 'benzaldehyde', group: '–CHO', ring: [2, 3, 4, 5, 6, 7], o: 19, m: 72, p: 9, kind: 'deactivating, meta' },
  { key: 'nitrobenzene', name: 'nitrobenzene', group: '–NO₂', ring: [3, 4, 5, 6, 7, 8], o: 7, m: 91, p: 2, kind: 'deactivating, meta' },
];
export const DR = { hold: 2.6, move: 0.9 };
export const drAt = c => steps(c, DIRECT.length, DR.hold, DR.move);
export const major = d => ['o', 'm', 'p'].reduce((a, b) => d[a] >= d[b] ? a : b);

export const STILL = { benzene: 0, da: 4.1, stab: 0, huckel: 0.5, eas: 4.0, direct: 4.0 };
export const tOf = (s, k) => s.reduced ? STILL[k] : s.c;
