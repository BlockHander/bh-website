// Data structures and algorithms kit: the film player every chapter draws with. model.js runs each algorithm through
// ../film.js and records frames; this file eases the figure from frame to frame. Tiles are paper solids: a value in a
// slot is a box, a tree's or graph's vertex a disc. Edges join tiles (or fixed points): rods for undirected edges,
// arrows for a pointer or a directed edge, a weight label at the middle. Slot rows are the arrays the tiles sit in.
// Code is CSA's kit (../cs.js, ../code.css): one label per line, the running line lit red.
// Color code, every chapter: red is the thing the step is about (the element being placed, the node visited, the line
// running, the pointer i); blue the second quantity (the finished or sorted part, the frontier, a second pointer).
// Dark (grey) is what is ruled out or discarded.
import * as THREE from 'three';
import { part, box, arrow, setArrow, shadeMat, V } from './engine/parts.js';
import { rod, setRod } from './kit.js';
import { codeLabels } from './cs.js';

const unit = new THREE.BoxGeometry(1, 1, 1), disc = new THREE.CylinderGeometry(0.5, 0.5, 1, 40).rotateX(Math.PI / 2);
const TILE = 0.8, DEPTH = 0.34, NODE_R = 0.42;
const lerp = (a, b, u) => a + (b - a) * u;

// stager(E, ST, M): ST the scenes' x positions in page order, M the model (M.FILMS, M.at). Returns stage() for a film
// scene, scene() for a hand-built one, and done() for buildWorld's return. A scene draws and labels only while its
// page is near (look.p, the page index), so seven films do not all run at once.
export function stager(E, ST, M) {
  const { asm } = E, root = new THREE.Group(); E.scene.add(root);
  const ORDER = Object.keys(ST), labels = [], ups = [], near = {}, groups = {};
  const vis = key => near[key];

  // a hand-built scene: its assemblies, show(labels) that hide with it, and up(fn) run each frame while it is near
  function scene(key, titles) {
    const ASM = Object.fromEntries(Object.entries(titles).map(([k, t]) => [k, asm(k, root, t)]));
    groups[key] = Object.values(ASM);
    const show = L => labels.push(...L.map(l => ({ ...l, at: () => vis(key) ? l.at() : null })));
    const up = fn => ups.push((s, look) => { if (vis(key)) fn(s, look); });
    return { ASM, show, up, root };
  }

  // a film scene. o: the world point of slot (0, 0); titles: its assemblies; spec: main (the default assembly),
  // group(id) (a tile's assembly), rows [{ k?, n, c0, r, name, idx, asm, i0 }] (k: the frame's slot count; i0: the first
  // index shown), code [{ k, lines, c, r, lh }], P (world units per slot), tileName(id), edgeAsm, ptrAsm
  function stage(key, o, titles, spec = {}) {
    const S = scene(key, titles), { ASM, show } = S, F = M.FILMS[key], Pz = spec.P || 1;
    const main = spec.main || Object.keys(titles)[0], grp = id => ASM[spec.group ? spec.group(id) : main] || ASM[main];
    const X = c => o[0] + c * Pz, Y = r => o[1] - r * Pz, W = (c, r, z = 0) => V(X(c), Y(r), z);
    let st = M.at({ c: 0 }, key);
    const slotsNow = k => { const a = st.prev.n[k] ?? null, b = st.cur.n[k] ?? null; return b === null && a === null ? Infinity : (a ?? b) + ((b ?? a) - (a ?? b)) * st.e; };
    // slot rows, their indices and names
    const trays = [];
    for (const R of spec.rows || []) {
      const g = ASM[R.asm || main];
      for (let j = 0; j < R.n; j++) {
        const m = part(g, box(0.96 * Pz, 0.96 * Pz, 0.14, 0.03), { pal: 'base', tone: 'lo', name: `${R.name || 'slot'} [${j + (R.i0 || 0)}]`, pos: [X(R.c0 + j), Y(R.r), -0.24], ex: [0, 0, -0.5] });
        trays.push({ m, R, j });
        if (R.idx !== false) show([{ cls: 'val grey', html: String(j + (R.i0 || 0)), at: () => (R.k && !(slotsNow(R.k) > j + 0.5)) ? null : W(R.c0 + j, R.r + 0.66, 0.1) }]);
      }
      if (R.name) show([{ cls: 'code', html: R.name, at: () => W(R.c0 - 0.62 - 0.14 * R.name.length / Pz, R.r, 0.1) }]);
    }
    // tiles: every id in any frame, its shape from its first appearance
    const ids = [...new Set(F.flatMap(f => Object.keys(f.tiles)))];
    const tiles = ids.map(id => {
      const first = F.find(f => f.tiles[id]).tiles[id], node = first.shape === 'node';
      const m = part(grp(id), node ? disc : unit, { pal: 'paper', tone: 'mid', name: spec.tileName ? spec.tileName(id, first) : node ? "Simpul" : "Elemen" }); m.userData.home = null;
      const T = { id, m, node, op: 0, v: '', ghost: {} };
      show([{ cls: 'val', html: '', at: () => T.op > 0.4 ? m.position.clone().setZ(m.position.z + DEPTH / 2 + 0.02) : null, text: () => String(T.v) }]);
      return T;
    });
    const byId = Object.fromEntries(tiles.map(T => [T.id, T]));
    // edges: a rod (undirected) or an arrow (directed) per hue they take, so a recolored edge swaps parts, not materials
    const ekeys = [...new Set(F.flatMap(f => Object.keys(f.edges || {})))];
    const edges = ekeys.map(k => {
      const all = F.map(f => (f.edges || {})[k]).filter(Boolean), dir = all[0].dir, hues = [...new Set(all.map(e => e.hue))];
      const g = ASM[spec.edgeAsm ? spec.edgeAsm(k) : main] || ASM[main];
      const by = Object.fromEntries(hues.map(h => [h, dir ? arrow(g, h, { r: 0.035, head: 0.2, headR: 0.1, name: spec.edgeName ? spec.edgeName(k) : "Penunjuk" }) : rod(g, { r: 0.045, pal: h, tone: 'mid', name: spec.edgeName ? spec.edgeName(k) : "Tepi" })]));
      const Ed = { k, dir, by, on: false, lab: '', mid: V(), cls: 'val grey' };
      show([{ cls: 'val grey', html: '', at: () => Ed.on && Ed.lab !== '' ? Ed.mid.clone() : null, text: () => Ed.lab }]);
      return Ed;
    });
    // pointers: an arrow up to a slot (or right, or down), its name at the tail
    const allPtr = F.flatMap(f => f.ptr), pkeys = [...new Set(allPtr.map(p => p.k))];
    const ptrs = pkeys.map(k => {
      const hues = [...new Set(allPtr.filter(p => p.k === k).map(p => p.hue))];
      const by = Object.fromEntries(hues.map(h => [h, arrow(ASM[spec.ptrAsm || main], h, { r: 0.04, head: 0.22, headR: 0.11, name: "Penunjuk" })]));
      const Pt = { k, by, on: false, name: '', hue: hues[0], base: V() };
      show([{ cls: 'val', html: '', at: () => Pt.on ? Pt.base.clone() : null, text: () => `<span class="${Pt.hue === 'blue' ? 'b' : Pt.hue === 'red' ? 'r' : ''}">${Pt.name}</span>` }]);
      return Pt;
    });
    // notes: a short label at a place in a frame
    const nkeys = [...new Set(F.flatMap(f => f.notes.map(n => n.k)))];
    const notes = nkeys.map(k => { const Nn = { k, n: null }; show([{ cls: F.flatMap(f => f.notes).find(n => n.k === k).cls || 'mark', html: '', at: () => Nn.n ? W(Nn.n.c, Nn.n.r, 0.3) : null, text: () => Nn.n ? Nn.n.html : '' }]); return Nn; });
    // the code beside it, the running line lit
    for (const L of spec.code || []) show(codeLabels(L.lines, [X(L.c), Y(L.r), 0.05], { lh: L.lh || 0.4, now: () => st.cur.line[L.k] ?? -1 }));

    const tmp = V(), tmp2 = V(), zero = V();
    S.up(s => {
      st = M.at(s, key);
      const { prev: A, cur: B, e } = st;
      for (const T of tiles) {
        const a = A.tiles[T.id], b = B.tiles[T.id], m = T.m;
        let c, r, op, w, hue;
        if (a && b) {
          c = lerp(a.c, b.c, e); r = lerp(a.r, b.r, e); op = lerp(a.op ?? 1, b.op ?? 1, e); w = lerp(a.w || 1, b.w || 1, e); hue = b.hue;
          const dx = b.c - a.c, arc = T.node || b.flat ? 0 : Math.sin(Math.PI * e) * Math.min(1, 0.35 + 0.22 * Math.abs(dx));
          m.position.set(X(c), Y(r), 0.02);
          if (Math.abs(dx) > 1e-3 && Math.abs(b.r - a.r) < 0.5) { if (dx > 0) m.position.y += arc * 0.9; else { m.position.z += arc * 0.9; m.position.y += arc * 0.2; } }
        } else if (b) {
          const f = b.from || [b.c, b.r];
          c = lerp(f[0], b.c, e); r = lerp(f[1], b.r, e); op = (b.from ? Math.min(1, e * 4) : e) * (b.op ?? 1); w = b.w || 1; hue = b.hue;
          m.position.set(X(c), Y(r), 0.02 + (b.from && !T.node ? Math.sin(Math.PI * e) * 0.6 : 0));
        } else if (a) {
          c = a.c; r = a.r + 0.4 * e; op = (1 - e) * (a.op ?? 1); w = a.w || 1; hue = a.hue;
          m.position.set(X(c), Y(r), 0.02);
        } else { m.visible = false; T.op = 0; continue; }
        T.op = op; T.v = (e < 0.5 && a ? a.v : (b || a).v) ?? '';
        m.visible = op > 0.02;
        if (T.node) m.scale.set(2 * NODE_R * Pz * w, 2 * NODE_R * Pz, DEPTH); else m.scale.set(TILE * Pz * w, TILE * Pz, DEPTH);
        if (op > 0.99) m.material = shadeMat(hue);
        else { const g = T.ghost[hue] || (T.ghost[hue] = shadeMat(hue, { opacity: 0.5 })); g.uniforms.uOpacity.value = op; m.material = g; }
      }
      for (const R of trays) if (R.R.k) { const n = slotsNow(R.R.k), u = Math.min(1, Math.max(0, n - R.j)); R.m.visible = u > 0.02; R.m.scale.setScalar(Math.max(u, 0.02)); }
      // an edge end: a tile's position now (pulled back by its radius toward the other end), or a fixed point
      const end = (x, out) => { if (typeof x === 'string') { const T = byId[x]; return T ? out.copy(T.m.position).setZ(0.05) : out.set(0, 0, 0); } return out.copy(W(x[0], x[1], 0.05)); };
      const shrink = (x) => typeof x === 'string' && byId[x] ? (byId[x].node ? NODE_R * Pz + 0.04 : TILE * Pz / 2 + 0.06) : 0;
      for (const Ed of edges) {
        const a = (A.edges || {})[Ed.k], b = (B.edges || {})[Ed.k], d = b || a;
        for (const h in Ed.by) Ed.dir ? setArrow(Ed.by[h], zero, zero, 0) : (Ed.by[h].visible = false);
        Ed.on = false;
        if (!d) continue;
        const op = a && b ? 1 : b ? e : 1 - e;
        if (op < 0.02) continue;
        end(d.a, tmp); end(d.b, tmp2);
        const dv = tmp2.clone().sub(tmp), L = dv.length();
        if (L < 1e-3) continue;
        dv.normalize();
        const p0 = tmp.clone().addScaledVector(dv, shrink(d.a)), p1 = tmp2.clone().addScaledVector(dv, -shrink(d.b));
        const pc = Ed.by[d.hue];
        if (Ed.dir) setArrow(pc, p0, p1.clone().sub(p0), op);
        else { setRod(pc, p0, p1); if (op < 0.99) pc.visible = op > 0.3; }
        Ed.on = op > 0.3; Ed.lab = d.label ?? ''; Ed.mid.copy(p0).add(p1).multiplyScalar(0.5).add(V(-dv.y * 0.3, dv.x * 0.3, 0.2));
      }
      for (const Pt of ptrs) {
        const a = A.ptr.find(p => p.k === Pt.k), b = B.ptr.find(p => p.k === Pt.k);
        for (const h in Pt.by) setArrow(Pt.by[h], zero, zero, 0);
        Pt.on = !!b;
        if (!b) continue;
        const c = a ? lerp(a.c, b.c, e) : b.c, r = a ? lerp(a.r, b.r, e) : b.r, lane = b.lane || 0, ar = Pt.by[b.hue];
        Pt.name = b.name; Pt.hue = b.hue;
        if (b.dir === 'right') {
          const tip = W(c - 0.4 - (b.gap || 0), r, 0.2), from = tip.clone().add(V(-0.75, 0, 0));
          setArrow(ar, from, tip.clone().sub(from)); Pt.base.copy(from).add(V(-0.3 - 0.07 * b.name.length, 0, 0));
        } else if (b.dir === 'down') {
          const tip = W(c, r - 0.62 - lane * 1.0, 0.2), from = tip.clone().add(V(0, 0.55, 0));
          setArrow(ar, from, tip.clone().sub(from)); Pt.base.copy(from).add(V(0, 0.24, 0));
        } else {
          const tip = W(c, r + 0.62 + lane * 1.0, 0.2), from = tip.clone().add(V(0, -0.55, 0));
          setArrow(ar, from, tip.clone().sub(from)); Pt.base.copy(from).add(V(0, -0.24, 0));
        }
      }
      for (const Nn of notes) Nn.n = B.notes.find(n => n.k === Nn.k) || null;
    });
    return { ...S, X, Y, W, now: () => st };
  }

  function done() {
    return {
      labels,
      update(s, look) {
        const p = look.p ?? 0;
        ORDER.forEach((k, i) => { near[k] = Math.abs(i - p) < 1.01; for (const g of groups[k] || []) g.visible = near[k]; });
        for (const f of ups) f(s, look);
      },
    };
  }
  return { stage, scene, done, root, labels, ORDER };
}
