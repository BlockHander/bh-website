// Hash tables: every program the pages quote (Python) and the figure runs, as its source and a JS run of the same steps
// through ../film.js. Every number the text, the readout and the plates quote is computed here. Buckets are slots in a
// row; a chain hangs down from its bucket, one node per row, joined by next arrows.
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

const mod = (a, m) => ((a % m) + m) % m;

// ---------- opener and 3.2: separate chaining, h(k) = k mod 7 ----------
export const CH_M = 7, CH_KEYS = [50, 700, 76, 85, 92, 73, 101];
export const hDiv = (k, m) => k % m;
// insert at the end of each chain (so the chains read in insertion order)
export function chainTable(keys, m) { const T = Array.from({ length: m }, () => []); for (const k of keys) T[hDiv(k, m)].push(k); return T; }
export const CH_TABLE = chainTable(CH_KEYS, CH_M);
export const CHAIN_DY = 1.3;   // rows between chain nodes
function chainInsertFilm() {
  const f = film(), T = Array.from({ length: CH_M }, () => []);
  f.snap({ ro: `m = ${CH_M} cubetas, h(k) = k mod ${CH_M}` });
  CH_KEYS.forEach((k, i) => {
    const b = hDiv(k, CH_M), id = 'k' + k, depth = T[b].length + 1;
    f.set(id, { c: b, r: -1.6, v: k, hue: 'red', from: [CH_M / 2, -3] });
    f.snap({ ptr: [P('b', `${k} mod ${CH_M} = ${b}`, b, 0, 'red', 0, 'down')], ro: `h(${k}) = ${k} mod ${CH_M} = ${b}` });
    f.set(id, { r: depth * CHAIN_DY });
    f.edge('e' + id, { a: T[b].length ? 'k' + T[b].at(-1) : [b, 0.45], b: id, dir: true });
    T[b].push(k);
    f.snap({ ptr: [P('b', `bucket ${b}`, b, 0, 'red', 0, 'down')], ro: `la cubeta ${b} contiene ${T[b].join(', ')}
α = ${i + 1}/${CH_M} = ${((i + 1) / CH_M).toFixed(2)}` });
    f.set(id, { hue: 'paper' });
  });
  f.snap({ ro: `${CH_KEYS.length} llaves en ${CH_M} cubetas
cadena más larga ${Math.max(...T.map(c => c.length))}` }).hold(3);
  return f.F;
}

// ---------- 3.1 hashing a string ----------
export const STR = 'cab', STR_M = 11, STR_BASE = 31;
export const HASH = [
  "def string_hash(s, m):",
  "    h = 0",
  "    for ch in s:",
  "        h = 31 * h + ord(ch)",
  "    return h % m",
];
// Horner's rule, step by step (Python's ints never overflow, so this is exact)
export function stringHash(s, m, base = STR_BASE) { const steps = []; let h = 0; for (const ch of s) { h = base * h + ch.charCodeAt(0); steps.push({ ch, code: ch.charCodeAt(0), h }); } return { steps, h, bucket: h % m }; }
export const SH = stringHash(STR, STR_M);
export const ANAGRAMS = ['cab', 'abc', 'bca'].map(s => ({ s, ...stringHash(s, STR_M), sum: [...s].reduce((a, c) => a + c.charCodeAt(0), 0) }));
export const SH_ROW = 3.4;   // the bucket row, below the characters
function stringFilm() {
  const f = film(), chars = [...STR];
  chars.forEach((ch, i) => f.set('c' + i, { c: i * 1.4, r: 0, v: `'${ch}'` }));
  f.set('h', { c: 6, r: 0, v: 0, w: 2.2, hue: 'blue' });
  f.snap({ ro: `aplicar hash a "${STR}" en ${STR_M} cubetas
h = 0` });
  SH.steps.forEach((st, i) => {
    f.paint('paper', chars.map((_, j) => 'c' + j)).set('c' + i, { hue: 'red', v: st.code });
    f.snap({ line: { m: 3 }, ro: `ord('${st.ch}') = ${st.code}`, ptr: [P('i', 'ch', i * 1.4, 0)] });
    f.set('h', { v: st.h });
    f.snap({ line: { m: 3 }, ro: `h = 31 × ${i ? SH.steps[i - 1].h : 0} + ${st.code} = ${st.h}`, ptr: [P('i', 'ch', i * 1.4, 0)] });
  });
  f.paint('paper', chars.map((_, j) => 'c' + j)).set('h', { c: SH.bucket, r: SH_ROW, v: STR, w: 1, hue: 'red' });
  f.snap({ line: { m: 4 }, ro: `${SH.h} mod ${STR_M} = ${SH.bucket}
"${STR}" va en la cubeta ${SH.bucket}` }).hold(2);
  chars.forEach((ch, i) => f.set('c' + i, { v: `'${ch}'` }));
  f.set('h', { c: 6, r: 0, v: 0, w: 2.2, hue: 'blue' }).snap({ ro: `h = 0` });
  return f.F;
}

// ---------- 3.2 searching a chain ----------
export const SEARCH = [
  "def search(table, key):",
  "    for k in table[hash(key) % len(table)]:",
  "        if k == key:",
  "            return True",
  "    return False",
];
export const CH_FIND = [92, 43];
export const chainProbes = (T, m, k) => { const c = T[hDiv(k, m)], i = c.indexOf(k); return i >= 0 ? i + 1 : c.length; };
export const CH_PROBES = CH_FIND.map(k => ({ k, bucket: hDiv(k, CH_M), probes: chainProbes(CH_TABLE, CH_M, k), found: CH_TABLE[hDiv(k, CH_M)].includes(k) }));
function chainSearchFilm() {
  const f = film();
  CH_TABLE.forEach((chain, b) => chain.forEach((k, d) => { f.set('k' + k, { c: b, r: (d + 1) * CHAIN_DY, v: k }); f.edge('e' + k, { a: d ? 'k' + chain[d - 1] : [b, 0.45], b: 'k' + k, dir: true }); }));
  f.snap({ ro: `α = ${CH_KEYS.length}/${CH_M} = ${(CH_KEYS.length / CH_M).toFixed(2)}` });
  for (const q of CH_PROBES) {
    const b = q.bucket, chain = CH_TABLE[b];
    f.set('q', { c: CH_M + 1.2, r: 0, v: q.k, hue: 'blue' });
    f.snap({ ptr: [P('b', `bucket ${b}`, b, 0, 'blue', 0, 'down')], line: { m: 1 }, ro: `buscar ${q.k}: h = ${q.k} mod ${CH_M} = ${b}` });
    for (let d = 0; d < chain.length; d++) {
      f.paint('paper', CH_KEYS.map(k => 'k' + k));
      for (let j = 0; j < d; j++) f.set('k' + chain[j], { hue: 'dark' });
      f.set('k' + chain[d], { hue: 'red' });
      f.snap({ ptr: [P('b', `bucket ${b}`, b, 0, 'blue', 0, 'down')], line: { m: 2 }, ro: `comparar ${chain[d]}
sondeos ${d + 1}` });
      if (chain[d] === q.k) { f.set('k' + chain[d], { hue: 'blue' }).snap({ ptr: [P('b', `bucket ${b}`, b, 0, 'blue', 0, 'down')], line: { m: 3 }, ro: `se encontró ${q.k} tras ${d + 1} sondeos` }); break; }
    }
    if (!q.found) f.snap({ ptr: [P('b', `bucket ${b}`, b, 0, 'blue', 0, 'down')], line: { m: 4 }, ro: `${q.k} ausente: ${q.probes} sondeos, la cadena completa` });
    f.paint('paper', CH_KEYS.map(k => 'k' + k)).hold(1);
  }
  f.del('q').snap({ ro: '' });
  return f.F;
}

// ---------- 3.3 open addressing: linear probing, h(k) = k mod 10 ----------
export const LP_M = 10, LP_KEYS = [42, 12, 32, 15, 25, 7];
export const PROBE = [
  "def insert(table, key):",
  "    m = len(table)",
  "    i = key % m",
  "    while table[i] is not None:",
  "        i = (i + 1) % m        # next slot",
  "    table[i] = key",
];
export function linearProbe(keys, m) {
  const T = Array(m).fill(null), probes = [];
  for (const k of keys) { let i = k % m, p = 1; while (T[i] !== null) { i = (i + 1) % m; p++; } T[i] = k; probes.push({ k, at: i, probes: p, home: k % m }); }
  return { T, probes };
}
export const LP = linearProbe(LP_KEYS, LP_M);
// the run of occupied slots holding the home slot of 42: the primary cluster
export const LP_CLUSTER = (() => { let a = LP_KEYS[0] % LP_M, b = a; while (LP.T[b + 1] !== null && b + 1 < LP_M) b++; return [a, b]; })();
function probeFilm() {
  const f = film(), T = Array(LP_M).fill(null);
  f.snap({ ro: `m = ${LP_M}, h(k) = k mod ${LP_M}` });
  for (const k of LP_KEYS) {
    let i = k % LP_M, p = 1; const id = 'k' + k;
    f.set(id, { c: i, r: -1.5, v: k, hue: 'red', from: [LP_M / 2, -3] });
    f.snap({ ptr: [P('i', 'i', i, 0, 'red', 0)], line: { m: 2 }, ro: `insertar ${k}: casilla de origen ${i}` });
    while (T[i] !== null) {
      f.set('k' + T[i], { hue: 'dark' });
      i = (i + 1) % LP_M; p++;
      f.set(id, { c: i });
      f.snap({ ptr: [P('i', 'i', i, 0, 'red', 0)], line: { m: 4 }, ro: `casilla ocupada: probar ${i}
sondeos ${p}` });
    }
    T[i] = k; f.set(id, { r: 0, hue: 'blue' });
    f.snap({ ptr: [P('i', 'i', i, 0, 'red', 0)], line: { m: 5 }, ro: p > 1 ? `${k} en la casilla ${i} tras ${p} sondeos` : `${k} en la casilla ${i} tras 1 sondeo` });
    f.paint('paper');
  }
  f.paint('red', LP_KEYS.filter(k => { const at = LP.T.indexOf(k); return at >= LP_CLUSTER[0] && at <= LP_CLUSTER[1]; }).map(k => 'k' + k));
  f.snap({ ro: `un cúmulo llena las casillas ${LP_CLUSTER[0]}–${LP_CLUSTER[1]}`, notes: [N('cl', "cúmulo primario", (LP_CLUSTER[0] + LP_CLUSTER[1]) / 2 - 0.8, 1.4, 'board')] }).hold(3);
  return f.F;
}

// ---------- 3.4 deleting under open addressing: tombstones ----------
export const DEL_KEY = 12, DEL_FIND = 32;
export const TOMB = 'DEL';
export function probeSearch(T, m, k) { let i = k % m, p = 0; const seen = []; while (T[i] !== null) { p++; seen.push(i); if (T[i] === k) return { at: i, probes: p, seen }; i = (i + 1) % m; } return { at: -1, probes: p + 1, seen }; }
// with a tombstone in 12's slot, search for 32 still reaches it; with the slot emptied, it stops short
export const TOMB_T = LP.T.map(v => v === DEL_KEY ? TOMB : v), EMPTY_T = LP.T.map(v => v === DEL_KEY ? null : v);
export const WITH_TOMB = probeSearch(TOMB_T, LP_M, DEL_FIND), WITHOUT = probeSearch(EMPTY_T, LP_M, DEL_FIND);
function tombFilm() {
  const f = film();
  LP.T.forEach((k, i) => { if (k !== null) f.set('k' + k, { c: i, r: 0, v: k }); });
  f.snap({ ro: `eliminar ${DEL_KEY} y luego buscar ${DEL_FIND}` });
  const at = LP.T.indexOf(DEL_KEY);
  f.set('k' + DEL_KEY, { hue: 'red' }).snap({ ro: `${DEL_KEY} está en la casilla ${at}` });
  f.set('k' + DEL_KEY, { v: TOMB, hue: 'dark' }).snap({ ro: `casilla ${at}: una lápida, no está vacía` });
  f.set('q', { c: LP_M + 1, r: 0, v: DEL_FIND, hue: 'blue' });
  WITH_TOMB.seen.forEach((i, p) => {
    f.paint('paper', LP_KEYS.filter(k => k !== DEL_KEY).map(k => 'k' + k));
    const id = LP.T[i] === DEL_KEY ? 'k' + DEL_KEY : 'k' + LP.T[i];
    if (LP.T[i] !== DEL_KEY) f.set(id, { hue: LP.T[i] === DEL_FIND ? 'blue' : 'red' });
    f.snap({ ptr: [P('i', 'i', i, 0)], ro: `buscar ${DEL_FIND}: casilla ${i}${LP.T[i] === DEL_KEY ? " es una lápida: seguir adelante" : LP.T[i] === DEL_FIND ? ": encontrado" : ` holds ${LP.T[i]}`}
sondeos ${p + 1}` });
  });
  f.hold(2);
  f.del('q').paint('paper', LP_KEYS.filter(k => k !== DEL_KEY).map(k => 'k' + k)).set('k' + DEL_KEY, { v: DEL_KEY, hue: 'paper' }).snap({ ro: '' });
  return f.F;
}

// ---------- 3.5 resizing: rehash into twice the buckets ----------
export const RS_KEYS = [5, 9, 14, 3], RS_M = 4, RS_MAX = 0.75, RS_ROW2 = 4.2;
export function resizeRun(keys, m, max) {
  let T = Array.from({ length: m }, () => []), n = 0; const log = [];
  for (const k of keys) {
    if ((n + 1) / m > max) { const old = T; m *= 2; T = Array.from({ length: m }, () => []); for (const c of old) for (const x of c) T[x % m].push(x); log.push({ resize: m, moved: n }); }
    T[k % m].push(k); n++; log.push({ k, m, at: k % m, alpha: n / m });
  }
  return { T, m, log };
}
export const RS = resizeRun(RS_KEYS, RS_M, RS_MAX);
function resizeFilm() {
  const f = film(); let m = RS_M, T = Array.from({ length: m }, () => []), n = 0, row = 0;
  f.snap({ ro: `m = ${m}; cambiar de tamaño cuando α pasaría de ${RS_MAX}` });
  const place = () => T.forEach((c, b) => c.forEach((x, d) => f.set('k' + x, { c: b, r: row + (d + 1) * 1.2 })));
  for (const k of RS_KEYS) {
    if ((n + 1) / m > RS_MAX) {
      f.snap({ ro: `insertar ${k} haría α = ${n + 1}/${m} = ${((n + 1) / m).toFixed(2)}
primero: duplicar a ${2 * m} cubetas` });
      const old = T; m *= 2; T = Array.from({ length: m }, () => []); row = RS_ROW2;
      for (const c of old) for (const x of c) { T[x % m].push(x); f.set('k' + x, { hue: 'red' }); place(); f.snap({ n: { b: m }, ro: `volver a aplicar hash a ${x}: ${x} mod ${m} = ${x % m}` }); f.set('k' + x, { hue: 'paper' }); }
    }
    T[k % m].push(k); n++;
    f.set('k' + k, { v: k, hue: 'blue', from: [k % m, row - 1.6] }); place();
    f.snap({ n: { b: row ? m : 0 }, ro: `${k} mod ${m} = ${k % m}
α = ${n}/${m} = ${(n / m).toFixed(2)}` });
    f.set('k' + k, { hue: 'paper' });
  }
  f.hold(3);
  return f.F;
}

// ---------- 3.6 expected probes against the load factor ----------
// chaining (CLRS, simple uniform hashing): unsuccessful 1 + α, successful 1 + α/2; linear probing (Knuth 1963):
// unsuccessful ½(1 + 1/(1 − α)²), successful ½(1 + 1/(1 − α))
export const COST = [
  { k: 'cu', name: "encadenamiento, fallo", f: a => 1 + a },
  { k: 'cs', name: "encadenamiento, acierto", f: a => 1 + a / 2 },
  { k: 'lu', name: "sondeo lineal, fallo", f: a => 0.5 * (1 + 1 / (1 - a) ** 2) },
  { k: 'ls', name: "sondeo lineal, acierto", f: a => 0.5 * (1 + 1 / (1 - a)) },
];
export const COST_A = [0.5, 0.75, 0.9];
export const COST_RUN = 16;
export const costAlpha = s => s.reduced ? 0.75 : 0.05 + 0.85 * (0.5 - 0.5 * Math.cos(2 * Math.PI * frac(s.c / COST_RUN)));

// ---------- 3.7 the birthday problem: collisions come early ----------
export const BDAY_M = 365;
export const pNoCollision = (n, m = BDAY_M) => { let p = 1; for (let i = 0; i < n; i++) p *= (m - i) / m; return p; };
export const BDAY_HALF = (() => { let n = 1; while (1 - pNoCollision(n) < 0.5) n++; return n; })();
export const BDAY_RUN = 14;
export const bdayN = s => s.reduced ? BDAY_HALF : 1 + 59 * (0.5 - 0.5 * Math.cos(2 * Math.PI * frac(s.c / BDAY_RUN)));
// how many keys before a collision is likely in m buckets: about √(πm/2) on average
export const meanFirst = m => Math.sqrt(Math.PI * m / 2);

export const FILMS = { cover: chainInsertFilm(), string: stringFilm(), chain: chainSearchFilm(), probe: probeFilm(), tomb: tombFilm(), resize: resizeFilm() };
export const STEP = { cover: 1.2, string: 1.5, chain: 1.2, probe: 1.0, tomb: 1.5, resize: 1.4 };
export const STILL = { cover: 15, string: 7, chain: 5, probe: 17, tomb: 6, resize: 9 };
export const at = clock(FILMS, STEP, STILL);
