// American political ideologies and beliefs: every number the pages quote and the figure draws. Populations, samples
// and crowds are drawn once from seeded generators, so every visit sees the same figure. Each scene reads one clock
// (seconds) through clk(); with reduced motion each holds its own still moment (STILL). Hypothetical data are named
// so in the text; the trust series is real (Pew Research Center, verified Nov 2026).

export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));          // a staged phase within a run: 0 before a, 1 after b
export const frac = x => x - Math.floor(x);
export const bump = (a, b, u) => (u <= a || u >= b ? 0 : Math.sin(Math.PI * (u - a) / (b - a)));
export const rng = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const gauss = u => () => Math.sqrt(-2 * Math.log(u() + 1e-12)) * Math.cos(2 * Math.PI * u());
export const STILL = { sample: 59.4, bias: 59.4, moe: 4.6, wording: 3.5, values: 9, market: 2.6, social: 11.5, cohort: 11.2, trust: 12.5, ideo: 3.6, turnout: 5.5, fiscal: 13.4, fed: 5, levels: 4 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
const sum = a => a.reduce((x, y) => x + y, 0);

// ---------- 4.1 the core values (CED 2026–27, EK 4.1.A.1) ----------
export const VALUES = [
  { key: 'indiv', name: "Individualisme", def: "setiap orang boleh membentuk hidup dan nasibnya melalui pilihan yang dibuatnya" },
  { key: 'equal', name: "Kesamarataan peluang", def: "semua orang diberi peluang yang sama untuk bersaing" },
  { key: 'free', name: "Perusahaan bebas", def: "kepentingan diri, persaingan, peruntukan sumber yang cekap, kawal selia pasaran yang terhad" },
  { key: 'law', name: "Kedaulatan undang-undang", def: "semua orang, termasuk mereka yang berkuasa, mematuhi dan bertanggungjawab kepada undang-undang yang sama" },
];
export const VAL = { run: 16 };
// how far pillar i has risen at clock c (0 → 1), and the roof (0 up, 1 resting on the pillars)
export const valAt = c => { const u = frac(c / VAL.run), down = ss(0.9, 1, u); return { rise: VALUES.map((_, i) => ss(0.04 + i * 0.09, 0.16 + i * 0.09, u) * (1 - down)), roof: ss(0.44, 0.56, u) * (1 - down), lit: Math.min(3, Math.floor(u / 0.225)) }; };

// ---------- 4.1 Adam Smith: two bakeries competing for 24 buyers (hypothetical prices) ----------
export const MKT = { run: 18, buyers: 24, pB: 3.0, pHigh: 4.0, k: 0.12 };
export const mktAt = c => {
  const u = frac(c / MKT.run), pA = MKT.pHigh - (MKT.pHigh - MKT.pB) * (ss(0.2, 0.55, u) - ss(0.85, 1, u));
  const share = 1 / (1 + Math.exp((pA - MKT.pB) / MKT.k));     // buyers go to the cheaper loaf
  return { pA, pB: MKT.pB, share, nA: MKT.buyers * share };
};

// ---------- 4.2 socialization: one person growing up among the agents of socialization ----------
export const AGENTS = [
  { key: 'family', name: "Keluarga", r: 1.7, a: 100 },
  { key: 'school', name: "Sekolah", r: 2.7, a: 30 },
  { key: 'peers', name: "Rakan sebaya", r: 2.7, a: 200 },
  { key: 'civic', name: "Kumpulan agama dan sivik", r: 3.7, a: 300 },
  { key: 'media', name: "Media", r: 4.7, a: 150 },
  { key: 'events', name: "Peristiwa dan dunia yang lebih luas", r: 5.7, a: 50 },
];
export const SOC = { run: 24, a0: 5, a1: 30, flow: 12 };       // flow: token trips per run (integer, so the loop closes)
export const socAge = c => { const u = frac(c / SOC.run); return SOC.a0 + (SOC.a1 - SOC.a0) * ss(0, 0.86, u) * (1 - ss(0.92, 1, u)); };
// each agent's weight (0 → 1) at a given age: family first, school in school years, peers and media later, an event at 20
export const weight = (k, age) => {
  const t = (age - SOC.a0) / (SOC.a1 - SOC.a0);
  return {
    family: 1 - 0.55 * t, school: Math.max(0, Math.sin(Math.PI * Math.min(Math.max((age - 5) / 14, 0), 1))) * 0.85,
    peers: 0.2 + 0.6 * smooth((age - 9) / 8), civic: 0.4, media: 0.25 + 0.55 * smooth((age - 10) / 12),
    events: 0.1 + 0.9 * bump(18.5, 22.5, age),
  }[k];
};

// ---------- 4.3 generational and life-cycle effects (hypothetical: share calling themselves conservative) ----------
export const COH = { run: 18, y0: 1968, y1: 2030, event: 2000, A: 1950, B: 1980, base: 30, slope: 0.3, shift: 8, dip: 3 };
const lifeCycle = age => COH.base + COH.slope * (age - 18);
export const cohA = age => lifeCycle(age) - COH.dip * bump(COH.event - COH.A, COH.event - COH.A + 4, age);   // shaken at 50, recovers
export const cohB = age => lifeCycle(age) - COH.shift * smooth((age - (COH.event - COH.B)) / 3);              // marked at 20 for life
export const cohYear = c => { const u = frac(c / COH.run); return COH.y0 + (COH.y1 - COH.y0) * (ss(0, 0.72, u) - ss(0.86, 1, u)); };

// ---------- 4.4 trust in the federal government: real data ----------
// % who trust the government in Washington to do what is right just about always or most of the time.
// American National Election Studies 1958–2012, then Pew Research Center 2013–2025 (one reading a year; Pew's online
// panel since 2020). Source: Pew Research Center, “Public Trust in Government: 1958–2025” (Dec. 4, 2025).
export const TRUST = [
  [1958.9, 73], [1964.8, 77], [1966.9, 65], [1968.8, 62], [1970.9, 54], [1972.8, 53], [1974.9, 36], [1976.8, 33], [1978.9, 29],
  [1980.8, 25], [1982.9, 33], [1984.8, 44], [1986.9, 39], [1988.8, 41], [1990.9, 28], [1992.8, 29], [1994.9, 22], [1996.8, 33],
  [1998.9, 40], [2000.8, 44], [2002.8, 55], [2004.8, 46], [2008.8, 31], [2012.8, 22], [2013.8, 19], [2014.2, 24], [2015.8, 19],
  [2017.9, 18], [2019.2, 17], [2020.6, 20], [2021.3, 24], [2022.3, 20], [2023.4, 16], [2024.4, 22], [2025.7, 17],
];
export const TRUST_PEAK = { year: 1964, v: 77 }, TRUST_LAST = { when: "September 2025", v: 17 }, TRUST_FIRST = { year: 1958, v: 73 };
export const GALLUP_2001 = { x: 2001.8, v: 60, when: "Oktober 2001" };       // Gallup, weeks after September 11 (same question)
export const EVENTS = [
  { x: 1965.2, name: "Perang Vietnam memuncak", v: 77 },
  { x: 1974.6, name: "Watergate: Nixon meletakkan jawatan", v: 36 },
  { x: 2001.7, name: "Serangan 11 September", v: 60 },
  { x: 2008.7, name: "krisis kewangan", v: 31 },
];
export const trustAt = x => {
  const T = TRUST; if (x <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (x <= T[i][0]) { const [a, va] = T[i - 1], [b, vb] = T[i]; return va + (vb - va) * (x - a) / (b - a); }
  return T.at(-1)[1];
};
export const TR = { run: 20 };
export const trustX = c => { const u = frac(c / TR.run), a = TRUST[0][0], b = TRUST.at(-1)[0]; return a + (b - a) * (ss(0, 0.78, u) - ss(0.9, 1, u)); };

// ---------- 4.5–4.6 a poll: a hypothetical electorate of 1,500 voters (one ball stands for many) ----------
// Approval falls from left to right across the electorate (older voters on the left approve more, say). A random
// sample reaches everyone alike; an opt-in poll reaches only the right-hand columns.
export const POP = { cols: 50, rows: 30, hi: 0.74, lo: 0.34, reach: 15 };      // reach: columns an opt-in poll hears from
export const N_POP = POP.cols * POP.rows;
export const RED = (() => { const u = rng(911); return Array.from({ length: N_POP }, (_, i) => { const c = i % POP.cols; return u() < POP.hi - (POP.hi - POP.lo) * c / (POP.cols - 1); }); })();
export const TRUE_P = 100 * sum(RED.map(Number)) / N_POP;                     // the real share approving, in %
export const POLL = { n: 400, k: 20, each: 4 };                               // a sample of 400; 20 samples, 4 s each
export const Z95 = 1.96;
export const moe = n => 100 * Z95 * Math.sqrt(0.25 / n);                      // the reported 95% margin of error, in points
export const MOE = moe(POLL.n);
const draw = (seed, pool) => { const u = rng(seed); return Array.from({ length: POLL.k }, () => Array.from({ length: POLL.n }, () => pool[Math.floor(u() * pool.length)])); };
const ALL = [...Array(N_POP).keys()], OPTIN = ALL.filter(i => i % POP.cols >= POP.cols - POP.reach);
export const SAMPLES = { sample: draw(1002, ALL), bias: draw(2001, OPTIN) };    // each a list of ball indices, drawn with replacement
export const PHAT = Object.fromEntries(Object.entries(SAMPLES).map(([k, ss]) => [k, ss.map(s => 100 * sum(s.map(i => +RED[i])) / POLL.n)]));
export const HITS = Object.fromEntries(Object.entries(PHAT).map(([k, v]) => [k, v.filter(p => Math.abs(p - TRUE_P) <= MOE).length]));
export const OPTIN_P = 100 * sum(OPTIN.map(i => +RED[i])) / OPTIN.length;    // the share approving among those the opt-in poll reaches
// which sample is being drawn at clock c, and how far along (0 → 1)
export const pollAt = c => { const t = frac(c / (POLL.k * POLL.each)) * POLL.k, k = Math.floor(t); return { k, u: t - k }; };

// ---------- 4.5 margin of error against sample size ----------
export const MOEN = { lo: 100, hi: 2500, run: 16, phat: 52, marks: [100, 400, 1000, 2500] };
export const moeN = c => { const w = (1 - Math.cos(2 * Math.PI * frac(c / MOEN.run))) / 2; return Math.round(MOEN.lo * (MOEN.hi / MOEN.lo) ** w); };

// ---------- 4.6 question wording (hypothetical: 100 respondents, two wordings) ----------
// The General Social Survey has asked both forms since the 1980s; “assistance to the poor” draws far more support than
// “welfare” (T. W. Smith, GSS Methodological Reports 33 and 107). These counts are made up to show a gap of that size.
export const WORD = {
  n: 100, yesA: 68, yesB: 24, run: 14,
  A: "Adakah kita membelanjakan terlalu banyak, terlalu sedikit, atau jumlah yang sesuai untuk <b>bantuan kepada golongan miskin</b>?",
  B: "Adakah kita membelanjakan terlalu banyak, terlalu sedikit, atau jumlah yang sesuai untuk <b>kebajikan</b>?",
};
// 0: the answers to wording A; 1: to wording B
export const wordAt = c => { const u = frac(c / WORD.run); return ss(0.38, 0.56, u) - ss(0.86, 1, u); };

// ---------- 4.7 the ideology map: 130 voters, x = economic (−1 more government, 1 less), y = social (1 more government) ----------
export const GROUPS = [
  { key: 'lib', name: "liberal", c: [-0.55, -0.45], n: 40, pal: 'blue' },
  { key: 'con', name: "konservatif", c: [0.55, 0.45], n: 40, pal: 'red' },
  { key: 'lbt', name: "libertarian", c: [0.6, -0.62], n: 14, pal: 'dark' },
  { key: 'mod', name: "sederhana", c: [0, 0], n: 26, pal: 'paper' },
  { key: 'com', name: "lebih banyak peranan kerajaan dalam kedua-duanya", c: [-0.55, 0.55], n: 10, pal: 'paper' },
];
export const VOTERS = (() => { const z = gauss(rng(31)); const cl = v => Math.max(-0.95, Math.min(0.95, v)); return GROUPS.flatMap(g => Array.from({ length: g.n }, () => ({ g: g.key, x: cl(g.c[0] + 0.2 * z()), y: cl(g.c[1] + 0.2 * z()) }))); })();
export const ISSUES = [
  { q: "Naikkan gaji minimum?", axis: 'x', sign: -1, kind: 'more government in the economy' },
  { q: "Undang-undang yang lebih tegas terhadap penggunaan dadah?", axis: 'y', sign: 1, kind: 'more government in personal life' },
  { q: "Kurangkan cukai dan peraturan ke atas perniagaan?", axis: 'x', sign: 1, kind: 'less government in the economy' },
];
export const IDEO = { run: 21 };
// which issue is asked at clock c and how far the yes-voters have risen (0 → 1)
export const ideoAt = c => { const t = frac(c / IDEO.run) * 3, k = Math.floor(t), u = t - k; return { k, up: ss(0.12, 0.35, u) * (1 - ss(0.82, 0.98, u)) }; };
// does voter v say yes to issue k? (a stylized model: by where the voter stands on that issue's axis)
export const yes = (v, k) => { const I = ISSUES[k]; return I.sign * v[I.axis] > 0.12; };
export const yesShare = k => VOTERS.filter(v => yes(v, k)).length / VOTERS.length;
export const PARTY = { D: [-0.42, -0.22], R: [0.45, 0.32] };

// ---------- 4.8 who participates sets policy (hypothetical: 35 voters under 30, 35 aged 65 and over) ----------
export const TURN = (() => {
  const z = gauss(rng(57)), u = rng(58), cl = v => Math.max(-0.95, Math.min(0.95, v));
  const mk = (m, grp) => Array.from({ length: 35 }, (_, i) => ({ grp, x: cl(m + 0.42 * z()), r: (i + u()) / 35 }));
  return [...mk(-0.3, 'young'), ...mk(0.3, 'old')];
})();
export const TO = { run: 16, old: 0.7, youngLo: 0.3, youngHi: 0.7 };
export const youngTurnout = c => TO.youngLo + (TO.youngHi - TO.youngLo) * (1 - Math.cos(2 * Math.PI * frac(c / TO.run))) / 2;
// each citizen's part in the electorate (0 → 1) at the given turnouts, and the position policy follows: the voters' mean
export const votes = (p, ty) => smooth((( p.grp === 'young' ? ty : TO.old) - p.r) / 0.06 + 0.5);
export const policyAt = ty => { let s = 0, w = 0; for (const p of TURN) { const v = votes(p, ty); s += v * p.x; w += v; } return s / w; };
export const ALL_MEAN = sum(TURN.map(p => p.x)) / TURN.length;

// ---------- 4.9 fiscal policy: Keynesian rounds of spending, supply-side rounds of investment (hypothetical) ----------
export const FIS = { run: 24, laps: 4, inject: 10, mpc: 0.8 };
export const ROUNDS = Array.from({ length: FIS.laps }, (_, i) => FIS.inject * FIS.mpc ** i);       // 10, 8, 6.4, 5.12
export const MULT = Math.round(1 / (1 - FIS.mpc));       // 5
export const fisAt = c => { const u = frac(c / FIS.run), t = Math.min(u / 0.92, 1) * FIS.laps; return { lap: Math.min(Math.floor(t), FIS.laps - 1), f: Math.min(t - Math.floor(t), 1), t, reset: ss(0.93, 1, u) }; };
export const spentBy = t => sum(ROUNDS.map((r, i) => r * Math.min(Math.max(t - i, 0), 1)));

// ---------- 4.9 monetary policy: the Fed's target rate and the flow of borrowing (hypothetical) ----------
export const FED = { run: 16, hi: 5, lo: 1, max: 6, tokens: 14, trips: 8 };
export const fedRate = c => { const u = frac(c / FED.run); return FED.hi - (FED.hi - FED.lo) * (ss(0.08, 0.36, u) - ss(0.58, 0.86, u)); };
export const flow = r => (FED.max - r) / (FED.max - FED.lo);                    // 0 → 1: how freely borrowing flows

// ---------- 4.10 who should handle education and public health? (a stylized split of 12 tokens of responsibility) ----------
export const LEVELS = ["kerajaan nasional", "kerajaan negeri", "individu, keluarga, pasaran"];
export const SPLIT = [
  { name: "liberal", n: [8, 4, 0] },
  { name: "konservatif", n: [3, 8, 1] },
  { name: "libertarian", n: [0, 2, 10] },
];
export const LV = { run: 21, tokens: 12 };
export const lvAt = c => { const t = frac(c / LV.run) * 3, k = Math.floor(t), u = t - k; return { k, prev: (k + 2) % 3, u: ss(0, 0.3, u) }; };
// which pile, and which place in it, token i sits in under split k
export const pileOf = (k, i) => { const n = SPLIT[k].n; return i < n[0] ? [0, i] : i < n[0] + n[1] ? [1, i - n[0]] : [2, i - n[0] - n[1]]; };
