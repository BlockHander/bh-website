// Computer systems and networks: every number the pages quote and the figure draws. Networks are graphs (named
// devices at [x, y], links as pairs); paths, routes, cuts and timings are computed from them here, never typed.
// Every network, file, task and job is hypothetical and says so. Each scene reads one clock (seconds) through
// T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

// ---------- graphs ----------
export const ekey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
const adj = (G, down = []) => {
  const out = Object.fromEntries(Object.keys(G.at).map(k => [k, []])), off = new Set(down);
  for (const [a, b] of G.links) if (!off.has(ekey(a, b)) && !off.has(a) && !off.has(b)) { out[a].push(b); out[b].push(a); }
  return out;
};
// every path from a to b (no device twice), fewest hops first
export function paths(G, a, b, down = []) {
  const A = adj(G, down), out = [];
  const go = p => { const n = p[p.length - 1]; if (n === b) { out.push(p); return; } for (const m of A[n]) if (!p.includes(m)) go([...p, m]); };
  go([a]);
  return out.sort((p, q) => p.length - q.length);
}
// the route a router table would pick: fewest hops (breadth first, links in the order listed); null if none
export function route(G, a, b, down = []) {
  const A = adj(G, down), prev = { [a]: null }, q = [a];
  while (q.length) { const n = q.shift(); if (n === b) break; for (const m of A[n]) if (!(m in prev)) { prev[m] = n; q.push(m); } }
  if (!(b in prev)) return null;
  const p = []; for (let n = b; n !== null; n = prev[n]) p.unshift(n);
  return p;
}
export const connected = (G, a, b, down = []) => !!route(G, a, b, down);
// links whose failure alone cuts a off from b
export const critical = (G, a, b) => G.links.map(([x, y]) => ekey(x, y)).filter(k => !connected(G, a, b, [k]));
// the fewest links that must fail to cut a from b: try every set of 1, 2, 3 … links
export function minCut(G, a, b) {
  const L = G.links.map(([x, y]) => ekey(x, y));
  const pick = (k, from, set) => k === 0 ? !connected(G, a, b, set) : L.slice(from).some((e, i) => pick(k - 1, from + i + 1, [...set, e]));
  for (let k = 1; k <= L.length; k++) if (pick(k, 0, [])) return k;
  return 0;
}
const len2 = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
export const pathLen = (G, p) => p.slice(1).reduce((s, n, i) => s + len2(G.at[p[i]], G.at[n]), 0);
// the point d along a path (clamped), and which hop it is on
export function along(G, p, d) {
  let i = 0;
  for (; i < p.length - 1; i++) { const l = len2(G.at[p[i]], G.at[p[i + 1]]); if (d <= l || i === p.length - 2) { const t = Math.min(Math.max(d / l, 0), 1), A = G.at[p[i]], B = G.at[p[i + 1]]; return { x: A[0] + (B[0] - A[0]) * t, y: A[1] + (B[1] - A[1]) * t, hop: i, t }; } d -= l; }
  return { x: G.at[p[0]][0], y: G.at[p[0]][1], hop: 0, t: 0 };
}
export const pathText = p => p.join(' → ');

export const RUN = { packets: 18, devices: 12, routing: 18, bw: 24, internet: 16, packet: 14, tcp: 20, web: 14, fault: 16, redund: 26, par: 15, speed: 18, dist: 16 };
export const STILL = { packets: 8.2, devices: 9.6, routing: 2.6, bw: 9, internet: 10, packet: 5.9, tcp: 12.4, web: 6.2, fault: 8.4, redund: 3.2, par: 9.5, speed: 13.6, dist: 8.4 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// ---------- the opener: a message in six packets, three routes, reassembled ----------
export const MSG = "HELLO, WORLD";
export const CHUNK = 2;
export const CHUNKS = Array.from({ length: MSG.length / CHUNK }, (_, i) => MSG.slice(i * CHUNK, i * CHUNK + CHUNK));
export const NET0 = {
  at: { S: [-8, 0], a: [-4.4, 2.9], b: [-4, 0], c: [-4.4, -2.9], d: [0, 3.3], e: [0.4, 0.1], f: [0, -3.1], g: [4.4, 2.5], h: [4, -2.5], D: [8, 0] },
  links: [['S', 'a'], ['S', 'b'], ['S', 'c'], ['a', 'b'], ['b', 'c'], ['a', 'd'], ['b', 'e'], ['c', 'f'], ['d', 'e'], ['e', 'f'], ['d', 'g'], ['e', 'g'], ['e', 'h'], ['f', 'h'], ['g', 'D'], ['h', 'D']],
  kind: { S: 'laptop', D: 'server' },
};
// each packet's route, chosen packet by packet (routing is dynamic): the network does not keep them together
export const ROUTES0 = [['S', 'a', 'd', 'e', 'f', 'h', 'D'], ['S', 'b', 'e', 'g', 'D'], ['S', 'c', 'f', 'h', 'D'], ['S', 'a', 'b', 'e', 'd', 'g', 'D'], ['S', 'b', 'e', 'h', 'D'], ['S', 'a', 'd', 'g', 'D']];
export const PK = { t0: 0.8, gap: 0.5, v: 3.0 };
export const SENT = ROUTES0.map((_, i) => PK.t0 + PK.gap * i);
export const ARRIVE = ROUTES0.map((p, i) => SENT[i] + pathLen(NET0, p) / PK.v);
export const ORDER = ARRIVE.map((t, i) => [t, i]).sort((a, b) => a[0] - b[0]).map(([, i]) => i);   // packet indices by arrival
export const RANK = ORDER.reduce((r, i, k) => (r[i] = k, r), []);
export const T_SORT = Math.max(...ARRIVE) + 1.2, T_DONE = T_SORT + 1.6;

// ---------- 4.1 devices, a system, a network ----------
export const DEVICES = [['laptop', 'computer'], ['tablet', 'tablet'], ['server', 'server'], ['router', 'router'], ['sensor', "cảm biến thông minh"]];
export const devicesAt = t => { const u = t / RUN.devices; return { show: DEVICES.map((_, i) => gb(u, 0.02 + i * 0.05, 0.07 + i * 0.05, 0.93, 0.99)), links: gb(u, 0.36, 0.48, 0.93, 0.99), plate: gb(u, 0.56, 0.66, 0.93, 0.99), flow: u > 0.48 && u < 0.92 ? (u - 0.48) / 0.44 : -1 }; };
export const DEV_LINKS = [[0, 3], [1, 3], [2, 3], [4, 3], [0, 2]];

// ---------- 4.1 paths and routing: every path from A to B in a small network ----------
export const NET1 = {
  at: { A: [-6, 0], C: [-2, 2.6], D: [-2, -2.6], E: [2, 2.6], F: [2, -2.6], B: [6, 0] },
  links: [['A', 'C'], ['A', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'F'], ['E', 'B'], ['F', 'B']],
  kind: { A: 'laptop', B: 'server' },
};
export const PATHS1 = paths(NET1, 'A', 'B');
export const PER_PATH = RUN.routing / PATHS1.length;
export const routingAt = t => { const k = Math.min(PATHS1.length - 1, Math.floor(t / PER_PATH)), w = t - k * PER_PATH; return { k, p: PATHS1[k], d: Math.max(0, w - 0.6) * pathLen(NET1, PATHS1[k]) / (PER_PATH - 1.6), fade: gb(w / PER_PATH, 0, 0.08, 0.92, 1) }; };

// ---------- 4.1 bandwidth: one file, two links (hypothetical) ----------
// a tile is one megabit; a lane carries one tile a second, so lanes = megabits per second
export const BW = { file: 16, wide: 4, narrow: 1, t0: 1, travel: 2 };
export const sendTime = (mb, mbps) => mb / mbps;
export const BW_WIDE = sendTime(BW.file, BW.wide), BW_NARROW = sendTime(BW.file, BW.narrow);
// tile i of a link with `lanes` lanes: leaves at, lane, and how far through the pipe it is (0..1, >1 arrived)
export const tileAt = (i, lanes, t) => { const leave = BW.t0 + Math.floor(i / lanes); return { lane: i % lanes, leave, p: (t - leave) / BW.travel }; };
export const received = (lanes, t) => Array.from({ length: BW.file }, (_, i) => tileAt(i, lanes, t).p >= 1).filter(Boolean).length;

// ---------- 4.1 the Internet: networks joined to networks ----------
// three local networks (a home, a school, a business: hypothetical) and the routers that join them; a fourth joins
export const NET2 = {
  at: {
    X: [-3.2, 3.4], Y: [3.2, 3.4], Z: [0, 0.6], W: [6.8, 0.4],
    h: [-6.4, -0.6], h1: [-8.6, -3.2], h2: [-6.4, -3.6], ph: [-4.2, -3.4],
    s: [0, -2.4], s1: [-1.7, -4.8], s2: [1.7, -4.8],
    b: [4.2, -1.2], b1: [3.2, -4], b2: [5.4, -4],
    n: [9.4, -1.6], n1: [8.6, -4.2], n2: [10.6, -4],
  },
  links: [['X', 'Y'], ['X', 'Z'], ['Y', 'Z'], ['h', 'X'], ['h', 'Z'], ['s', 'Z'], ['b', 'Y'], ['b', 'Z'], ['h', 'h1'], ['h', 'h2'], ['s', 's1'], ['s', 's2'], ['b', 'b1'], ['b', 'b2'],
    ['ph', 'h'], ['W', 'Y'], ['W', 'Z'], ['n', 'W'], ['n', 'n1'], ['n', 'n2']],
  kind: { h1: 'laptop', h2: 'tablet', ph: 'phone', s1: 'laptop', s2: 'server', b1: 'laptop', b2: 'server', n1: 'sensor', n2: 'laptop', n: 'router', W: 'router' },
};
export const LOCAL = [['h', "mạng gia đình"], ['s', "mạng trường học"], ['b', "mạng doanh nghiệp"], ['n', "một mạng mới"]];
export const NEW_NODES = ['W', 'n', 'n1', 'n2'];
export const isNew = k => NEW_NODES.includes(k);
const without = nodes => ({ ...NET2, links: NET2.links.filter(([a, b]) => !nodes.includes(a) && !nodes.includes(b)) });
export const NET2_OLD = without(NEW_NODES);
export const NET2_PHONE = without([...NEW_NODES, 'ph']);
// the phone joins by connecting to the home router, then sends to the school's server (or, once it joins, the new network)
export const ROUTE2 = route(NET2_OLD, 'ph', 's2'), ROUTE2N = route(NET2, 'ph', 'n1');
// the figure names devices, not letters: a route in those words
const NAME2 = { ph: 'phone', h: "bộ định tuyến gia đình", s: "bộ định tuyến trường học", b: "bộ định tuyến doanh nghiệp", W: "bộ định tuyến mới", n: "bộ định tuyến của mạng mới", s2: "máy chủ trường học", n1: 'sensor' };
export const routeText2 = p => pathText(p.map(id => NAME2[id] || 'router'));
export const internetAt = t => { const u = t / RUN.internet; return { join: ss(0.06, 0.2, u), d: Math.max(0, t - 0.28 * RUN.internet) * 2.6, fade: gb(u, 0, 0.04, 0.92, 0.99) }; };
export const DEVICES2 = n => Object.keys(n.at).filter(k => !n.links.length || n.links.some(l => l.includes(k))).length;

// ---------- 4.1 a packet: a chunk of the data and the metadata to route it and reassemble it ----------
export const packetAt = t => { const u = t / RUN.packet, k = Math.min(CHUNKS.length - 1, Math.floor(u * CHUNKS.length / 0.9)), w = u * CHUNKS.length / 0.9 - k; return { u, k: u < 0.9 ? k : CHUNKS.length, w: u < 0.9 ? w : 1, fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 4.1 TCP and UDP: five packets each, packet 3 lost, 4 overtakes 2 ----------
export const TU = { n: 5, t0: 1, gap: 0.8, trip: [4.4, 6.4, 5.0, 4.2, 4.6], lost: 2, lostAt: 0.5, timeout: 4.4, back: 3.2 };
export const TU_SENT = Array.from({ length: TU.n }, (_, i) => TU.t0 + TU.gap * i);
export const TU_ARR = TU_SENT.map((s, i) => i === TU.lost ? Infinity : s + TU.trip[i]);
export const TU_ORDER = TU_ARR.map((t, i) => [t, i]).filter(([t]) => t < Infinity).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
// TCP: the receiver acknowledges what it has once the rest are in; the sender resends the missing packet
export const TCP_ACK = Math.max(...TU_ARR.filter(t => t < Infinity)) + 0.6;
export const TCP_RESEND = TCP_ACK + TU.back, TCP_DONE = TCP_RESEND + TU.trip[TU.lost];
export const UDP_DONE = Math.max(...TU_ARR.filter(t => t < Infinity));

// ---------- 4.1 the Web on the Internet ----------
export const NET3 = {
  at: { L: [-7, -2.6], r1: [-3.6, -1.4], r2: [0, -3.2], r3: [0, 0.2], r4: [3.6, -1.6], s1: [-2.2, 3.6], s2: [5.6, 3.2] },
  links: [['L', 'r1'], ['r1', 'r2'], ['r1', 'r3'], ['r2', 'r3'], ['r2', 'r4'], ['r3', 'r4'], ['r3', 's1'], ['r4', 's2']],
  kind: { L: 'laptop', s1: 'server', s2: 'server' },
};
export const REQ = route(NET3, 'L', 's2');
export const webAt = t => { const u = t / RUN.web, L = pathLen(NET3, REQ); return { click: ss(0.1, 0.16, u), req: ss(0.18, 0.46, u) * L, res: ss(0.5, 0.78, u) * L, page2: ss(0.78, 0.84, u), fade: gb(u, 0, 0.04, 0.95, 1) }; };

// ---------- 4.2 fault tolerance: a link fails, and later data take another route ----------
export const NET4 = {
  at: { A: [-7, 0], P: [-3.4, 2.6], Q: [-3.4, -2.6], R: [0.4, 2.6], S: [0.4, -2.6], U: [4, 0.4], B: [7.4, 0] },
  links: [['A', 'P'], ['A', 'Q'], ['P', 'R'], ['Q', 'S'], ['P', 'Q'], ['R', 'U'], ['S', 'U'], ['R', 'S'], ['U', 'B']],
  kind: { A: 'laptop', B: 'server' },
};
export const FAIL = { link: ekey('P', 'R'), at: 5, fix: 12.4, every: 0.7, v: 3.2 };
export const ROUTE4 = route(NET4, 'A', 'B'), ROUTE4F = route(NET4, 'A', 'B', [FAIL.link]);
export const failed = t => t >= FAIL.at && t < FAIL.fix;
// packet j leaves at j·every; its route is the one in use when it leaves; lost if the link fails under it
// packet j leaves at j·every on the route in use then. When the link fails, a packet on it is lost; one that has not
// reached it yet is sent on from the router before it by a different route (the route was never fixed in advance)
export const faultPackets = t => {
  const out = [];
  for (let j = 0; j * FAIL.every < RUN.fault - 1.2; j++) {
    const t0 = j * FAIL.every + 0.3;
    let r = failed(t0) ? ROUTE4F : ROUTE4, lost = false;
    const i = r.findIndex((n, k) => k < r.length - 1 && ekey(n, r[k + 1]) === FAIL.link);
    if (i >= 0 && t0 < FAIL.at && FAIL.at < FAIL.fix) {
      const d0 = pathLen(NET4, r.slice(0, i + 1)), d1 = pathLen(NET4, r.slice(0, i + 2)), df = (FAIL.at - t0) * FAIL.v;
      if (df < d0) r = [...r.slice(0, i), ...route(NET4, r[i], r[r.length - 1], [FAIL.link])];
      else if (df < d1 && t >= FAIL.at) lost = true;
    }
    const d = (t - t0) * FAIL.v;
    if (t < t0 || d > pathLen(NET4, r) || (lost && t > FAIL.at + 0.6)) continue;
    out.push({ j, r, d: lost ? Math.min(d, (FAIL.at - t0) * FAIL.v) : d, lost, rerouted: r !== ROUTE4 && t >= FAIL.at });   // blue only once the link has failed
  }
  return out;
};

// ---------- 4.2 redundancy: the same six devices, fewer links and more ----------
const SIX = { A: [-3, 0], P: [-1, 2], Q: [-1, -2], R: [1.2, 2], S: [1.2, -2], B: [3.2, 0] };
export const NETL = { at: SIX, links: [['A', 'P'], ['A', 'Q'], ['P', 'R'], ['R', 'B'], ['Q', 'S']], kind: { A: 'laptop', B: 'server' } };
export const NETR = { at: SIX, links: [['A', 'P'], ['A', 'Q'], ['P', 'R'], ['Q', 'S'], ['P', 'Q'], ['R', 'S'], ['R', 'B'], ['S', 'B']], kind: { A: 'laptop', B: 'server' } };
export const RED = [NETL, NETR].map(G => ({ links: G.links.length, paths: paths(G, 'A', 'B').length, critical: critical(G, 'A', 'B'), cut: minCut(G, 'A', 'B') }));
// the loop fails each link in turn: the left network's, then the right one's
export const RED_ALL = [...NETL.links.map(l => [0, ekey(...l)]), ...NETR.links.map(l => [1, ekey(...l)])];
export const redundAt = t => { const per = RUN.redund / RED_ALL.length, k = Math.min(RED_ALL.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, side: RED_ALL[k][0], link: RED_ALL[k][1], on: gb(w, 0.12, 0.25, 0.85, 0.97) }; };

// ---------- 4.3 sequential and parallel: three independent tasks, then a step that combines them ----------
export const TASKS = [['A', 50], ['B', 40], ['C', 30]];
export const COMBINE = 20;
export const SEQ_TIME = TASKS.reduce((s, [, d]) => s + d, 0) + COMBINE;                 // the sum of every step
// parallel on p processors: the best way to share the tasks out (tried every way), then the combining step
export function parTime(tasks, p, seq = 0) {
  let best = Infinity;
  const go = (i, load) => { if (i === tasks.length) { best = Math.min(best, Math.max(...load)); return; } for (let k = 0; k < p; k++) { load[k] += tasks[i][1]; go(i + 1, load); load[k] -= tasks[i][1]; } };
  go(0, Array(p).fill(0));
  return best + seq;
}
export const PAR3 = parTime(TASKS, 3, COMBINE), PAR2 = parTime(TASKS, 2, COMBINE);
export const speedup = (seq, par) => seq / par;
export const PAR_RATE = 12;                              // seconds of task time per second of the loop
export const parAt = t => ({ x: Math.max(0, t - 0.9) * PAR_RATE, fade: gb(t / RUN.par, 0, 0.04, 0.95, 1) });
// the layout drawn: [processor, start, length, name]
export const SEQ_BARS = (() => { let x = 0; const out = TASKS.map(([n, d]) => { const b = [0, x, d, n]; x += d; return b; }); out.push([0, x, COMBINE, 'combine']); return out; })();
export const PAR_BARS = [...TASKS.map(([n, d], k) => [k, 0, d, n]), [0, Math.max(...TASKS.map(([, d]) => d)), COMBINE, 'combine']];
// two processors: the longest task alone, the other two together
export const PAR2_BARS = [[0, 0, 50, 'A'], [1, 0, 40, 'B'], [1, 40, 30, 'C'], [0, 70, COMBINE, 'combine']];

// ---------- 4.3 speedup levels off: twelve equal tasks and a fixed sequential part (hypothetical) ----------
export const SP = { tasks: 12, each: 10, before: 10, after: 10, ns: [1, 2, 3, 4, 6, 12] };
SP.seq = SP.before + SP.after;
export const spTime = n => SP.seq + Math.ceil(SP.tasks / n) * SP.each;
export const SP_ONE = spTime(1), SP_CAP = SP_ONE / SP.seq;          // never reached: the sequential part alone
export const spAt = t => { const per = RUN.speed / SP.ns.length, k = Math.min(SP.ns.length - 1, Math.floor(t / per)), w = (t - k * per) / per; return { k, n: SP.ns[k], grow: ss(0.05, 0.4, w), fade: gb(w, 0, 0.06, 0.9, 1) }; };

// ---------- 4.3 distributed computing: one job split across eight computers (hypothetical) ----------
export const DIST = { parts: 8, hours: 80, combine: 1 };
DIST.one = DIST.hours; DIST.each = DIST.hours / DIST.parts; DIST.total = DIST.each + DIST.combine;
export const distAt = t => { const u = t / RUN.dist; return { out: ss(0.12, 0.3, u), work: ss(0.34, 0.6, u), back: ss(0.64, 0.8, u), done: ss(0.82, 0.86, u), fade: gb(u, 0, 0.04, 0.94, 1) }; };
