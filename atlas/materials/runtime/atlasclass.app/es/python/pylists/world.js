// The figure: one scene per idea, spread along +x. Most replay a program as Python ran it (../py.js): its lines at the
// left with the line that ran lit red, the frame of names, the lists and tuples they refer to (a row of slots, indexed
// from 0) and the console. One draws slicing: a window sliding along a list, taking the items it covers.
// Color code: red is what the line just changed (a slot, a new list), the items a slice takes; blue what was just
// printed, and a slice's start and stop, the fence posts between items.
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { rod, setRod } from '../kit.js';
import { memory, pyLabels } from '../py.js';
import * as M from './model.js';

export const ST = { alias: 0, slices: 30, methods: 60, maxloop: 90, tuples: 120, strmeth: 150, comp: 180, grid: 210 };
const LAYOUT = {
  strmeth: { frames: [-0.3, 3.8], heap: [0.9, 0.1], console: [-5.2, 0.2, 4.6, 1.9] },
  comp: { console: [-5.2, 0.8, 4.6, 1.5] },
  grid: { code: [-5.2, 3.6], frames: [-5.2, 0.8], heap: [-0.9, 3.8], inner: 2.6, console: [-5.2, -1.5, 4.0, 1.5] },
};
const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
const minus = s => String(s).replace(/^-/, '−');

export function buildWorld(E) {
  const { asm } = E;
  const root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), paper = shadeMat('paper');
  for (const key of M.MEM) memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5.2, 3.6], frames: [-0.9, 3.8], heap: [2.0, 3.8], console: [-5.2, -0.6, 4.6, 2.0], ...LAYOUT[key] });

  // ---------- 4.1 slicing: the window [start:stop] between fence posts, or every step-th item ----------
  {
    const X = ST.slices, N = M.NUMS, TW = 1.05, Y = -1.0, tx = i => X - (N.length - 1) * TW / 2 + 0.3 + i * TW, post = b => tx(b) - TW / 2;
    let at = M.sliceAt(0);
    labels.push(...pyLabels(M.T.slices.code, [X - 5, 3.6], { now: () => at.on > 0.5 ? at.i + 1 : 0 }));
    const g = asm('list', root, { title: "nums", sub: `una lista de ${N.length} elementos` });
    const tiles = N.map((v, i) => part(g, box(0.92, 0.7, 0.35, 0.05), { pal: 'paper', name: `nums[${i}] (o nums[${i - N.length}]): ${v}`, pos: [tx(i), Y, 0] }));
    const tm = tiles.map(() => paper);
    labels.push(...N.map((v, i) => live('val', () => V(tiles[i].position.x, tiles[i].position.y, 0.25), () => String(v))),
      ...N.map((v, i) => mark('val grey', String(i), () => V(tx(i), Y - 0.62, 0))), ...N.map((v, i) => mark('tick', minus(i - N.length), () => V(tx(i) + 0.12, Y - 1.0, 0))));
    const fg = asm('posts', root, { title: "Inicio y final", sub: "los límites de la rebanada caen entre los elementos" });
    const posts = [0, 1].map(j => rod(fg, { r: 0.035, pal: 'blue', name: j ? "stop: la rebanada termina antes de este" : "start: la rebanada comienza aquí" }));
    const ta = V(), tb = V();
    labels.push(live('val blue', () => at.on > 0.5 && at.S.c === 1 ? V(post(at.S.idx[0] ?? 0), Y + 1.25, 0) : null, () => `start ${at.S.idx[0]}`),
      live('val blue', () => at.on > 0.5 && at.S.c === 1 ? V(post(at.S.idx.at(-1) + 1), Y + 1.25, 0) : null, () => `stop ${at.S.idx.at(-1) + 1}`),
      ...N.map((_, i) => live("val en rojo", () => { const k = at.S.idx.indexOf(i); return at.on > 0.5 && at.S.c !== 1 && k >= 0 && at.take > k + 0.5 ? V(tx(i), Y + 1.2, 0) : null; }, () => `${at.S.idx.indexOf(i) + 1}`)),
      live("val en rojo", () => at.on > 0.5 ? V(X + 0.3, 1.2, 0) : null, () => `${at.S.text} → [${at.S.vals.slice(0, Math.ceil(at.take)).join(', ')}${at.take >= at.S.vals.length - 0.01 ? ']' : ', …'}`));
    ups.push(s => {
      at = M.sliceAt(M.U(s, 'slices'));
      const { S, take, on } = at;
      tiles.forEach((t, i) => { const k = S.idx.indexOf(i), w = on > 0.5 && k >= 0 && take > k + 0.5 ? red : paper; if (w !== tm[i]) t.material = tm[i] = w; t.position.y = Y + (w === red ? 0.25 : 0); });
      const show = on > 0.05 && S.c === 1;
      setRod(posts[0], ta.set(post(S.idx[0] ?? 0), Y - 0.5, 0.25), tb.set(post(S.idx[0] ?? 0), Y + 0.95, 0.25));
      setRod(posts[1], ta.set(post(S.idx.at(-1) + 1), Y - 0.5, 0.25), tb.set(post(S.idx.at(-1) + 1), Y + 0.95, 0.25));
      posts.forEach(p => { p.visible = p.visible && show; });
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
