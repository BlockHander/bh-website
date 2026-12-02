// Lists, stacks and queues: every program the pages quote (Python) and the figure runs, as its source and a JS run of
// the same steps through ../film.js. Every number the text, the readout and the plates quote is computed here.
// Linked-list nodes are box tiles spaced GAP slots apart; their next pointers are arrows (directed edges); None is a
// pale tile at the end.
import { film, P, N, clock, frac, smooth } from '../film.js';
export { frac, smooth };

export const GAP = 2;   // slots between linked nodes, room for the arrow
// lay a list out: node ids in order, from column c0 on row r, each pointing at the next and the last at None
function layout(f, ids, vals, { c0 = 0, r = 0, none = 'none' } = {}) {
  ids.forEach((id, k) => f.set(id, { c: c0 + k * GAP, r, v: vals[id] }));
  f.set(none, { c: c0 + ids.length * GAP, r, v: 'None', hue: 'base', w: 1.3 });
  ids.forEach((id, k) => f.edge('nx' + id, { a: id, b: ids[k + 1] ?? none, dir: true }));
  return f;
}

// ---------- opener: splicing a node into a linked list ----------
export const COVER_VALS = [10, 20, 30, 40], COVER_NEW = 25, COVER_AFTER = 1;   // insert 25 after the node holding 20
export const SPLICE = [
  "node = Node(25)",
  "node.next = prev.next",
  "prev.next = node",
];
function coverFilm() {
  const f = film(), ids = COVER_VALS.map((_, k) => 'n' + k), vals = Object.fromEntries(ids.map((id, k) => [id, COVER_VALS[k]]));
  layout(f, ids, vals);
  const head = [P('h', 'head', 0, 0, 'blue', 0, 'down')];
  f.snap({ ptr: head, ro: `${COVER_VALS.join(' → ')} → None` });
  const prev = ids[COVER_AFTER], nxt = ids[COVER_AFTER + 1], pc = COVER_AFTER * GAP;
  f.set(prev, { hue: 'blue' }).set('new', { c: pc + 1, r: 1.6, v: COVER_NEW, hue: 'red', from: [pc + 1, 3] });
  f.snap({ ptr: [...head, P('p', 'prev', pc, 0, 'blue', 0, 'down')], line: { m: 0 }, ro: `node = Node(${COVER_NEW})` });
  f.edge('nxnew', { a: 'new', b: nxt, dir: true, hue: 'red' });
  f.snap({ ptr: [...head, P('p', 'prev', pc, 0, 'blue', 0, 'down')], line: { m: 1 }, ro: `node.next = prev.next
(el nodo que contiene ${COVER_VALS[COVER_AFTER + 1]})` });
  f.edge('nx' + prev, { b: 'new', hue: 'red' });
  f.snap({ ptr: [...head, P('p', 'prev', pc, 0, 'blue', 0, 'down')], line: { m: 2 }, ro: "prev.next = node\ndos apuntadores cambiados: O(1)" });
  // settle into a row: everything after slides right
  const all = [...ids.slice(0, COVER_AFTER + 1), 'new', ...ids.slice(COVER_AFTER + 1)];
  all.forEach((id, k) => f.set(id, { c: k * GAP, r: 0, hue: 'paper' })); f.set('none', { c: all.length * GAP });
  f.edge('nxnew', { hue: 'ink' }).edge('nx' + prev, { hue: 'ink' });
  const after = [...COVER_VALS.slice(0, COVER_AFTER + 1), COVER_NEW, ...COVER_VALS.slice(COVER_AFTER + 1)];
  f.snap({ ptr: head, ro: `${after.join(' → ')} → None` }).hold(2);
  // and back out: the reverse splice, so the loop closes
  f.set('new', { r: 1.6, c: pc + 1, hue: 'red' }); ids.forEach((id, k) => f.set(id, { c: k * GAP })); f.set('none', { c: ids.length * GAP });
  f.edge('nx' + prev, { b: nxt });
  f.snap({ ptr: head, ro: "prev.next = prev.next.next\nel nodo queda desenlazado" });
  f.del('new').unedge('nxnew').snap({ ptr: head, ro: `${COVER_VALS.join(' → ')} → None` });
  return f.F;
}
export const COVER_AFTER_LIST = [...COVER_VALS.slice(0, COVER_AFTER + 1), COVER_NEW, ...COVER_VALS.slice(COVER_AFTER + 1)];

// ---------- 2.1 an array: one block, so inserting shifts ----------
export const ARR = [3, 8, 13, 21, 34, 55], ARR_CAP = 8, ARR_AT = 2, ARR_V = 99;
export const ADDR = { base: 1000, size: 8 };   // a hypothetical block of 8-byte values at address 1000
export const addr = i => ADDR.base + i * ADDR.size;
export const INSERT = [
  "def insert(a, size, index, x):",
  "    for i in range(size, index, -1):",
  "        a[i] = a[i - 1]    # shift right",
  "    a[index] = x",
  "    return size + 1",
];
export function arrayInsert(A, at, x) { const a = [...A]; let moves = 0; a.push(undefined); for (let i = A.length; i > at; i--) { a[i] = a[i - 1]; moves++; } a[at] = x; return { a, moves }; }
export const ARR_RUN = arrayInsert(ARR, ARR_AT, ARR_V);
function arrayFilm() {
  const f = film(), ids = ARR.map((_, k) => 'a' + k);
  ARR.forEach((v, c) => f.set(ids[c], { c, r: 0, v }));
  f.snap({ ro: `tamaño ${ARR.length}, capacidad ${ARR_CAP}
a[i] está en ${ADDR.base} + ${ADDR.size}·i` });
  const pos = [...ids];
  let moves = 0;
  for (let i = ARR.length; i > ARR_AT; i--) {
    const id = pos[i - 1]; pos[i] = id; moves++;
    f.paint('paper', ids).set(id, { c: i, hue: 'red' });
    f.snap({ ptr: [P('i', 'i', i, 0)], line: { m: 2 }, ro: `a[${i}] = a[${i - 1}]
desplazamientos hasta ahora ${moves}` });
  }
  f.paint('paper', ids).set('x', { c: ARR_AT, r: 0, v: ARR_V, hue: 'blue', from: [ARR_AT, -1.6] });
  f.snap({ line: { m: 3 }, ro: `a[${ARR_AT}] = ${ARR_V}
${moves} desplazamientos por una inserción` }).hold(2);
  // undo: the delete shifts the other way, closing the loop
  f.del('x'); for (let i = ARR_AT; i < ARR.length; i++) f.set(ids[i], { c: i });
  f.snap({ ro: `eliminar a[${ARR_AT}]: desplazar ${moves} a la izquierda` });
  return f.F;
}

// ---------- 2.2 a singly linked list: walking to a value, inserting at the head ----------
export const LL = [12, 7, 31, 18, 5], LL_FIND = 18, LL_PUSH = 4;
export const FIND = [
  "def find(head, target):",
  "    cur = head",
  "    while cur is not None:",
  "        if cur.value == target:",
  "            return cur",
  "        cur = cur.next",
  "    return None",
];
export const PUSH_FRONT = [
  "def push_front(head, x):",
  "    node = Node(x)",
  "    node.next = head",
  "    return node      # the new head",
];
export const FIND_STEPS = LL.indexOf(LL_FIND) + 1;   // nodes visited
function walkFilm() {
  const f = film(), ids = LL.map((_, k) => 'n' + k), vals = Object.fromEntries(ids.map((id, k) => [id, LL[k]]));
  layout(f, ids, vals, { c0: GAP });
  const head = c => P('h', 'head', c, 0, 'blue', 0, 'down');
  f.snap({ ptr: [head(GAP)], ro: `find ${LL_FIND}` });
  for (let k = 0; k < ids.length; k++) {
    f.paint('paper', ids).set(ids[k], { hue: 'red' });
    for (let j = 0; j < k; j++) f.set(ids[j], { hue: 'dark' });
    f.snap({ ptr: [head(GAP), P('c', 'cur', GAP + k * GAP, 0)], line: { m: 3 }, ro: `cur.value = ${LL[k]}
nodos visitados ${k + 1}` });
    if (LL[k] === LL_FIND) { f.set(ids[k], { hue: 'blue' }).snap({ ptr: [head(GAP), P('c', 'cur', GAP + k * GAP, 0)], line: { m: 4 }, ro: `encontrado tras ${k + 1} nodos: Θ(k)` }).hold(1); break; }
  }
  f.paint('paper', ids).set('p', { c: 0, r: 0, v: LL_PUSH, hue: 'red', from: [0, 1.6] });
  f.snap({ ptr: [head(GAP)], line: { p: 1 }, ro: `node = Node(${LL_PUSH})` });
  f.edge('nxp', { a: 'p', b: ids[0], dir: true, hue: 'red' }).snap({ ptr: [head(GAP)], line: { p: 2 }, ro: "node.next = head" });
  f.set('p', { hue: 'blue' }).edge('nxp', { hue: 'ink' }).snap({ ptr: [head(0)], line: { p: 3 }, ro: "head = node\nO(1): ningún nodo se movió" }).hold(2);
  f.del('p').unedge('nxp').snap({ ptr: [head(GAP)], ro: '' });
  return f.F;
}

// ---------- 2.3 deleting a node ----------
export const DEL = [6, 15, 23, 42], DEL_V = 23;
export const REMOVE = [
  "def remove(head, target):",
  "    if head.value == target:",
  "        return head.next",
  "    prev = head",
  "    while prev.next is not None:",
  "        if prev.next.value == target:",
  "            prev.next = prev.next.next",
  "            return head",
  "        prev = prev.next",
  "    return head",
];
export const DEL_AT = DEL.indexOf(DEL_V);
function deleteFilm() {
  const f = film(), ids = DEL.map((_, k) => 'd' + k), vals = Object.fromEntries(ids.map((id, k) => [id, DEL[k]]));
  layout(f, ids, vals);
  const head = P('h', 'head', 0, 0, 'blue', 0, 'down');
  f.snap({ ptr: [head], ro: `remove ${DEL_V}` });
  for (let k = 0; k < DEL_AT; k++) {
    f.paint('paper', ids).set(ids[k], { hue: 'blue' }).set(ids[k + 1], { hue: 'red' });
    f.snap({ ptr: [head, P('p', 'prev', k * GAP, 0, 'blue')], line: { m: 5 }, ro: `prev.next.value = ${DEL[k + 1]}` });
  }
  const pk = DEL_AT - 1;
  f.edge('nx' + ids[pk], { b: ids[DEL_AT + 1] ?? 'none', hue: 'red' }).set(ids[DEL_AT], { r: 1.4, hue: 'dark' }).edge('nx' + ids[DEL_AT], { hue: 'dark' });
  f.snap({ ptr: [head, P('p', 'prev', pk * GAP, 0, 'blue')], line: { m: 6 }, ro: "prev.next = prev.next.next\nthe node is skipped" });
  f.del(ids[DEL_AT]).unedge('nx' + ids[DEL_AT]).edge('nx' + ids[pk], { hue: 'ink' }).paint('paper', ids);
  const left = ids.filter((_, k) => k !== DEL_AT); left.forEach((id, k) => f.set(id, { c: k * GAP })); f.set('none', { c: left.length * GAP });
  f.snap({ ptr: [head], ro: `${DEL.filter(v => v !== DEL_V).join(' → ')} → None` }).hold(2);
  return f.F;
}

// ---------- 2.4 a stack: matching brackets ----------
export const BRACKETS = '{[()()]}', BRACKETS_BAD = '([)]';
export const MATCH = [
  "def balanced(s):",
  "    stack = []",
  "    pairs = {')': '(', ']': '[', '}': '{'}",
  "    for ch in s:",
  "        if ch in '([{':",
  "            stack.append(ch)          # push",
  "        elif not stack or stack.pop() != pairs[ch]:",
  "            return False",
  "    return not stack",
];
export function balanced(s) {
  const st = [], pairs = { ')': '(', ']': '[', '}': '{' }; let maxDepth = 0;
  for (const ch of s) { if ('([{'.includes(ch)) { st.push(ch); maxDepth = Math.max(maxDepth, st.length); } else if (!st.length || st.pop() !== pairs[ch]) return { ok: false, maxDepth }; }
  return { ok: st.length === 0, maxDepth };
}
export const BAL = balanced(BRACKETS), BAD = balanced(BRACKETS_BAD);
export const STACK_C = 10;   // the stack's column, right of the string
function stackFilm() {
  const f = film(), s = [...BRACKETS], st = [];
  s.forEach((ch, c) => f.set('s' + c, { c, r: 0, v: ch }));
  f.snap({ ro: `"${BRACKETS}"` });
  s.forEach((ch, c) => {
    f.paint('paper', s.map((_, j) => 's' + j)).set('s' + c, { hue: 'red' });
    for (let j = 0; j < c; j++) f.set('s' + j, { hue: 'dark' });
    if ('([{'.includes(ch)) {
      const id = 'k' + c; st.push(id);
      f.set(id, { c: STACK_C, r: 3 - st.length, v: ch, hue: 'blue', from: [c, 0] });
      f.snap({ line: { m: 5 }, ptr: [P('t', 'top', STACK_C, 3 - st.length, 'blue', 0, 'right')], ro: `push ${ch}
profundidad de la pila ${st.length}` });
    } else {
      const id = st.pop();
      f.set(id, { c, r: 1.3, hue: 'red' });
      f.snap({ line: { m: 6 }, ptr: st.length ? [P('t', 'top', STACK_C, 3 - st.length, 'blue', 0, 'right')] : [], ro: `pop ${f.get(id).v}: coincide con ${ch}
profundidad de la pila ${st.length}` });
      f.del(id);
    }
  });
  f.paint('blue', s.map((_, j) => 's' + j)).snap({ line: { m: 8 }, ro: "pila vacía: balanceada" }).hold(2);
  return f.F;
}

// ---------- 2.5 a queue in a ring buffer ----------
export const RING_CAP = 6;
// the operations: a number enqueues it, 'd' dequeues
export const RING_OPS = [5, 9, 2, 'd', 'd', 7, 4, 8, 'd', 6, 'd'];
export const RING = [
  "def enqueue(self, x):",
  "    self.data[(self.head + self.size) % self.cap] = x",
  "    self.size += 1",
  '',
  "def dequeue(self):",
  "    x = self.data[self.head]",
  "    self.head = (self.head + 1) % self.cap",
  "    self.size -= 1",
  "    return x",
];
export function ringRun(cap, ops) {
  let head = 0, size = 0; const out = [], slots = Array(cap).fill(null), log = [];
  for (const op of ops) {
    if (op === 'd') { out.push(slots[head]); slots[head] = null; head = (head + 1) % cap; size--; }
    else { slots[(head + size) % cap] = op; size++; }
    log.push({ op, head, size, tail: (head + size) % cap, slots: [...slots] });
  }
  return { out, head, size, slots, log };
}
export const RING_RUN = ringRun(RING_CAP, RING_OPS);
function ringFilm() {
  const f = film(); let head = 0, size = 0; const at = Array(RING_CAP).fill(null); let k = 0;
  const ptr = () => [P('h', 'head', head, 0, 'blue', 0), P('t', 'tail', (head + size) % RING_CAP, 0, 'red', 0, 'down')];
  f.snap({ ptr: ptr(), ro: `capacidad ${RING_CAP}, vacía` });
  for (const op of RING_OPS) {
    if (op === 'd') {
      const id = at[head]; at[head] = null;
      f.set(id, { r: -1.6, c: head, hue: 'red' });
      const v = f.get(id).v; head = (head + 1) % RING_CAP; size--;
      f.snap({ ptr: ptr(), line: { m: 6 }, ro: `dequeue → ${v}
head ${head}   size ${size}` });
      f.del(id);
    } else {
      const slot = (head + size) % RING_CAP, id = 'q' + k++;
      f.set(id, { c: slot, r: 0, v: op, hue: 'blue', from: [slot, 1.8] }); at[slot] = id; size++;
      f.snap({ ptr: ptr(), line: { m: 1 }, ro: `enqueue ${op} en la casilla ${slot}
head ${head}   size ${size}` });
      f.set(id, { hue: 'paper' });
    }
  }
  f.hold(2);
  // drain what is left, so the loop starts empty again
  while (size) { const id = at[head]; at[head] = null; f.set(id, { r: -1.6, c: head }); head = (head + 1) % RING_CAP; size--; f.snap({ ptr: ptr(), ro: 'draining' }); f.del(id); }
  return f.F;
}

// ---------- 2.6 the same job, array against linked list: prepending ----------
export const PRE = [1, 2, 3, 4, 5];
export const PRE_ROW2 = 3.0;
// prepending k values to an empty array moves 0 + 1 + … + (k − 1) elements; to a linked list, none
export const preMoves = k => k * (k - 1) / 2;
function prependFilm() {
  const f = film(); const arr = [], ll = [];
  f.snap({ ro: "anteponer 1, 2, 3, 4, 5 a cada una" });
  let moves = 0;
  PRE.forEach((v, k) => {
    arr.forEach((id, j) => f.set(id, { c: j + 1, hue: 'red' })); moves += arr.length;
    const a = 'a' + k; arr.unshift(a); f.set(a, { c: 0, r: 0, v, hue: 'blue', from: [0, -1.4] });
    const l = 'l' + k; f.set(l, { c: -GAP, r: PRE_ROW2, v, hue: 'blue', from: [-GAP, PRE_ROW2 + 1.4] });
    if (ll.length) f.edge('e' + l, { a: l, b: ll[0], dir: true, hue: 'red' });
    ll.unshift(l);
    ll.forEach((id, j) => f.set(id, { c: j * GAP }));
    f.snap({ ro: `anteponer ${v}
movimientos del arreglo ${moves}   movimientos de la lista 0`, notes: [N('a', `arreglo: ${moves} movimientos`, -1.2, -1.2, 'board'), N('l', `lista ligada: 0 movimientos`, -1.2, PRE_ROW2 - 1.2, 'board')] });
    f.paint('paper', [...arr, ...ll]); for (const id of ll) if (f.getEdge('e' + id)) f.edge('e' + id, { hue: 'ink' });
  });
  f.snap({ ro: `arreglo: ${preMoves(PRE.length)} movimientos en total
lista ligada: 0`, notes: [N('a', `arreglo: ${preMoves(PRE.length)} movimientos`, -1.2, -1.2, 'board'), N('l', "lista ligada: 0 movimientos", -1.2, PRE_ROW2 - 1.2, 'board')] }).hold(2);
  return f.F;
}

export const FILMS = { cover: coverFilm(), array: arrayFilm(), walk: walkFilm(), del: deleteFilm(), stack: stackFilm(), ring: ringFilm(), choose: prependFilm() };
export const STEP = { cover: 1.6, array: 1.2, walk: 1.3, del: 1.5, stack: 1.3, ring: 1.4, choose: 1.6 };
export const STILL = { cover: 3, array: 5, walk: 4, del: 3, stack: 6, ring: 8, choose: 4 };
export const at = clock(FILMS, STEP, STILL);
