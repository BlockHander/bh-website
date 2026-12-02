// Intro to Programming (Python) kit (../py.js): a program's memory drawn in paper, the way Python keeps it. Frames
// (the global frame, and one per function call) are boards of names; each name's box holds a small value written in
// it, or an arrow to an object; objects (lists, dicts, instances, functions) stand to the right, each in its own
// shape. The program's lines stand at the left (CSA's code kit, ../cs.js), the line that ran lit red, and the console
// below them. Everything is played from a trace made by running the program in real Python (tools/pytrace.mjs).
// Color code: red is what the line just changed (a name's new value, a new object, the line itself); blue a return
// value and what was just printed. Arrows (references) are ink.
import { part, box, arrow, setArrow, V } from './engine/parts.js';
import { codeLabels, esc } from './cs.js';
import { ss, traceAt, show, consoleOf, errText } from './run.js';

// a line of Python as the figure shows it: its comment, if any, set in the muted comment color
export const pyHtml = l => { const i = l.indexOf('#'), q = i >= 0 ? l.slice(0, i).split(/['"]/).length % 2 : 0; return i >= 0 && q === 1 ? `${esc(l.slice(0, i))}<span class="c">${esc(l.slice(i))}</span>` : esc(l) || '&nbsp;'; };
// a listing of Python at `at`, the line `now()` lit
export const pyLabels = (lines, at, opts = {}) => codeLabels(lines.map(l => ({ html: pyHtml(l) })), at, opts);

const tv = V();
export const grow = (m, k) => { m.visible = k > 0.01; m.scale.setScalar(Math.max(k, 0.001)); };
// a thing update() shows, hides and grows: the explode springs leave it alone
export const mover = (g, geo, opts) => { const m = part(g, geo, { tone: 'mid', ...opts }); m.userData.home = null; return m; };
const charW = 0.118;                       // one character of a value label, in world units at the figure's scale
const cellW = n => Math.max(0.62, n * charW + 0.3);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// memory(E, root, labels, ups, opts): the frames, objects, code and console of one traced program.
//   opts: { key, X, trace, U: s → u (the scene's place in its loop), shown: u → 0…1,
//           code: [x, y], frames: [x, y], heap: [x, y], console: [x, y, w, h] or null, hide: [names],
//           place: { objectId: [x, y] } (an object's left edge and middle, relative to X), a, b (the steps' window),
//           inner: dx (objects only other objects refer to, such as a grid's rows, stand in a second column dx to the right) }
// Returns { at: () => the current step, as run.js traceAt gives it }.
export function memory(E, root, labels, ups, o) {
  const { asm } = E, T = o.trace, X = o.X, S = T.steps, hide = new Set(o.hide ?? []);
  const fx = X + o.frames[0], fy = o.frames[1], hx = X + o.heap[0], hy = o.heap[1];
  let at = traceAt(T, 0, o.a, o.b), sh = 1;
  const cur = () => at.step, prior = () => at.prev;

  // ---------- the union of every step: each frame's names and each object's size, so everything is built once ----------
  const FR = new Map(), OB = new Map(), srcs = new Set();
  const refsOf = (o2, id) => o2.k === 'dict' ? o2.items.flatMap(([a, b], i) => [[`o${id}k${i}`, a], [`o${id}v${i}`, b]])
    : o2.k === 'instance' ? o2.items.map(([n, r]) => [`o${id}a${n}`, r]) : (o2.items ?? []).map((r, i) => [`o${id}i${i}`, r]);
  S.forEach((st, k) => {
    st.frames.forEach((f, d) => {
      const F = FR.get(f.id) ?? { fn: f.fn, depth: d, names: [], w: 0.62, first: k };
      for (const [n, r] of f.vars) if (!hide.has(n)) {
        if (!F.names.includes(n)) F.names.push(n);
        F.w = Math.max(F.w, r.v !== undefined ? cellW(r.v.length) : 0.62);
        if (r.r !== undefined) srcs.add(`f${f.id}:${n}`);
      }
      if (f.ret) F.ret = true;
      FR.set(f.id, F);
    });
    for (const [id, ob] of Object.entries(st.heap)) {
      if (!ob) continue;
      const B = OB.get(id) ?? { k: ob.k, n: 0, names: [], w: 0.62, kw: 0.62, first: k, label: ob.k === 'instance' ? ob.cls : ob.name ?? ob.t, klass: !!ob.klass };
      if (ob.k === 'prim' || ob.k === 'other') B.w = Math.max(B.w, cellW(Math.max((ob.v || (ob.k === 'other' ? ob.t : '')).length, 3)));
      if (ob.k === 'instance') for (const [n] of ob.items) if (!B.names.includes(n)) B.names.push(n);
      B.n = Math.max(B.n, ob.items?.length ?? 0);
      for (const [s, r] of refsOf(ob, id)) {
        if (r.r !== undefined) srcs.add(s);
        else if (ob.k === 'dict' && s.includes('k')) B.kw = Math.max(B.kw, cellW(r.v.length));
        else B.w = Math.max(B.w, cellW(r.v.length));
      }
      OB.set(id, B);
    }
  });
  // which objects are drawn: hidden names' objects (a function the page isn't about) only if something else refers to them
  const drawn = id => S.some(st => st.frames.some(f => f.vars.some(([n, r]) => !hide.has(n) && r.r === Number(id))) ||
    Object.entries(st.heap).some(([j, ob]) => ob && j !== id && refsOf(ob, j).some(([, r]) => r.r === Number(id))));
  for (const id of [...OB.keys()]) if (!drawn(id)) OB.delete(id);

  // ---------- frames: one board per call, stacked by depth ----------
  const RH = 0.62, fg = asm(`${o.key}F`, root, { title: "Các khung", sub: "tên trong mỗi lời gọi, và chúng tham chiếu tới đâu" });
  const depthH = [];
  for (const F of FR.values()) depthH[F.depth] = Math.max(depthH[F.depth] ?? 0, 0.62 + F.names.length * RH + (F.ret ? RH : 0));
  const FW = Math.max(2.3, ...[...FR.values()].map(F => 1.25 + F.w + Math.max(...F.names.map(n => n.length), 4) * charW));
  const cellsF = new Map();      // `f<id>:<name>` → { x, y, w } (the value box)
  for (const [id, F] of FR) {
    const top = fy - depthH.slice(0, F.depth).reduce((s, h) => s + h + 0.3, 0), h = 0.62 + F.names.length * RH + (F.ret ? RH : 0);
    F.slab = mover(fg, box(FW, h, 0.12, 0.05), { pal: 'board', tone: 'lo', name: F.fn === 'global' ? "Khung toàn cục" : `Khung của lời gọi ${F.fn}`, pos: [fx + FW / 2, top - h / 2, -0.12] });
    F.top = top;
    labels.push({ cls: 'board', html: F.fn === 'global' ? "khung toàn cục" : F.fn, at: () => F.vis ? V(fx + 0.18, top - 0.3, 0.05) : null });
    F.cells = F.names.map((n, i) => {
      const y = top - 0.62 - i * RH - 0.12, x = fx + FW - 0.2 - F.w / 2;
      const c = mover(fg, box(F.w, 0.46, 0.3, 0.05), { pal: 'paper', name: `${n}: một tên trong ${F.fn === 'global' ? "khung toàn cục" : `khung của ${F.fn}`}`, pos: [x, y, 0.05] });
      cellsF.set(`f${id}:${n}`, { x, y, w: F.w });
      labels.push({ cls: 'code', html: esc(n), at: () => F.vis && c.visible ? V(fx + 0.22, y, 0.1) : null },
        { cls: 'val', html: '', at: () => { const r = F.vis && c.visible && varOf(id, n); return r && r.v !== undefined ? V(x, y, 0.25) : null; },
          text: () => { const r = varOf(id, n); return r?.v === undefined ? '' : changedVar(id, n) ? `<span class="r">${esc(r.v)}</span>` : esc(r.v); } });
      return { n, c };
    });
    if (F.ret) labels.push({ cls: 'val blue', html: '', at: () => { const f = frameOf(id); return F.vis && f?.ret ? V(fx + FW / 2, top - 0.62 - F.names.length * RH - 0.12, 0.2) : null; },
      text: () => { const r = frameOf(id)?.ret; return r ? `return ${esc(r.v !== undefined ? r.v : show(r, cur().heap))}` : ''; } });
  }
  const frameOf = id => cur()?.frames.find(f => f.id === id);
  const varOf = (id, n) => frameOf(id)?.vars.find(([m]) => m === n)?.[1];
  const changedVar = (id, n) => { const p = prior()?.frames.find(f => f.id === id)?.vars.find(([m]) => m === n)?.[1]; return !p || !same(p, varOf(id, n)); };

  // ---------- objects ----------
  const hg = asm(`${o.key}H`, root, { title: "Đối tượng", sub: "các tên tham chiếu tới đâu" });
  const SW = id => OB.get(id).w, slots = new Map();     // `o<id>…` → { x, y } (a slot's middle)
  // top-level objects (a name refers to them) in the first column; with opts.inner, the rest in a second
  const top = id => S.some(st => st.frames.some(f => f.vars.some(([n, r]) => !hide.has(n) && r.r === Number(id))));
  const yCur = [hy, hy];
  for (const [id, B] of OB) {
    const col = o.inner && !top(id) ? 1 : 0;
    const rows = B.k === 'dict' ? Math.max(B.n, 1) : B.k === 'instance' ? B.names.length : 1;
    const h = B.k === 'dict' || B.k === 'instance' ? 0.3 + rows * 0.56 : 0.56;
    const [x0, ym] = o.place?.[id] ? [X + o.place[id][0], o.place[id][1]] : [hx + (col ? o.inner : 0), yCur[col] - 0.35 - h / 2];
    if (!o.place?.[id]) yCur[col] -= h + (B.k === 'list' || B.k === 'tuple' ? 0.95 : 0.75);
    B.x0 = x0; B.ym = ym; B.h = h; B.parts = [];
    const tag = B.k === 'prim' ? '' : B.k === 'instance' ? (B.klass ? `class ${B.label}` : `${B.label} object`) : B.k === 'function' ? '' : B.k === 'class' ? '' : B.k === 'other' ? '' : B.k;
    const lab = (cls, html, p) => labels.push({ cls, html, at: () => B.vis ? p : null });
    if (B.k === 'list' || B.k === 'tuple' || B.k === 'set') {
      const w = SW(id);
      for (let i = 0; i < Math.max(B.n, 1); i++) {
        const x = x0 + w / 2 + i * (w + 0.04), m = mover(hg, box(w, 0.5, 0.36, 0.05), { pal: B.k === 'tuple' ? 'base' : 'paper', name: `${B.k} phần tử ${i}` , pos: [x, ym, 0] });
        B.parts.push(m); slots.set(`o${id}i${i}`, { x, y: ym, m, i });
        if (B.k !== 'set') labels.push({ cls: 'tick', html: String(i), at: () => B.vis && m.visible ? V(x + 0.06, ym - 0.42, 0) : null });
      }
    } else if (B.k === 'dict') {
      for (let i = 0; i < Math.max(B.n, 1); i++) {
        const y = ym + h / 2 - 0.42 - i * 0.56;
        const k = mover(hg, box(B.kw, 0.48, 0.36, 0.05), { pal: 'base', name: `khóa dict ${i}`, pos: [x0 + B.kw / 2, y, 0] });
        const v = mover(hg, box(B.w, 0.48, 0.36, 0.05), { pal: 'paper', name: `giá trị dict ${i}`, pos: [x0 + B.kw + 0.06 + B.w / 2, y, 0] });
        B.parts.push(k, v); slots.set(`o${id}k${i}`, { x: x0 + B.kw / 2, y, m: k, i }); slots.set(`o${id}v${i}`, { x: x0 + B.kw + 0.06 + B.w / 2, y, m: v, i });
      }
    } else if (B.k === 'instance') {
      const nw = Math.max(...B.names.map(n => n.length), 3) * charW + 0.4, W = nw + B.w + 0.3;
      B.parts.push(mover(hg, box(W, h, 0.14, 0.05), { pal: 'board', tone: 'lo', name: B.klass ? `Lớp ${B.label}` : `Một đối tượng ${B.label}`, pos: [x0 + W / 2, ym, -0.12] }));
      B.names.forEach((n, i) => {
        const y = ym + h / 2 - 0.42 - i * 0.56, x = x0 + nw + 0.1 + B.w / 2;
        B.parts.push(mover(hg, box(B.w, 0.46, 0.3, 0.05), { pal: 'paper', name: `thuộc tính ${n}`, pos: [x, y, 0.05] }));
        slots.set(`o${id}a${n}`, { x, y, m: B.parts.at(-1), n });
        labels.push({ cls: 'code', html: esc(n), at: () => B.vis && attrOf(id, n) ? V(x0 + 0.15, y, 0.1) : null });
      });
    } else {
      const w = B.k === 'prim' || B.k === 'other' ? B.w : cellW(B.label.length + 9);
      B.parts.push(mover(hg, box(w, 0.5, 0.36, 0.05), { pal: B.k === 'prim' ? 'paper' : 'base', name: B.k === 'prim' ? "Một vật" : `${B.k} ${B.label}`, pos: [x0 + w / 2, ym, 0] }));
      B.w1 = w;
      labels.push({ cls: 'val', html: '', at: () => B.vis ? V(x0 + w / 2, ym, 0.25) : null, text: () => { const ob = cur()?.heap[id]; return !ob ? '' : ob.k === 'prim' ? esc(ob.v) : ob.k === 'other' ? esc(ob.v || ob.t) : `${ob.k} ${esc(ob.name)}`; } });
    }
    if (B.k === 'prim') lab('tick', esc(B.label), V(x0 + B.w1 / 2 + 0.1, ym + 0.42, 0));
    else if (tag) lab('tick', esc(tag), V(x0 + 0.1 + tag.length * 0.09, ym + h / 2 + (B.k === 'instance' ? 0.2 : 0.16), 0));
  }
  const objOf = id => cur()?.heap[id];
  const attrOf = (id, n) => objOf(id)?.items?.find(([m]) => m === n)?.[1];
  // the reference held by a slot at the current step
  const slotRef = (s, step = cur()) => {
    const m = s.match(/^o(\d+)([ikva])(.+)$/), ob = step?.heap[m[1]];
    if (!ob) return undefined;
    if (m[2] === 'a') return ob.items.find(([n]) => n === m[3])?.[1];
    const i = Number(m[3]);
    return m[2] === 'k' ? ob.items[i]?.[0] : m[2] === 'v' ? ob.items[i]?.[1] : ob.items[i];
  };
  for (const [s, c] of slots) labels.push({ cls: 'val', html: '', at: () => { const r = c.m.visible && slotRef(s); return r && r.v !== undefined ? V(c.x, c.y, 0.25) : null; },
    text: () => { const r = slotRef(s); if (r?.v === undefined) return ''; const p = prior() && slotRef(s, prior()); return !p || !same(p, r) ? `<span class="r">${esc(r.v)}</span>` : esc(r.v); } });

  // ---------- references: an ink arrow from the box that holds one to its object ----------
  const ag = asm(`${o.key}R`, root, { title: "Các tham chiếu", sub: "một tên tham chiếu tới một đối tượng" });
  const arrows = [...srcs].map(s => ({ s, a: arrow(ag, 'ink', { r: 0.028, head: 0.2, headR: 0.1, name: s.startsWith('f') ? `Tên ${s.split(':')[1]}: một tham chiếu` : "Một tham chiếu do một đối tượng nắm giữ" }) }));
  const from = V(), to = V();
  const anchor = (B, fromX) => {
    const w = B.k === 'list' || B.k === 'tuple' || B.k === 'set' ? Math.max(B.n, 1) * (SW([...OB].find(([, b]) => b === B)[0]) + 0.04) : B.w1 ?? (B.kw + B.w + 0.06);
    return fromX > B.x0 + w ? to.set(B.x0 + w + 0.06, B.ym, 0.2) : to.set(B.x0 - 0.06, B.ym, 0.2);
  };

  // ---------- the code, and the console ----------
  labels.push(...pyLabels(T.code, [X + o.code[0], o.code[1]], { now: () => at.k >= 0 && sh > 0.5 ? at.step.line : -1 }));
  if (o.console) {
    const [cx, cy, cw, ch] = o.console, n = Math.max(1, Math.floor((ch - 0.5) / 0.42));
    part(asm(`${o.key}C`, root, { title: "Bảng điều khiển", sub: "những gì chương trình đã in ra" }), box(cw, ch, 0.1, 0.05), { pal: 'board', tone: 'lo', name: "Bảng điều khiển", pos: [X + cx + cw / 2, cy - ch / 2, -0.1] });
    labels.push({ cls: 'board', html: 'console', at: () => V(X + cx + 0.15, cy + 0.22, 0) });
    let lines = [], fresh = 0;
    for (let i = 0; i < n; i++) labels.push({ cls: 'code', html: '', at: () => i < lines.length ? V(X + cx + 0.25, cy - 0.38 - i * 0.42, 0.05) : null,
      text: () => i >= lines.length - fresh ? `<span class="b">${esc(lines[i])}</span>` : esc(lines[i]) });
    if (T.err) labels.push({ cls: 'code', html: `<span class="r">${esc(errText(T))}</span>`, at: () => at.k === S.length - 1 && at.p > 0.3 && sh > 0.5 ? V(X + cx + 0.25, cy - ch - 0.3, 0.05) : null });
    ups.push(() => {
      const all = sh > 0.5 && at.k >= 0 ? consoleOf(at.step) : [], before = sh > 0.5 && at.k > 0 ? consoleOf(at.prev) : [];
      // the lines this step wrote to: new ones, and the last one if it was left open (print with end=)
      const was = at.prev?.out ?? '', added = at.k >= 0 && at.step.out !== was ? all.length - before.length + (was && !was.endsWith('\n') ? 1 : 0) : 0;
      lines = all.filter((l, i) => !(i === all.length - 1 && l === '' && all.length > 1)).slice(-n); fresh = Math.min(added, lines.length);
      if (at.k >= 0 && !at.step.out) lines = [];
    });
  }

  ups.unshift(s => {
    const u = o.U(s); sh = o.shown(u); at = traceAt(T, u, o.a, o.b);
    const st = cur(), g = k => sh * (at.k > k ? 1 : at.k === k ? ss(0, 0.3, at.p) : 0);
    // frames: shown while they are on the stack; a new one grows in
    for (const [id, F] of FR) {
      const f = st?.frames.find(x => x.id === id), first = S.findIndex(x => x.frames.some(y => y.id === id));
      F.vis = !!f && sh > 0.5;
      const k = f ? (at.k === first ? g(first) : sh) : 0;
      grow(F.slab, k);
      // a name grows in on the step that first binds it
      for (const { n, c } of F.cells) { const had = at.prev?.frames.find(x => x.id === id)?.vars.some(([m]) => m === n); grow(c, f?.vars.some(([m]) => m === n) ? (had ? k : Math.min(k, sh * ss(0, 0.3, at.p))) : 0); }
    }
    // objects: shown while they exist (an object nothing refers to any more is gone)
    for (const [id, B] of OB) {
      const ob = st?.heap[id], first = S.findIndex(x => x.heap[id]);
      B.vis = !!ob && sh > 0.5;
      const k = ob ? (at.k === first ? g(first) : sh) : 0;
      B.parts.forEach((m, i) => {
        if (B.k === 'list' || B.k === 'tuple' || B.k === 'set') grow(m, k * (i < Math.max(ob?.items.length ?? 0, ob && !ob.items.length && i === 0 ? 1 : 0) ? 1 : 0));
        else if (B.k === 'dict') grow(m, k * (Math.floor(i / 2) < Math.max(ob?.items.length ?? 0, 1) ? 1 : 0));
        else if (B.k === 'instance' && i > 0) grow(m, k * (attrOf(id, B.names[i - 1]) ? 1 : 0));
        else grow(m, k);
      });
    }
    // arrows: from the holding box to the object, drawn in when the reference is new
    for (const { s, a } of arrows) {
      let r, p0, isNew;
      if (s.startsWith('f')) {
        const [fid, n] = [Number(s.slice(1, s.indexOf(':'))), s.slice(s.indexOf(':') + 1)];
        r = FR.get(fid)?.vis && varOf(fid, n); const c = cellsF.get(s);
        if (c) { from.set(c.x + c.w / 2 - 0.12, c.y, 0.2); isNew = changedVar(fid, n); }
      } else {
        const c = slots.get(s); r = c?.m.visible && slotRef(s);
        if (c) { from.set(c.x, c.y, 0.25); const p = prior() && slotRef(s, prior()); isNew = !p || !same(p, r); }
      }
      const B = r && r.r !== undefined && OB.get(String(r.r));
      if (!B || !B.vis) { a.visible = false; continue; }
      a.visible = true;
      anchor(B, from.x);
      const k = sh * (isNew ? ss(0.15, 0.55, at.p) : 1);
      setArrow(a, from, tv.subVectors(to, from).multiplyScalar(Math.max(k, 0.001)), k > 0.02 ? 1 : 0);
    }
  });
  return { at: () => at };
}
