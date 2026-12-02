// Trees and heaps: every program the pages quote (Python) and the figure runs, as its source and a JS run of the same
// steps through ../film.js. Every number the text, the readout and the plates quote is computed here. A tree is laid
// out by in-order rank (x) and depth (y), so a binary search tree reads left to right in sorted order; a heap by its
// array index (level by level). Nodes are discs; branches are rods.
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

// ---------- a binary search tree: nodes { k, l, r } keyed by k ----------
export function bstInsert(T, k) {
  if (!T.root) { T.root = k; T.n[k] = { k, l: null, r: null }; return [k]; }
  let x = T.root; const path = [];
  for (;;) { path.push(x); const nd = T.n[x]; const side = k < x ? 'l' : 'r'; if (nd[side] === null) { nd[side] = k; T.n[k] = { k, l: null, r: null }; path.push(k); return path; } x = nd[side]; }
}
export const bst = keys => { const T = { root: null, n: {} }; for (const k of keys) bstInsert(T, k); return T; };
export const clone = T => JSON.parse(JSON.stringify(T));
export function inorder(T, x = T.root, out = []) { if (x === null || x === undefined) return out; inorder(T, T.n[x].l, out); out.push(x); inorder(T, T.n[x].r, out); return out; }
export function preorder(T, x = T.root, out = []) { if (x === null || x === undefined) return out; out.push(x); preorder(T, T.n[x].l, out); preorder(T, T.n[x].r, out); return out; }
export function postorder(T, x = T.root, out = []) { if (x === null || x === undefined) return out; postorder(T, T.n[x].l, out); postorder(T, T.n[x].r, out); out.push(x); return out; }
export function levelorder(T) { const out = [], q = T.root === null ? [] : [T.root]; while (q.length) { const x = q.shift(); out.push(x); for (const c of [T.n[x].l, T.n[x].r]) if (c !== null) q.push(c); } return out; }
export function depthOf(T, k) { let x = T.root, d = 0; while (x !== k) { x = k < x ? T.n[x].l : T.n[x].r; d++; } return d; }
export function height(T, x = T.root) { if (x === null || x === undefined) return -1; return 1 + Math.max(height(T, T.n[x].l), height(T, T.n[x].r)); }
export function searchPath(T, k) { const p = []; let x = T.root; while (x !== null) { p.push(x); if (x === k) return { path: p, found: true }; x = k < x ? T.n[x].l : T.n[x].r; } return { path: p, found: false }; }
// where every node sits: column = in-order rank × DX, row = depth × DY
export const DX = 1.1, DY = 1.45;
export function layout(T) { const pos = {}; inorder(T).forEach((k, i) => pos[k] = { c: i * DX, r: depthOf(T, k) * DY }); return pos; }
// draw a tree into a film: every node a disc, every parent–child link a rod
function drawTree(f, T, hue = {}) {
  const pos = layout(T), keys = Object.keys(T.n).map(Number);
  for (const k of keys) f.set('n' + k, { ...pos[k], v: k, shape: 'node', hue: hue[k] || 'paper' });
  for (const k of keys) for (const s of ['l', 'r']) { const c = T.n[k][s]; if (c !== null) f.edge(`e${c}`, { a: 'n' + k, b: 'n' + c, hue: 'ink' }); }
  return pos;
}
// remove from a film the edges a tree no longer has
function pruneEdges(f, T) { const has = new Set(Object.values(T.n).flatMap(nd => [nd.l, nd.r]).filter(c => c !== null).map(c => 'e' + c)); for (const id of Object.keys(f.F.at(-1)?.edges || {})) if (!has.has(id)) f.unedge(id); }

// ---------- opener: searching a BST ----------
export const KEYS = [50, 30, 70, 20, 40, 60, 80, 35, 65, 90];
export const TREE = bst(KEYS);
export const FIND_K = 65;
export const FIND = searchPath(TREE, FIND_K);
export const SEARCH = [
  "def search(node, key):",
  "    while node is not None:",
  "        if key == node.key:",
  "            return node",
  "        elif key < node.key:",
  "            node = node.left",
  '        else:',
  "            node = node.right",
  "    return None",
];
function coverFilm() {
  const f = film(); drawTree(f, TREE);
  f.snap({ ro: `buscar ${FIND_K}` });
  FIND.path.forEach((x, i) => {
    f.set('n' + x, { hue: x === FIND_K ? 'blue' : 'red' });
    if (i) f.edge('e' + x, { hue: 'red' });
    f.snap({ ro: x === FIND_K ? `se encontró ${FIND_K}: ${i + 1} comparaciones` : FIND_K < x ? `${FIND_K} < ${x}: ir a la izquierda
comparaciones ${i + 1}` : `${FIND_K} > ${x}: ir a la derecha
comparaciones ${i + 1}`, line: { m: x === FIND_K ? 3 : FIND_K < x ? 5 : 7 } });
  });
  f.hold(3);
  return f.F;
}

// ---------- 4.1 vocabulary: depth, height, levels ----------
export const H = height(TREE), N_NODES = KEYS.length;
export const LEAVES = KEYS.filter(k => TREE.n[k].l === null && TREE.n[k].r === null);
export const minHeight = n => Math.floor(Math.log2(n));
function termsFilm() {
  const f = film(); drawTree(f, TREE);
  const depth = Object.fromEntries(KEYS.map(k => [k, depthOf(TREE, k)])), W = (KEYS.length - 1) * DX;
  f.snap({ ro: `${N_NODES} nodos, altura ${H}` });
  for (let d = 0; d <= H; d++) {
    f.paint('paper'); KEYS.filter(k => depth[k] === d).forEach(k => f.set('n' + k, { hue: 'red' }));
    f.snap({ ro: KEYS.filter(k => depth[k] === d).length > 1 ? `profundidad ${d}: ${KEYS.filter(k => depth[k] === d).length} nodos` : `profundidad ${d}: 1 nodo`, notes: Array.from({ length: d + 1 }, (_, j) => N('d' + j, `depth ${j}`, W + 0.9, j * DY)) });
  }
  f.paint('paper'); LEAVES.forEach(k => f.set('n' + k, { hue: 'blue' }));
  f.snap({ ro: `${LEAVES.length} leaves: ${LEAVES.join(', ')}`, notes: Array.from({ length: H + 1 }, (_, j) => N('d' + j, `depth ${j}`, W + 0.9, j * DY)) }).hold(2);
  return f.F;
}

// ---------- 4.2 traversals ----------
export const TRAV_KEYS = [40, 20, 60, 10, 30, 50, 70];
export const TRAV = bst(TRAV_KEYS);
export const ORDERS = { pre: preorder(TRAV), in: inorder(TRAV), post: postorder(TRAV), level: levelorder(TRAV) };
export const INORDER = [
  "def inorder(node, out):",
  "    if node is None:",
  '        return',
  '    inorder(node.left, out)',
  '    out.append(node.key)',
  '    inorder(node.right, out)',
];
export const OUT_ROW = 4.6;
function travFilm() {
  const f = film(); drawTree(f, TRAV);
  f.snap({ ro: "en orden: subárbol izquierdo, nodo, subárbol derecho" });
  ORDERS.in.forEach((k, i) => {
    for (const j of ORDERS.in.slice(0, i)) f.set('n' + j, { hue: 'blue' });
    f.set('n' + k, { hue: 'red' }).set('o' + k, { c: i, r: OUT_ROW, v: k, hue: 'red', from: [layout(TRAV)[k].c, layout(TRAV)[k].r] });
    for (const j of ORDERS.in.slice(0, i)) f.set('o' + j, { hue: 'paper' });
    f.snap({ line: { m: 4 }, ro: `visitar ${k}
out = [${ORDERS.in.slice(0, i + 1).join(', ')}]` });
  });
  f.paint('blue', ORDERS.in.map(k => 'n' + k)).snap({ ro: "el recorrido en orden de un ABB: ordenado" }).hold(2);
  return f.F;
}

// ---------- 4.3 building a BST by insertion ----------
export const INS_KEYS = [45, 25, 65, 15, 35, 55, 75, 30];
export const INSERT = [
  "def insert(node, key):",
  "    if node is None:",
  "        return Node(key)",
  "    if key < node.key:",
  "        node.left = insert(node.left, key)",
  '    else:',
  "        node.right = insert(node.right, key)",
  "    return node",
];
export const INS_PATHS = (() => { const T = { root: null, n: {} }; return INS_KEYS.map(k => bstInsert(T, k)); })();
export const INS_TREE = bst(INS_KEYS);
function insertFilm() {
  const f = film(), T = { root: null, n: {} };
  f.snap({ ro: "un árbol vacío" });
  INS_KEYS.forEach(k => {
    const path = bstInsert(T, k), pos = layout(T);
    for (const x of Object.keys(T.n)) if (+x !== k) f.set('n' + x, { ...pos[x], hue: path.includes(+x) ? 'red' : 'paper' });
    f.set('n' + k, { ...pos[k], v: k, shape: 'node', hue: 'blue', from: [pos[k].c, -1.4] });
    if (path.length > 1) f.edge('e' + k, { a: 'n' + path.at(-2), b: 'n' + k });
    f.snap({ line: { m: 2 }, ro: path.length === 1 ? `insertar ${k}: 0 cotejos` : path.length === 2 ? `insertar ${k}: 1 cotejo
ruta ${path[0]}` : `insertar ${k}: ${path.length - 1} cotejos
ruta ${path.slice(0, -1).join(' → ')}` });
    f.paint('paper');
  });
  f.snap({ ro: `${INS_KEYS.length} llaves, altura ${height(INS_TREE)}` }).hold(2);
  return f.F;
}

// ---------- 4.4 deleting from a BST: the two-children case ----------
export const DEL_KEYS = [50, 30, 70, 20, 40, 60, 80, 65];
export const DEL_K = 50;
export function bstDelete(T0, k) {
  const T = clone(T0); let parent = null, x = T.root;
  while (x !== k) { parent = x; x = k < x ? T.n[x].l : T.n[x].r; }
  const nd = T.n[k], put = c => { if (parent === null) T.root = c; else T.n[parent][T.n[parent].l === k ? 'l' : 'r'] = c; };
  if (nd.l === null || nd.r === null) { put(nd.l ?? nd.r); delete T.n[k]; return { T, kind: nd.l === null && nd.r === null ? 'leaf' : 'one' }; }
  // two children: the successor is the leftmost node of the right subtree; it has no left child
  let sp = k, s = nd.r; while (T.n[s].l !== null) { sp = s; s = T.n[s].l; }
  if (sp !== k) { T.n[sp].l = T.n[s].r; T.n[s].r = nd.r; }
  T.n[s].l = nd.l; put(s); delete T.n[k];
  return { T, kind: 'two', succ: s, succParent: sp };
}
export const DEL_TREE = bst(DEL_KEYS), DEL = bstDelete(DEL_TREE, DEL_K);
function deleteFilm() {
  const f = film(); drawTree(f, DEL_TREE);
  f.snap({ ro: `eliminar ${DEL_K}: tiene dos hijos` });
  f.set('n' + DEL_K, { hue: 'red' }).snap({ ro: `el sucesor: la llave más pequeña
del subárbol derecho de ${DEL_K}` });
  let x = DEL_TREE.n[DEL_K].r;
  while (x !== null) { f.set('n' + x, { hue: x === DEL.succ ? 'blue' : 'dark' }); f.snap({ ro: x === DEL.succ ? `${x} no tiene hijo izquierdo: es el sucesor` : `${x}: ir a la izquierda` }); x = DEL_TREE.n[x].l; }
  f.paint('paper').set('n' + DEL_K, { hue: 'red', r: -1.6 });
  const pos = layout(DEL.T);
  for (const k of Object.keys(DEL.T.n)) f.set('n' + k, { ...pos[k], hue: +k === DEL.succ ? 'blue' : 'paper' });
  f.unedge('e' + DEL_K);
  pruneEdges(f, DEL.T);
  for (const k of Object.keys(DEL.T.n)) for (const s of ['l', 'r']) { const c = DEL.T.n[k][s]; if (c !== null) f.edge('e' + c, { a: 'n' + k, b: 'n' + c, hue: 'ink' }); }
  f.snap({ ro: `${DEL.succ} ocupa el lugar de ${DEL_K}
el hijo derecho de ${DEL.succ} sube` });
  f.del('n' + DEL_K).snap({ ro: `el recorrido en orden sigue ordenado:
${inorder(DEL.T).join(' ')}` }).hold(2);
  return f.F;
}

// ---------- 4.5 balance: a degenerate tree, and a rotation ----------
export const SORTED = [1, 2, 3, 4, 5, 6, 7];
export const CHAIN = bst(SORTED), BALANCED = bst([4, 2, 6, 1, 3, 5, 7]);
export const ROT_KEYS = [10, 20, 30];
// height bounds: AVL at most about 1.44 log2(n + 2); red-black at most 2 log2(n + 1)
export const avlBound = n => 1.44 * Math.log2(n + 2), rbBound = n => 2 * Math.log2(n + 1);
export const ROTATE = [
  "def rotate_left(x):",
  "    y = x.right",
  "    x.right = y.left",
  "    y.left = x",
  "    return y        # the new root of this subtree",
];
function balanceFilm() {
  const f = film(), T = { root: null, n: {} };
  f.snap({ ro: "insertar 10, 20, 30 en orden" });
  ROT_KEYS.forEach(k => {
    const path = bstInsert(T, k), pos = layout(T);
    for (const x of Object.keys(T.n)) f.set('n' + x, { ...pos[x], hue: 'paper' });
    f.set('n' + k, { ...pos[k], v: k, shape: 'node', hue: 'blue' });
    if (path.length > 1) f.edge('e' + k, { a: 'n' + path.at(-2), b: 'n' + k });
    f.snap({ ro: `insertar ${k}: altura ${height(T)}` });
  });
  f.set('n10', { hue: 'red' }).snap({ ro: "10: subárbol derecho de altura 1,\nizquierdo −1: desbalanceado por 2", line: { m: 0 } });
  f.set('n20', { hue: 'blue' }).snap({ ro: "y = x.right (20)", line: { m: 1 } });
  const R = bst([20, 10, 30]), pos = layout(R);
  for (const x of [10, 20, 30]) f.set('n' + x, pos[x]);
  f.unedge('e20').unedge('e30').edge('e10', { a: 'n20', b: 'n10' }).edge('e30', { a: 'n20', b: 'n30' });
  f.snap({ ro: "y.left = x: 20 es la raíz\naltura 1, y sigue en orden", line: { m: 3 } }).paint('paper').hold(2);
  f.unedge('e10').unedge('e30').del('n10').del('n20').del('n30').snap({ ro: '' });
  return f.F;
}

// ---------- 4.6 binary heaps: an array laid out as a tree ----------
export const HEAP = [2, 5, 3, 9, 6, 8, 4, 12, 10], HEAP_PUSH = 1;
export const parent = i => (i - 1) >> 1, left = i => 2 * i + 1, right = i => 2 * i + 2;
export const isHeap = a => a.every((v, i) => i === 0 || a[parent(i)] <= v);
export function push(a0, x) { const a = [...a0, x], swaps = []; let i = a.length - 1; while (i > 0 && a[parent(i)] > a[i]) { swaps.push([i, parent(i)]); [a[i], a[parent(i)]] = [a[parent(i)], a[i]]; i = parent(i); } return { a, swaps }; }
export function popMin(a0) { const a = [...a0], top = a[0], last = a.pop(), swaps = []; if (a.length) { a[0] = last; let i = 0; for (;;) { const l = left(i), r = right(i); let m = i; if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r; if (m === i) break; swaps.push([i, m]); [a[i], a[m]] = [a[m], a[i]]; i = m; } } return { a, top, swaps }; }
export const PUSHED = push(HEAP, HEAP_PUSH), POPPED = popMin(PUSHED.a);
export const PUSH_CODE = [
  "def push(heap, x):",
  '    heap.append(x)',
  "    i = len(heap) - 1",
  "    while i > 0 and heap[(i - 1) // 2] > heap[i]:",
  "        p = (i - 1) // 2",
  "        heap[i], heap[p] = heap[p], heap[i]   # sift up",
  "        i = p",
];
export const POP_CODE = [
  "def pop_min(heap):",
  "    top = heap[0]",
  "    heap[0] = heap[-1]",
  '    heap.pop()',
  "    i = 0",
  "    while True:",
  "        l, r, m = 2 * i + 1, 2 * i + 2, i",
  "        if l < len(heap) and heap[l] < heap[m]: m = l",
  "        if r < len(heap) and heap[r] < heap[m]: m = r",
  "        if m == i:",
  "            return top",
  "        heap[i], heap[m] = heap[m], heap[i]   # sift down",
  "        i = m",
];
// a heap node's place: level L = floor(log2(i + 1)), spread evenly across HW columns
export const HW = 8.8, HDY = 1.45, ARR_ROW = 6.4;
export const heapPos = i => { const L = Math.floor(Math.log2(i + 1)), k = i - (2 ** L - 1); return { c: (k + 0.5) * HW / 2 ** L - 0.5, r: L * HDY }; };
// heap films track values by slot: tile 'h<id>' carries a value, ids follow values as they swap
function heapFrame(f, a, ids, hue = {}) {
  a.forEach((v, i) => { f.set('h' + ids[i], { ...heapPos(i), v, shape: 'node', hue: hue[i] || 'paper' }); f.set('a' + ids[i], { c: i, r: ARR_ROW, v, hue: hue[i] || 'paper' }); });
  for (let i = 1; i < a.length; i++) f.edge('e' + i, { a: 'h' + ids[parent(i)], b: 'h' + ids[i] });
}
// edges are by slot index, so a swap only changes which tiles they join
function heapEdges(f, ids, n) { for (let i = 1; i < 16; i++) { if (i < n) f.edge('e' + i, { a: 'h' + ids[parent(i)], b: 'h' + ids[i] }); else f.unedge('e' + i); } }
function pushFilm() {
  const f = film(), a = [...HEAP], ids = a.map((_, i) => i);
  heapFrame(f, a, ids);
  f.snap({ ro: `un montículo de mínimos de ${a.length}: cada padre ≤ sus hijos` });
  a.push(HEAP_PUSH); ids.push(a.length - 1);
  let i = a.length - 1;
  f.set('h' + ids[i], { ...heapPos(i), v: HEAP_PUSH, shape: 'node', hue: 'red', from: [heapPos(i).c, heapPos(i).r + 1.4] }).set('a' + ids[i], { c: i, r: ARR_ROW, v: HEAP_PUSH, hue: 'red', from: [i, ARR_ROW + 1.4] });
  heapEdges(f, ids, a.length);
  f.snap({ line: { m: 1 }, ro: `agregar ${HEAP_PUSH} en el índice ${i}
índice del padre (${i} − 1) // 2 = ${parent(i)}` });
  while (i > 0 && a[parent(i)] > a[i]) {
    const p = parent(i);
    [a[i], a[p]] = [a[p], a[i]]; [ids[i], ids[p]] = [ids[p], ids[i]];
    f.set('h' + ids[i], { ...heapPos(i) }).set('h' + ids[p], { ...heapPos(p) }).set('a' + ids[i], { c: i }).set('a' + ids[p], { c: p });
    heapEdges(f, ids, a.length);
    f.snap({ line: { m: 5 }, ro: `${a[i]} > ${a[p]}: intercambiar hacia arriba
ahora en el índice ${p}` });
    i = p;
  }
  f.set('h' + ids[i], { hue: 'blue' }).set('a' + ids[i], { hue: 'blue' }).snap({ line: { m: 3 }, ro: `${HEAP_PUSH} es el nuevo mínimo
${PUSHED.swaps.length} intercambios = el camino hasta la raíz` }).hold(2);
  // back to the start: undo the push, so the loop closes
  f.del('h' + ids[i]).del('a' + ids[i]);
  const b = [...HEAP], bid = b.map((_, j) => j); heapFrame(f, b, bid); heapEdges(f, bid, b.length);
  f.snap({ ro: '' });
  return f.F;
}

// ---------- 4.7 priority queues: pop the minimum, sift down; and heapify ----------
function popFilm() {
  const f = film(), a = [...PUSHED.a], ids = a.map((_, i) => i);
  heapFrame(f, a, ids); heapEdges(f, ids, a.length);
  f.snap({ ro: `extraer el mínimo, ${a[0]}` });
  f.set('h' + ids[0], { hue: 'red', r: -1.5 }).set('a' + ids[0], { hue: 'red', r: ARR_ROW + 1.4 });
  const top = ids[0];
  f.snap({ line: { m: 1 }, ro: `top = ${a[0]}` });
  const last = a.length - 1;
  f.del('h' + top).del('a' + top);
  a[0] = a[last]; ids[0] = ids[last]; a.pop(); ids.pop();
  f.set('h' + ids[0], { ...heapPos(0), hue: 'red' }).set('a' + ids[0], { c: 0, hue: 'red' });
  heapEdges(f, ids, a.length);
  f.snap({ line: { m: 2 }, ro: `el último elemento, ${a[0]}, pasa a la raíz` });
  let i = 0;
  for (;;) {
    const l = left(i), r = right(i); let m = i;
    if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r;
    if (m === i) break;
    [a[i], a[m]] = [a[m], a[i]]; [ids[i], ids[m]] = [ids[m], ids[i]];
    f.set('h' + ids[i], { ...heapPos(i) }).set('h' + ids[m], { ...heapPos(m) }).set('a' + ids[i], { c: i }).set('a' + ids[m], { c: m });
    heapEdges(f, ids, a.length);
    f.snap({ line: { m: 11 }, ro: `intercambiar con el hijo menor, ${a[i]}
ahora en el índice ${m}` });
    i = m;
  }
  f.set('h' + ids[i], { hue: 'blue' }).set('a' + ids[i], { hue: 'blue' }).snap({ line: { m: 10 }, ro: `orden del montículo restaurado
nuevo mínimo ${a[0]}` }).hold(2);
  return f.F;
}
// building a heap bottom up: each node sifts down at most its height, and the heights of a heap's nodes sum to under n
export function heapify(a0) { const a = [...a0]; let swaps = 0; for (let s = (a.length >> 1) - 1; s >= 0; s--) { let i = s; for (;;) { const l = left(i), r = right(i); let m = i; if (l < a.length && a[l] < a[m]) m = l; if (r < a.length && a[r] < a[m]) m = r; if (m === i) break; [a[i], a[m]] = [a[m], a[i]]; swaps++; i = m; } } return { a, swaps }; }
export const HEAPIFY_IN = [9, 4, 7, 1, 8, 2, 6, 3, 5], HEAPIFIED = heapify(HEAPIFY_IN);

export const FILMS = { cover: coverFilm(), terms: termsFilm(), trav: travFilm(), insert: insertFilm(), del: deleteFilm(), balance: balanceFilm(), heap: pushFilm(), pq: popFilm() };
export const STEP = { cover: 1.6, terms: 1.6, trav: 1.4, insert: 1.6, del: 1.8, balance: 1.8, heap: 1.7, pq: 1.7 };
export const STILL = { cover: 4, terms: 6, trav: 5, insert: 8, del: 5, balance: 6, heap: 4, pq: 4 };
export const at = clock(FILMS, STEP, STILL);
