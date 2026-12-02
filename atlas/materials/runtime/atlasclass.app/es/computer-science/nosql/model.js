// Alternative databases and data warehouses (IB Computer Science A3.4, HL): every number the pages quote and the figure
// draws. Every data set is hypothetical and small enough to check by hand: a growing shop's traffic, customers as
// documents, keys hashed into buckets, a friendship graph, a sales cube, shopping baskets, rows sharded across servers.
// Each scene reads one clock (seconds) through U(s, key), its place in its own loop; reduced motion holds STILL.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { title: 16, scale: 16, doc: 14, kv: 14, graph: 16, column: 14, spatial: 14, warehouse: 16, etl: 16, olap: 18, mining: 16, shard: 16, cap: 20 };
export const STILL = { title: 2, scale: 13, doc: 9, kv: 10, graph: 11, column: 10, spatial: 10, warehouse: 12, etl: 12.5, olap: 7, mining: 11, shard: 11, cap: 6.5 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
export const stage = (u, n) => { const k = Math.min(n - 1, Math.floor(u * n)); return { k, w: u * n - k }; };
const sum = a => a.reduce((x, y) => x + y, 0);
const n0 = v => Math.round(v).toLocaleString('en-US');

// ---------- opener: one customer in four data models; a light passes from one to the next ----------
export const SHAPES = ['key–value', 'document', 'column-family', 'graph'];
export const titleAt = u => { const { k, w } = stage(u, 4); return { k, on: gb(w, 0.02, 0.15, 0.85, 0.98) }; };

// ---------- scaling: demand grows; one bigger server hits its ceiling, more small servers keep up ----------
export const SCALE = { demand: [1000, 2000, 4000, 8000, 16000], big: 6000, node: 2000 };
SCALE.up = SCALE.demand.map(d => Math.min(d, SCALE.big));                      // what one server can serve
SCALE.out = SCALE.demand.map(d => Math.ceil(d / SCALE.node));                  // small servers needed
SCALE.dropped = SCALE.demand.map(d => Math.max(0, d - SCALE.big));
export const scaleAt = u => { const { k, w } = stage(u, SCALE.demand.length); return { k, w, grow: ss(0.05, 0.4, w) }; };

// ---------- document store: customers as JSON documents ----------
export const DOCS = [
  { _id: 'c1', name: "Ana", email: 'ana@example.com', orders: [{ id: 'o1', total: 24.5, items: ['pen', 'pad'] }, { id: 'o2', total: 8.0, items: ['ink'] }] },
  { _id: 'c2', name: "Ben", phone: '555-0142', orders: [] },
  { _id: 'c3', name: "Cai", email: 'cai@example.com', vip: true, orders: [{ id: 'o3', total: 61.25, items: ['pen', 'ink', 'tape'] }] },
];
DOCS.fields = DOCS.map(d => Object.keys(d).length);
DOCS.spent = DOCS.map(d => sum(d.orders.map(o => o.total)));
DOCS.json = JSON.stringify(DOCS[0], null, 2).split('\n');
// the first document opens: its nested orders slide out of it
export const docAt = u => ({ open: gb(u, 0.15, 0.4, 0.8, 0.95), hit: gb(u, 0.45, 0.55, 0.8, 0.9) });

// ---------- key–value store: hash(key) mod 4 picks the bucket ----------
export const KV = { buckets: 4, keys: ['user:17', 'cart:17', 'session:a9f', 'user:42', 'cart:42', 'page:/home'] };
export const hash = k => [...k].reduce((h, c) => h + c.charCodeAt(0), 0);
KV.h = KV.keys.map(hash); KV.b = KV.h.map(h => h % KV.buckets);
KV.vals = ['{name: "Ana"}', '[pen, ink]', 'logged in 09:14', '{name: "Ben"}', '[]', '<html>…'];
// keys arrive one by one and drop into their bucket; then one GET goes straight to its bucket
export const kvAt = u => ({ k: ss(0.04, 0.7, u) * KV.keys.length, get: gb(u, 0.74, 0.8, 0.9, 0.97), show: gb(u, 0, 0.02, 0.95, 0.99) });

// ---------- graph database: friends of friends ----------
export const G = { names: ["Ana", "Ben", "Cai", "Dee", "Eli", "Fay", "Gus"], edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6]] };
G.adj = G.names.map((_, i) => G.edges.flatMap(([a, b]) => a === i ? [b] : b === i ? [a] : []));
// breadth-first from Ana: the hop at which each person is reached
{ const hop = G.names.map(() => -1); hop[0] = 0; const q = [0]; while (q.length) { const v = q.shift(); for (const w of G.adj[v]) if (hop[w] < 0) { hop[w] = hop[v] + 1; q.push(w); } } G.hop = hop; }
G.h1 = G.names.filter((_, i) => G.hop[i] === 1); G.h2 = G.names.filter((_, i) => G.hop[i] === 2);
export const graphAt = u => ({ h: ss(0.1, 0.35, u) + ss(0.45, 0.7, u), fade: ss(0.92, 0.99, u) });

// ---------- column-family / columnar storage: reading one column ----------
export const COL = { rows: 1e6, cols: 8, bytes: 8, show: [6, 8] };
COL.table = COL.rows * COL.cols * COL.bytes; COL.one = COL.rows * COL.bytes; COL.ratio = COL.table / COL.one;
COL.mb = b => b / 1e6;
export const colAt = u => { const h = u < 0.5 ? 0 : 1, w = (u - h / 2) * 2; return { h, scan: ss(0.08, 0.8, w), fade: ss(0.9, 0.98, w) }; };

// ---------- spatial: points within a radius, with a grid index ----------
let seed = 31; const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
export const SP = { size: 10, cell: 2, c: [6.1, 3.9], r: 1.8, n: 36 };
SP.pts = Array.from({ length: SP.n }, () => [+(rand() * SP.size).toFixed(2), +(rand() * SP.size).toFixed(2)]);
SP.inside = SP.pts.map(p => Math.hypot(p[0] - SP.c[0], p[1] - SP.c[1]) <= SP.r);
SP.hits = SP.inside.filter(Boolean).length;
// grid cells overlapping the circle's bounding square: only the points in them are checked
{ const lo = c => Math.floor(Math.max(0, c - SP.r) / SP.cell), hi = c => Math.floor(Math.min(SP.size - 1e-9, c + SP.r) / SP.cell);
  SP.cells = []; for (let i = lo(SP.c[0]); i <= hi(SP.c[0]); i++) for (let j = lo(SP.c[1]); j <= hi(SP.c[1]); j++) SP.cells.push([i, j]);
  SP.cand = SP.pts.map(p => SP.cells.some(([i, j]) => Math.floor(p[0] / SP.cell) === i && Math.floor(p[1] / SP.cell) === j));
  SP.checked = SP.cand.filter(Boolean).length; }
SP.grid = SP.size / SP.cell;
export const spAt = u => ({ cells: gb(u, 0.1, 0.25, 0.88, 0.96), ring: gb(u, 0.3, 0.45, 0.88, 0.96), hits: gb(u, 0.5, 0.6, 0.88, 0.96) });

// ---------- warehouse: nightly loads from three operational systems ----------
export const WH = { src: [['Shop tills', 1200], ['Website', 5400], ['Mobile app', 800]], nights: 30 };
WH.night = sum(WH.src.map(s => s[1])); WH.total = WH.night * WH.nights;
export const whAt = u => { const t = ss(0.03, 0.93, u) * 5; return { night: Math.min(5, Math.floor(t)), w: t - Math.floor(t), fade: ss(0.95, 0.995, u) }; };

// ---------- ETL: four source records, extracted, transformed, loaded ----------
export const ETL = { rate: 1.1, src: [
  { from: 'EU shop', date: '03/11/2026', amount: '€20.00', email: 'ana@example.com' },
  { from: "tienda de EE. UU.", date: '11/03/2026', amount: '$15.50', email: 'ANA@EXAMPLE.COM' },
  { from: "App", date: '2026-11-04', amount: '$9.99', email: 'ben@example.com' },
  { from: "tienda de EE. UU.", date: '11/05/2026', amount: '', email: 'cai@example.com' }] };
// the rules: EU dates are day/month, US month/day, the app ISO already; euros to dollars at the (hypothetical) rate;
// emails lower-cased to match customers; a record with no amount is rejected, not guessed
const iso = (d, from) => { if (/^\d{4}-/.test(d)) return d; const [a, b, y] = d.split('/'); return from === 'EU shop' ? `${y}-${b}-${a}` : `${y}-${a}-${b}`; };
const usd = a => a.startsWith('€') ? +(+a.slice(1) * ETL.rate).toFixed(2) : +a.slice(1);
ETL.out = ETL.src.map(r => r.amount ? { date: iso(r.date, r.from), usd: usd(r.amount), customer: r.email.toLowerCase() } : null);
ETL.loaded = ETL.out.filter(Boolean); ETL.rejected = ETL.out.filter(r => !r).length;
ETL.total = +sum(ETL.loaded.map(r => r.usd)).toFixed(2); ETL.customers = new Set(ETL.loaded.map(r => r.customer)).size;
export const etlAt = u => { const t = ss(0.03, 0.9, u) * 3; return { t, stage: Math.min(2, Math.floor(t)), fade: ss(0.94, 0.99, u) }; };

// ---------- OLAP: a cube of sales (product × region × quarter), sliced and rolled up ----------
export const CUBE = { prod: ["Plumas", "Libretas", "Tinta"], reg: ["Norte", "Sur"], qtr: ['Q1', 'Q2', 'Q3', 'Q4'] };
CUBE.v = CUBE.prod.map((_, p) => CUBE.reg.map((_, r) => CUBE.qtr.map((_, q) => 20 + 10 * p + 6 * r + [0, 8, 3, 12][q] + ((p + 2 * r + q) % 3) * 4)));
CUBE.slice = 1;                                                     // Q2
CUBE.sliceT = CUBE.prod.map((_, p) => CUBE.reg.map((_, r) => CUBE.v[p][r][CUBE.slice]));
CUBE.byProdYear = CUBE.prod.map((_, p) => sum(CUBE.reg.map((_, r) => sum(CUBE.v[p][r]))));
CUBE.byQtr = CUBE.qtr.map((_, q) => sum(CUBE.prod.map((_, p) => sum(CUBE.reg.map((_, r) => CUBE.v[p][r][q])))));
CUBE.total = sum(CUBE.byProdYear); CUBE.sliceTotal = sum(CUBE.sliceT.flat());
CUBE.cells = CUBE.prod.length * CUBE.reg.length * CUBE.qtr.length;
export const olapAt = u => { const { k, w } = stage(u, 3); return { k, w, on: gb(w, 0.05, 0.25, 0.8, 0.97) }; };

// ---------- data mining: association rules in shopping baskets ----------
export const MINE = { baskets: [['bread', 'butter', 'milk'], ['bread', 'butter'], ['milk', 'eggs'], ['bread', 'jam'], ['bread', 'butter', 'eggs'], ['milk', 'butter'], ['bread', 'butter', 'jam'], ['eggs', 'jam']], a: 'bread', b: 'butter' };
{ const n = MINE.baskets.length, has = x => MINE.baskets.filter(t => t.includes(x)).length, both = MINE.baskets.filter(t => t.includes(MINE.a) && t.includes(MINE.b)).length;
  Object.assign(MINE, { n, nA: has(MINE.a), nB: has(MINE.b), both }); MINE.support = both / n; MINE.conf = both / MINE.nA; MINE.lift = MINE.conf / (MINE.nB / n); }
export const mineAt = u => ({ k: ss(0.05, 0.6, u) * MINE.n, rule: gb(u, 0.65, 0.72, 0.92, 0.98) });

// ---------- distributed: twelve rows sharded by key mod 3, each shard copied to the next node ----------
export const SHARD = { rows: 12, nodes: 3, rf: 2 };
SHARD.home = Array.from({ length: SHARD.rows }, (_, i) => (i + 1) % SHARD.nodes);
SHARD.per = SHARD.rows / SHARD.nodes; SHARD.held = SHARD.per * SHARD.rf;
export const shardAt = u => ({ k: ss(0.04, 0.45, u) * SHARD.rows, copy: gb(u, 0.5, 0.62, 0.92, 0.98), fail: gb(u, 0.68, 0.72, 0.88, 0.92) });

// ---------- CAP: a partition between two replicas; a write arrives at A ----------
export const CAP = { x0: 5, x1: 7 };
// first half: consistency first (A refuses the write); second half: availability first (A accepts, B serves the old value,
// and after the link heals B catches up: eventual consistency)
export function capAt(u) {
  const h = u < 0.5 ? 0 : 1, w = (u - h / 2) * 2, cut = gb(w, 0.1, 0.18, 0.75, 0.83), write = gb(w, 0.25, 0.35, 0.65, 0.72);
  const a = h && w > 0.35 && w < 0.95 ? CAP.x1 : CAP.x0, b = h && w > 0.84 && w < 0.95 ? CAP.x1 : CAP.x0;
  return { h, w, cut, write, a, b, refused: !h && w > 0.35 && w < 0.7, stale: h && w > 0.45 && w < 0.75, sync: h && w > 0.83 && w < 0.95 };
}
export const N0 = n0;
