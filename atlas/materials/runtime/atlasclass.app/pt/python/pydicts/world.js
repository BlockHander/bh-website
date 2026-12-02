// The figure: one scene per idea, spread along +x. Most replay a program as Python ran it (../py.js): its lines at the
// left with the line that ran lit red, the frame of names, the dictionaries, sets and lists they refer to, and the
// console. One draws a hash table: each key dropping to the slot its hash picks, on past slots already taken.
// Color code: red is what the line just changed, the key being placed and the slot it lands in; blue what was just
// printed, and the taken slots a key steps past.
import * as THREE from 'three';
import { part, box, shadeMat, V } from '../engine/parts.js';
import { memory, pyLabels } from '../py.js';
import { traceAt } from '../run.js';
import * as M from './model.js';

export const ST = { count: 0, hash: 30, ops: 60, items: 90, sets: 120, keys: 150, records: 180, files: 210 };
const LAYOUT = {
  records: { frames: [-2.4, 0.6], console: [-5.2, 0.6, 2.5, 1.0], place: { 2: [0.5, 2.2], 1: [3.0, 3.2], 3: [3.0, 1.2], 4: [3.0, -0.8] } },
  files: { frames: [0.0, 4.0], heap: [3.6, 3.7] },
  count: { place: { 1: [0.0, -0.3], 2: [2.3, 3.2] } },
  sets: { heap: [2.2, 3.8] },
  keys: { frames: [-0.2, 3.8], heap: [2.6, 3.8] },
};
const mark = (cls, html, at) => ({ cls, html, at });
const live = (cls, at, text) => ({ cls, html: '', at, text });
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildWorld(E) {
  const { asm } = E;
  const root = new THREE.Group(); E.scene.add(root);
  const labels = [], ups = [];
  const red = shadeMat('red'), blue = shadeMat('blue'), paper = shadeMat('paper');
  for (const key of M.MEM) memory(E, root, labels, ups, { key, X: ST[key], trace: M.T[key], U: s => M.U(s, key), shown: M.shown,
    code: [-5.2, 3.6], frames: [-0.9, 3.8], heap: [2.0, 3.8], console: [-5.2, -0.6, 4.6, 2.0], ...LAYOUT[key] });

  // ---------- 5.1 hashing: a table of 8 slots; each key drops to hash(key) % 8, then on to the next free slot ----------
  {
    const X = ST.hash, Y = -0.9, sx = i => X - 3.4 + i * 1.15, TOP = 1.5;
    let at = M.hashAt(0);
    labels.push(...pyLabels(M.T.hashtab.code, [X - 5.2, 3.6], { now: () => at.i + 1 }));
    const g = asm('table', root, { title: "A tabela", sub: `${M.SLOTS} compartimentos, numerados a partir de 0` });
    const slots = Array.from({ length: M.SLOTS }, (_, i) => part(g, box(1.05, 1.25, 0.35, 0.05), { pal: 'paper', name: `compartimento ${i}`, pos: [sx(i), Y, 0] }));
    const sm = slots.map(() => paper);
    const kg = asm('key', root, { title: "A chave", sub: "o seu hash escolhe um compartimento" });
    const tile = part(kg, box(0.8, 0.5, 0.35, 0.05), { pal: 'red', name: "A chave sendo colocada", pos: [sx(0), TOP, 0] });
    // a slot holds a key once that key has settled (or, during the lookup, all of them)
    const filled = j => j < at.done || (j === at.i && !at.look && at.v > 0.82);
    const pathX = P => { const p = [...P.tried, P.slot].map(sx); const t = at.hop * (p.length - 1), k = Math.min(p.length - 2, Math.floor(t)); return p.length === 1 ? p[0] : p[k] + (p[k + 1] - p[k]) * (t - k); };
    const tileOn = () => at.look ? at.v < 0.97 : at.v < 0.82;
    labels.push(...slots.map((_, i) => mark('val grey', String(i), () => V(sx(i), Y - 0.95, 0))),
      ...M.PLACED.map((P, j) => live('tick', () => filled(j) ? V(sx(P.slot), Y + 0.35, 0.2) : null, () => String(P.key))),
      ...M.PLACED.map((P, j) => live('val', () => filled(j) ? V(sx(P.slot), Y - 0.15, 0.2) : null, () => esc(M.VALS[j]))),
      live('val', () => tileOn() ? V(tile.position.x, tile.position.y, 0.25) : null, () => String(at.P.key)),
      live("val em vermelho", () => tileOn() ? V(tile.position.x, tile.position.y + 0.65, 0) : null,
        () => at.hop < 0.02 || !at.P.tried.length ? `hash(${at.P.key}) % ${M.SLOTS} = ${at.P.home}` : `o compartimento ${at.P.home} está ocupado: segue para ${at.P.slot}`),
      live('val blue', () => at.look && at.v > 0.8 ? V(X + 1.0, Y - 1.6, 0) : null, () => `colors[${M.LOOK}] → ${esc(M.VALS[M.KEYS.indexOf(M.LOOK)])}`));
    ups.push(s => {
      at = M.hashAt(M.U(s, 'hash'));
      const P = at.P, landed = at.hop > 0.98;
      tile.visible = tileOn();
      tile.position.set(pathX(P), TOP + (Y + 1.0 - TOP) * at.drop, 0);
      slots.forEach((m, i) => {
        const passing = at.drop > 0.98 && !landed && P.tried.includes(i), w = landed && i === P.slot ? red : passing ? blue : paper;
        if (w !== sm[i]) m.material = sm[i] = w;
      });
    });
  }

  // ---------- 5.7 the file the program reads: its lines, the one just read lit ----------
  {
    const X = ST.files, x0 = X + 0.6, y0 = -1.0, T = M.T.files;
    const g = asm('file', root, { title: 'scores.txt', sub: `um arquivo de texto de ${M.FILE.length} linhas` });
    part(g, box(3.2, 0.5 + M.FILE.length * 0.5, 0.12, 0.03), { pal: 'paper', name: "O arquivo scores.txt", pos: [x0 + 1.6, y0 - (M.FILE.length * 0.5) / 2, -0.1] });
    let cur = -1;
    labels.push(mark('tick', 'scores.txt', () => V(x0 + 0.6, y0 + 0.4, 0)),
      ...M.FILE.map((l, i) => live('code', () => V(x0 + 1.1, y0 - 0.1 - i * 0.5, 0.1), () => i === cur ? `<span class="r">${esc(l)}</span>` : esc(l))));
    ups.push(s => {
      const st = traceAt(T, M.U(s, 'files')).step, v = st?.frames[0].vars.find(([n]) => n === 'line')?.[1].v;
      cur = st && st.line >= 2 && st.line <= 4 && v ? M.FILE.indexOf(v.slice(1, -1).replace(/\\n$/, '')) : -1;
    });
  }

  return { labels, update: (s, look) => { for (const f of ups) f(s, look); } };
}
