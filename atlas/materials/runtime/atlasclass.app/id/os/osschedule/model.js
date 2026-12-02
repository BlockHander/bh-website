// CPU scheduling: every number the pages quote and the figure draws. The workloads are the classic textbook ones
// (hypothetical jobs, times in ms); every schedule, turnaround and response time is computed here by simulate(), never
// typed. The Linux nice-to-weight values are kernel/sched/core.c's sched_prio_to_weight. Each scene reads one clock
// (seconds) through T(s, key); with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_metrics: 16, k_sjf: 18, k_stcf: 18, k_rr: 18, k_mlfq: 24, k_share: 20 };
export const STILL = { k_metrics: 14.2, k_sjf: 15.6, k_stcf: 15.6, k_rr: 15.6, k_mlfq: 13, k_share: 16 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
// a scene's chart time: sweeps 0 → end over most of the loop, holds, and fades back
export const sweep = (t, run, end) => { const u = t / run; return { now: end * ss(0.04, 0.8, u), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// jobs: [{ name, arrive, len }]; policy: 'fifo' | 'sjf' | 'stcf' | 'rr'; q: the round-robin slice
// returns { slices: [{ job, t0, t1 }], done: {name: t}, first: {name: t} }
export function simulate(jobs, policy, q = 1) {
  const left = Object.fromEntries(jobs.map(j => [j.name, j.len])), done = {}, first = {}, slices = [];
  let t = 0, queue = [], cur = null, ranFor = 0;
  const arrived = new Set(), add = () => jobs.forEach(j => { if (j.arrive <= t && !arrived.has(j.name)) { arrived.add(j.name); queue.push(j.name); } });
  const pick = () => {
    if (!queue.length) return null;
    if (policy === 'fifo' || policy === 'rr') return queue.shift();
    let best = 0; queue.forEach((n, i) => { if (left[n] < left[queue[best]]) best = i; });   // ties keep arrival order
    return queue.splice(best, 1)[0];
  };
  add();
  while (Object.keys(done).length < jobs.length) {
    if (!cur) { cur = pick(); ranFor = 0; if (cur && first[cur] === undefined) first[cur] = t; }
    if (!cur) { t = Math.min(...jobs.filter(j => !arrived.has(j.name)).map(j => j.arrive)); add(); continue; }
    // run one time unit (all workloads here are whole numbers)
    const last = slices.at(-1);
    if (last && last.job === cur && last.t1 === t) last.t1 = t + 1; else slices.push({ job: cur, t0: t, t1: t + 1 });
    t += 1; left[cur] -= 1; ranFor += 1; add();
    if (left[cur] === 0) { done[cur] = t; cur = null; continue; }
    if (policy === 'rr' && ranFor >= q && queue.length) { queue.push(cur); cur = null; continue; }
    if (policy === 'stcf') { const shorter = queue.some(n => left[n] < left[cur]); if (shorter) { queue.push(cur); cur = null; } }
  }
  return { slices, done, first };
}
export const avg = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
export const turnaround = (jobs, r) => avg(jobs.map(j => r.done[j.name] - j.arrive));
export const response = (jobs, r) => avg(jobs.map(j => r.first[j.name] - j.arrive));

// ---------- opener and 3.1: the convoy (A long, B and C short, all at time 0) ----------
export const CONVOY = [{ name: 'A', arrive: 0, len: 100 }, { name: 'B', arrive: 0, len: 10 }, { name: 'C', arrive: 0, len: 10 }];
export const FIFO = simulate(CONVOY, 'fifo'), SJF = simulate(CONVOY, 'sjf');
export const FIFO_T = turnaround(CONVOY, FIFO), SJF_T = turnaround(CONVOY, SJF);

// ---------- 3.2: B and C arrive just after A starts ----------
export const LATE = [{ name: 'A', arrive: 0, len: 100 }, { name: 'B', arrive: 10, len: 10 }, { name: 'C', arrive: 10, len: 10 }];
export const SJF_LATE = simulate(LATE, 'sjf'), STCF = simulate(LATE, 'stcf');
export const SJF_LATE_T = turnaround(LATE, SJF_LATE), STCF_T = turnaround(LATE, STCF);

// ---------- 3.3: three equal jobs, round robin against SJF ----------
export const EQUAL = [{ name: 'A', arrive: 0, len: 5 }, { name: 'B', arrive: 0, len: 5 }, { name: 'C', arrive: 0, len: 5 }];
export const RR_Q = 1;
export const RR = simulate(EQUAL, 'rr', RR_Q), SJF_EQ = simulate(EQUAL, 'sjf');
export const RR_R = response(EQUAL, RR), SJF_EQ_R = response(EQUAL, SJF_EQ), RR_T = turnaround(EQUAL, RR), SJF_EQ_T = turnaround(EQUAL, SJF_EQ);

// ---------- 3.4: MLFQ (hypothetical slices per level and boost period) ----------
export const LEVELS = [{ q: 10 }, { q: 20 }, { q: 40 }];        // ms per slice, top level first
export const BOOST = 200;                                        // ms between priority boosts
export const RULES = [
  "Jika prioritas A lebih tinggi daripada B, A berjalan.",
  "Jika dua pekerjaan berprioritas sama, mereka bergiliran (round robin).",
  "Pekerjaan baru dimulai pada prioritas tertinggi.",
  "Begitu sebuah pekerjaan menghabiskan jatah waktunya pada suatu tingkat (bagaimanapun ia membaginya), ia turun satu tingkat.",
  "Setelah periode S tertentu, setiap pekerjaan kembali ke tingkat teratas (priority boost).",
];
// the figure: a long CPU-bound job sinks level by level; an interactive one (short bursts, then waits) stays on top;
// at the boost both are back on top
export const mlfqAt = t => { const u = t / RUN.k_mlfq, sink = Math.min(2, Math.floor(ss(0.05, 0.72, u) * 3)); const boost = u > 0.8; return { long: boost ? 0 : sink, boost: gb(u, 0.8, 0.84, 0.95, 0.99), hop: frac(u * 12), fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 3.5: proportional share ----------
export const TICKETS = { A: 75, B: 25 };
export const TOTAL = TICKETS.A + TICKETS.B;
export const DRAWS = 40;
// the lottery's winning tickets, fixed at build (a seeded generator), so every loop draws the same ones
let seed = 2026; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const WINNERS = Array.from({ length: DRAWS }, () => Math.floor(rand() * TOTAL));
export const winnerOf = k => (k < TICKETS.A ? 'A' : 'B');
export const winsA = n => WINNERS.slice(0, n).filter(k => winnerOf(k) === 'A').length;
export const shareAt = t => { const n = Math.min(DRAWS, Math.floor(DRAWS * ss(0.04, 0.85, t / RUN.k_share))); return { n, last: n ? WINNERS[n - 1] : -1, a: winsA(n) }; };
// Linux's weights for nice levels (sched_prio_to_weight): each step is about 1.25×
export const WEIGHT = { '-10': 9548, '-5': 3121, 0: 1024, 1: 820, 5: 335, 10: 110 };
export const cpuShare = (a, b) => WEIGHT[a] / (WEIGHT[a] + WEIGHT[b]);
