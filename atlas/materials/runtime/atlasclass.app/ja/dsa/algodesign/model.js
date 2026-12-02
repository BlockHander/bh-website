// Algorithm design: every program the pages quote (Python) and the figure runs, as its source and a JS run of the
// same steps through ../film.js. Every number the text, the readout and the plates quote is computed here.
import { film, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

// ---------- 7.1 divide and conquer: exponentiation by squaring ----------
export const POWER = [
  "def power(x, n):",
  "    if n == 0:",
  "        return 1",
  "    h = power(x, n // 2)      # one half",
  "    if n % 2 == 0:",
  "        return h * h",
  "    return h * h * x",
];
export const PX = 3, PN = 13;
// the calls from the top, each with its n, its value and the multiplications it does
export function power(x, n) {
  const calls = []; for (let k = n; ; k = Math.floor(k / 2)) { calls.push({ n: k }); if (k === 0) break; }
  let mults = 0;
  for (let d = calls.length - 1; d >= 0; d--) {
    const C = calls[d];
    if (C.n === 0) { C.val = 1; C.m = 0; continue; }
    const h = calls[d + 1].val; C.h = h;
    C.val = C.n % 2 === 0 ? h * h : h * h * x; C.m = C.n % 2 === 0 ? 1 : 2; mults += C.m;
  }
  return { calls, mults, val: calls[0].val };
}
export const PW = power(PX, PN);
export const PW_W = 3.0;   // the call tiles' width (in slots)
function powerFilm() {
  const f = film(), C = PW.calls, RC = 4.4;
  const tile = d => `power(${PX}, ${C[d].n})`;
  f.snap({ ro: `${PX}^${PN}：${PN}個を掛けるか、問題を半分にするか`, line: { m: 0 } });
  C.forEach((c, d) => {
    f.set('c' + d, { c: 0, r: d * 1.3, v: tile(d), w: PW_W, hue: 'red', flat: true });
    if (d) { f.set('c' + (d - 1), { hue: 'paper' }); f.edge('k' + d, { a: 'c' + (d - 1), b: 'c' + d, dir: true, hue: 'ink' }); }
    f.snap({ ro: d === 0 ? `power(${PX}, ${c.n}) を呼ぶ` : `${C[d - 1].n} // 2 = ${c.n}: call power(${PX}, ${c.n})`, line: { m: c.n === 0 ? 2 : 3 } });
  });
  const notes = [];
  for (let d = C.length - 1; d >= 0; d--) {
    const c = C[d];
    f.paint('paper', C.map((_, k) => 'c' + k)).set('c' + d, { hue: 'red' }).set('r' + d, { c: RC, r: d * 1.3, v: c.val.toLocaleString('en-US'), w: 3.2, hue: 'blue', flat: true, from: d < C.length - 1 ? [RC, (d + 1) * 1.3] : undefined });
    if (c.n) notes.push(N('m' + d, c.n % 2 ? `${c.h}·${c.h}·${PX}` : `${c.h}·${c.h}`, RC + 2.2, d * 1.3, 'mark'));
    f.snap({ ro: c.n === 0 ? "n = 0：1 を返す" : c.n % 2 ? `n = ${c.n} は奇数：掛け算 ${c.m} 回` : `n = ${c.n} は偶数：掛け算 ${c.m} 回`, notes: [...notes], line: { m: c.n === 0 ? 2 : c.n % 2 ? 6 : 5 } });
  }
  f.paint('paper', C.map((_, k) => 'c' + k));
  f.snap({ ro: `${PX}^${PN} = ${PW.val.toLocaleString('en-US')}
掛け算 ${PW.mults} 回（1つずつ掛けると ${PN - 1} 回）`, notes }).hold(3);
  return f.F;
}

// ---------- 7.2 greedy: interval scheduling (the eleven activities of CLRS 16.1) ----------
export const IVS = [[1, 4], [3, 5], [0, 6], [5, 7], [3, 9], [5, 9], [6, 10], [8, 11], [8, 12], [2, 14], [12, 16]];
export const IV_SC = 0.6, IV_DY = 0.95, TILE = 0.8;
export const GREEDY = [
  "def schedule(intervals):",
  "    chosen, free_at = [], 0",
  "    for s, f in sorted(intervals, key=lambda iv: iv[1]):",
  "        if s >= free_at:          # starts after the last one ends",
  "            chosen.append((s, f))",
  "            free_at = f",
  "    return chosen",
];
export function schedule(ivs) { const chosen = [], log = []; let free = 0; for (const [s, e] of [...ivs].sort((a, b) => a[1] - b[1])) { const take = s >= free; if (take) { chosen.push([s, e]); free = e; } log.push({ s, e, take, free }); } return { chosen, log }; }
export const SCH = schedule(IVS);
// the most intervals any one moment is inside (how many rooms all of them would need)
export const maxOverlap = ivs => Math.max(...ivs.flatMap(([s]) => [ivs.filter(([a, b]) => a <= s && s < b).length]));
function greedyFilm() {
  const f = film(), X = t => t * IV_SC;
  IVS.forEach(([s, e], k) => f.set('i' + k, { c: X((s + e) / 2), r: k * IV_DY, v: `${s}–${e}`, w: (e - s) * IV_SC / TILE, flat: true }));
  const bar = t => f.edge('fa', { a: [X(t), -0.7], b: [X(t), (IVS.length - 1) * IV_DY + 0.6], hue: 'red' });
  bar(0); f.snap({ ro: `1つの部屋への ${IVS.length} 件の申し込み、終了時刻順`, line: { m: 1 } });
  SCH.log.forEach(({ s, e, take, free }, k) => {
    f.set('i' + k, { hue: 'red' }).snap({ ro: `${s}–${e}：${s} に始まる、部屋は ${k ? SCH.log[k - 1].free : 0} に空く`, line: { m: 3 } });
    f.set('i' + k, { hue: take ? 'blue' : 'dark' }); if (take) bar(free);
    f.snap({ ro: take ? `${s}–${e} を採用：部屋は ${e} に空く` : `${s}–${e} は重なる：飛ばす`, line: { m: take ? 5 : 2 } });
  });
  f.snap({ ro: `${SCH.chosen.length} meetings: ${SCH.chosen.map(([s, e]) => `${s}–${e}`).join(', ')}` }).hold(3);
  return f.F;
}

// ---------- 7.3 when greedy fails: making change ----------
export const COINS = [1, 3, 4], AMT = 6;
export const COIN_DP = [
  "def min_coins(coins, amount):",
  "    best = [0] + [float(\"inf\")] * amount",
  "    for a in range(1, amount + 1):",
  "        for c in coins:",
  "            if c <= a and best[a - c] + 1 < best[a]:",
  "                best[a] = best[a - c] + 1",
  "    return best[amount]",
];
export function greedyChange(coins, a) { const out = []; const cs = [...coins].sort((x, y) => y - x); for (const c of cs) while (a >= c) { out.push(c); a -= c; } return out; }
export function minCoins(coins, amt) { const best = [0], pick = [0]; for (let a = 1; a <= amt; a++) { best[a] = Infinity; for (const c of coins) if (c <= a && best[a - c] + 1 < best[a]) { best[a] = best[a - c] + 1; pick[a] = c; } } const used = []; for (let a = amt; a > 0; a -= pick[a]) used.push(pick[a]); return { best, pick, used }; }
export const GC = greedyChange(COINS, AMT), MC = minCoins(COINS, AMT);
export const COIN_TOP = -2.4, COIN_BOT = 2.4;
function coinFilm() {
  const f = film(), best = [0];
  let rem = AMT;
  f.snap({ ro: `コイン ${COINS.join(', ')} で ${AMT} をつくる` });
  GC.forEach((c, k) => { rem -= c; f.set('g' + k, { c: k, r: COIN_TOP, v: c, hue: 'red', shape: 'node' }); f.snap({ ro: `貪欲：入る最大のコイン ${c}、残り ${rem}` }); });
  f.paint('dark', GC.map((_, k) => 'g' + k)).snap({ ro: `貪欲：コイン ${GC.length} 枚` });
  f.set('b0', { c: 0, r: 0, v: 0, hue: 'blue' }).snap({ ro: "best[0] = 0：コイン0枚で0をつくれる", line: { m: 1 } });
  for (let a = 1; a <= AMT; a++) {
    const from = COINS.filter(c => c <= a).map(c => a - c);
    f.paint('paper', Object.keys(Object.fromEntries(best.map((_, k) => ['b' + k, 1]))));
    for (const b of from) f.set('b' + b, { hue: 'blue' });
    best[a] = MC.best[a]; f.set('b' + a, { c: a, r: 0, v: best[a], hue: 'red' });
    f.snap({ ro: `best[${a}] = 1 + min(${from.map(b => `best[${b}]`).join(', ')}) = ${best[a]}`, line: { m: 5 } });
  }
  f.paint('paper', best.map((_, k) => 'b' + k));
  let a = AMT;
  MC.used.forEach((c, k) => { f.set('b' + a, { hue: 'red' }); a -= c; f.set('o' + k, { c: k, r: COIN_BOT, v: c, hue: 'blue', shape: 'node', from: [a + c, 0] }); f.snap({ ro: `${a + c} は ${a} から、${c} のコインで来た` }); });
  f.snap({ ro: `最適：${MC.used.join(' + ')}、コイン ${MC.used.length} 枚（貪欲：${GC.length}）` }).hold(3);
  return f.F;
}

// ---------- 7.4 overlapping subproblems: Fibonacci ----------
export const FIB = [
  "def fib(n):",
  "    if n < 2:",
  "        return n",
  "    return fib(n - 1) + fib(n - 2)",
];
export const FIB_MEMO = [
  "from functools import cache",
  '',
  "@cache                     # remember every answer",
  "def fib(n):",
  "    if n < 2:",
  "        return n",
  "    return fib(n - 1) + fib(n - 2)",
];
export const FN = 5;
export const fibVal = n => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };
export const naiveCalls = n => 2 * fibVal(n + 1) - 1;   // C(n) = 1 + C(n−1) + C(n−2), C(0) = C(1) = 1
export const memoCalls = n => n < 2 ? 1 : 2 * n - 1;
// the call tree of fib(FN): nodes in call order, leaves spaced evenly, parents over the middle of their children
export function fibTree(n) {
  const nodes = []; let leaf = 0;
  const go = (k, d, parent) => { const me = { id: 'n' + nodes.length, k, d, parent }; nodes.push(me); if (k < 2) me.x = leaf++; else { const a = go(k - 1, d + 1, me.id), b = go(k - 2, d + 1, me.id); me.kids = [a.id, b.id]; me.x = (a.x + b.x) / 2; } return me; };
  go(n, 0, null);
  // the calls a memo makes: a repeat of a k ≥ 2 already computed is a hit, and its subtree is never called
  const seen = new Set(), memo = new Set(), hits = new Set(), byId = Object.fromEntries(nodes.map(x => [x.id, x]));
  const visit = id => { const x = byId[id]; memo.add(id); if (x.k >= 2 && seen.has(x.k)) { hits.add(id); return; } for (const c of x.kids || []) visit(c); seen.add(x.k); };
  visit('n0');
  return { nodes, memo, hits, byId };
}
export const FT = fibTree(FN);
export const FIB_SX = 1.05, FIB_DY = 1.4;
function fibFilm() {
  const f = film(), { nodes, memo, hits } = FT, done = {};
  const at = x => ({ c: x.x * FIB_SX, r: x.d * FIB_DY });
  f.snap({ ro: `fib(${FN})、自分自身を呼ぶ` });
  for (const x of nodes) {
    f.paint('paper', nodes.filter(y => f.get(y.id)).map(y => y.id));
    f.set(x.id, { ...at(x), v: x.k, shape: 'node', hue: 'red' }); if (x.parent) f.edge('e' + x.id, { a: x.parent, b: x.id, hue: 'ink' });
    done[x.k] = (done[x.k] || 0) + 1;
    f.snap({ ro: done[x.k] > 1 ? `fib(${x.k}) をもう一度呼ぶ：これで ${done[x.k]} 回目` : `fib(${x.k}) を呼ぶ` });
  }
  const firstOf = {}; for (const x of nodes) if (!(x.k in firstOf)) firstOf[x.k] = x.id;
  f.paint('paper'); for (const x of nodes) if (firstOf[x.k] !== x.id) f.set(x.id, { hue: 'dark' });
  f.snap({ ro: `呼び出し ${nodes.length} 回、うち ${nodes.filter(x => firstOf[x.k] !== x.id).length} 回は計算済みの仕事のやり直し` }).hold(1);
  f.paint('paper'); for (const x of nodes) if (!memo.has(x.id)) { f.del(x.id); f.unedge('e' + x.id); } for (const id of hits) f.set(id, { hue: 'blue' });
  f.snap({ ro: `キャッシュあり：呼び出し ${memo.size} 回
${hits.size} 回はキャッシュから返答（青）` }).hold(3);
  return f.F;
}

// ---------- 7.5 a table: longest common subsequence (the strings of CLRS 15.4) ----------
export const LX = 'ABCBDAB', LY = 'BDCABA';
export const LCS = [
  "def lcs(x, y):",
  "    m, n = len(x), len(y)",
  "    L = [[0] * (n + 1) for _ in range(m + 1)]",
  "    for i in range(1, m + 1):",
  "        for j in range(1, n + 1):",
  "            if x[i - 1] == y[j - 1]:",
  "                L[i][j] = L[i - 1][j - 1] + 1",
  '            else:',
  "                L[i][j] = max(L[i - 1][j], L[i][j - 1])",
  "    return L[m][n]",
];
export function lcs(x, y) {
  const m = x.length, n = y.length, L = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) L[i][j] = x[i - 1] === y[j - 1] ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);
  // walk back: a match goes diagonally; otherwise toward the larger neighbor, up on a tie
  const path = [], out = []; let i = m, j = n;
  while (i > 0 && j > 0) { path.push([i, j]); if (x[i - 1] === y[j - 1]) { out.unshift(x[i - 1]); i--; j--; } else if (L[i - 1][j] >= L[i][j - 1]) i--; else j--; }
  return { L, len: L[m][n], str: out.join(''), path };
}
export const LC = lcs(LX, LY);
const tid = (i, j) => `t${i}_${j}`;
function lcsFilm({ rows = false } = {}) {
  const f = film(), m = LX.length, n = LY.length, L = LC.L;
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) if (!i || !j) f.set(tid(i, j), { c: j, r: i, v: 0, hue: 'base' });
  f.snap({ ro: `0行目と0列目：空の文字列は何とも一致しない`, line: { m: 2 } });
  const cell = (i, j) => { const match = LX[i - 1] === LY[j - 1]; f.set(tid(i, j), { c: j, r: i, v: L[i][j], hue: 'red' }); return match; };
  for (let i = 1; i <= m; i++) {
    if (rows) { for (let j = 1; j <= n; j++) f.set(tid(i, j), { c: j, r: i, v: L[i][j], hue: LX[i - 1] === LY[j - 1] ? 'blue' : 'paper' }); f.snap({ ro: `行 ${i}：${LX.slice(0, i)} と ${LY} を比べる` }); continue; }
    for (let j = 1; j <= n; j++) {
      const reads = LX[i - 1] === LY[j - 1] ? [[i - 1, j - 1]] : [[i - 1, j], [i, j - 1]];
      for (const [a, b] of reads) f.set(tid(a, b), { hue: 'blue' });
      const match = cell(i, j);
      f.snap({ ro: match ? `${LX[i - 1]} = ${LY[j - 1]}：斜め + 1 = ${L[i][j]}` : `${LX[i - 1]} ≠ ${LY[j - 1]}：max(上, 左) = ${L[i][j]}`, line: { m: match ? 6 : 8 } });
      for (const [a, b] of reads) f.set(tid(a, b), { hue: !a || !b ? 'base' : 'paper' }); f.set(tid(i, j), { hue: 'paper' });
    }
  }
  const got = [];
  for (const [i, j] of LC.path) { const match = LX[i - 1] === LY[j - 1]; f.set(tid(i, j), { hue: match ? 'red' : 'blue' }); if (match) got.unshift(LX[i - 1]); if (!rows) f.snap({ ro: match ? `${LX[i - 1]}：答えの一部、斜めに進む` : "一致なし：大きいほうの隣へ進む" }); }
  f.snap({ ro: `最長共通部分列：${LC.str}、長さ ${LC.len}` }).hold(rows ? 4 : 3);
  return f.F;
}

// ---------- 7.6 0/1 knapsack ----------
export const ITEMS = [['A', 1, 1], ['B', 3, 4], ['C', 4, 5], ['D', 5, 7]];   // name, weight, value
export const CAP = 7;
export const KNAP = [
  "def knapsack(items, cap):",
  "    K = [[0] * (cap + 1) for _ in range(len(items) + 1)]",
  "    for i, (w, v) in enumerate(items, 1):",
  "        for c in range(cap + 1):",
  "            K[i][c] = K[i - 1][c]            # leave item i",
  "            if w <= c:                       # or take it",
  "                K[i][c] = max(K[i][c], K[i - 1][c - w] + v)",
  "    return K[-1][cap]",
];
export function knapsack(items, cap) {
  const K = [Array(cap + 1).fill(0)];
  items.forEach(([, w, v], k) => { const i = k + 1; K[i] = []; for (let c = 0; c <= cap; c++) { K[i][c] = K[i - 1][c]; if (w <= c) K[i][c] = Math.max(K[i][c], K[i - 1][c - w] + v); } });
  const take = []; let c = cap; for (let i = items.length; i > 0; i--) if (K[i][c] !== K[i - 1][c]) { take.unshift(items[i - 1][0]); c -= items[i - 1][1]; }
  return { K, best: K[items.length][cap], take };
}
export const KS = knapsack(ITEMS, CAP);
// greedy by value per unit of weight, for comparison
export function ratioGreedy(items, cap) { const out = []; let w = 0, v = 0; for (const it of [...items].sort((a, b) => b[2] / b[1] - a[2] / a[1])) if (w + it[1] <= cap) { out.push(it[0]); w += it[1]; v += it[2]; } return { out, w, v }; }
export const KG = ratioGreedy(ITEMS, CAP);
// every subset, for the check: 2^n of them
export const bruteKnap = (items, cap) => { let best = 0; for (let s = 0; s < 1 << items.length; s++) { let w = 0, v = 0; items.forEach((it, k) => { if (s >> k & 1) { w += it[1]; v += it[2]; } }); if (w <= cap) best = Math.max(best, v); } return best; };
const kid = (i, c) => `k${i}_${c}`;
function knapFilm() {
  const f = film(), K = KS.K;
  for (let c = 0; c <= CAP; c++) f.set(kid(0, c), { c, r: 0, v: 0, hue: 'base' });
  f.snap({ ro: "0行目：品物なし、価値なし", line: { m: 1 } });
  ITEMS.forEach(([name, w, v], k) => {
    const i = k + 1;
    for (let c = 0; c <= CAP; c++) {
      const reads = [[i - 1, c], ...(w <= c ? [[i - 1, c - w]] : [])];
      for (const [a, b] of reads) f.set(kid(a, b), { hue: 'blue' });
      f.set(kid(i, c), { c, r: i, v: K[i][c], hue: 'red' });
      const took = w <= c && K[i - 1][c - w] + v > K[i - 1][c];
      f.snap({ ro: w > c ? `${name}（重さ ${w}）は ${c} に入らない` : `${c} の中の ${name}：${K[i - 1][c]} を残すか、取る ${K[i - 1][c - w]} + ${v} = ${K[i - 1][c - w] + v}${took ? "：取る" : ''}`, line: { m: w > c ? 4 : 6 } });
      for (const [a, b] of reads) f.set(kid(a, b), { hue: a ? 'paper' : 'base' }); f.set(kid(i, c), { hue: 'paper' });
    }
  });
  let c = CAP;
  for (let i = ITEMS.length; i > 0; i--) { const t = K[i][c] !== K[i - 1][c]; f.set(kid(i, c), { hue: t ? 'red' : 'blue' }); f.snap({ ro: t ? `${ITEMS[i - 1][0]} を取った：${c} − ${ITEMS[i - 1][1]} = ${c - ITEMS[i - 1][1]} が残る` : `${ITEMS[i - 1][0]} は取らなかった` }); if (t) c -= ITEMS[i - 1][1]; }
  f.snap({ ro: `最大の価値 ${KS.best}：${KS.take.join(' + ')}` }).hold(3);
  return f.F;
}

// ---------- 7.7 P and NP: checking a 3-coloring ----------
export const CV = { A: [0, 1.5], B: [2.5, 0], C: [2.5, 3], D: [5, 0], E: [5, 3], F: [7.5, 1.5] };
export const CE = [['A', 'B'], ['A', 'C'], ['B', 'C'], ['B', 'D'], ['C', 'D'], ['C', 'E'], ['D', 'E'], ['D', 'F'], ['E', 'F']];
export const COLOR = { A: 'red', B: 'blue', C: 'dark', D: 'red', E: 'blue', F: 'dark' };
export const VERIFY = [
  "def is_coloring(edges, color):",
  "    for u, v in edges:",
  "        if color[u] == color[v]:",
  "            return False",
  "    return True",
];
export const verify = (E, col) => E.every(([u, v]) => col[u] !== col[v]);
export const NV = Object.keys(CV).length;
// how many colorings brute force would try: 3^n (exact for small n, by powers of ten for big)
export const tries = n => 3 ** n;
export function colorings(V, E) { let ok = 0; const names = Object.keys(V); for (let s = 0; s < 3 ** names.length; s++) { const col = {}; let t = s; for (const v of names) { col[v] = t % 3; t = Math.floor(t / 3); } if (verify(E, col)) ok++; } return ok; }
function pnpFilm() {
  const f = film();
  for (const v in CV) f.set('v' + v, { c: CV[v][0], r: CV[v][1], v, shape: 'node' });
  for (const [u, v] of CE) f.edge('e' + u + v, { a: 'v' + u, b: 'v' + v, hue: 'ink' });
  f.snap({ ro: "頂点を3色で塗る。\n同じ色の2頂点を結ぶ辺がない" });
  for (const v in CV) f.set('v' + v, { hue: COLOR[v] });
  f.snap({ ro: "提案された答え", line: { m: 0 } });
  CE.forEach(([u, v], k) => { f.edge('e' + u + v, { hue: 'red' }).snap({ ro: `${u}–${v} を確認：${COLOR[u]} と ${COLOR[v]}`, line: { m: 2 } }); f.edge('e' + u + v, { hue: 'blue' }); });
  f.snap({ ro: `${CE.length} 回の確認：正しい彩色`, line: { m: 4 } }).hold(3);
  return f.F;
}

export const FILMS = { cover: lcsFilm({ rows: true }), power: powerFilm(), greedy: greedyFilm(), coins: coinFilm(), fib: fibFilm(), lcs: lcsFilm(), knap: knapFilm(), pnp: pnpFilm() };
export const STEP = { cover: 1.2, power: 1.4, greedy: 1.0, coins: 1.5, fib: 0.9, lcs: 0.7, knap: 0.8, pnp: 1.1 };
export const STILL = { cover: 10, power: 12, greedy: 23, coins: 16, fib: 17, lcs: 50, knap: 37, pnp: 11 };
export const at = clock(FILMS, STEP, STILL);
