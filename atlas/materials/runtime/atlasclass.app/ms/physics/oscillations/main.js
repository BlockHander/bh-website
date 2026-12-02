// Chapter 6: oscillations, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES, CURSORS, LIVE } from './pages.js';
import * as M from './model.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 6, PAGES, PLATES, clock0: 0,
  lookKeys: [],
  buildWorld(E) {
    const W = buildWorld(E);
    return { update: s => W.update(s.t), labels: W.labels, setMarks: W.setMarks };
  },
  // physics time runs at SLOW × real time; a reduced-motion reader gets one still moment
  state: (clock, reduced) => ({ t: reduced ? 0.3 * M.T0 : clock * M.SLOW }),
  // ---------- questions (premium): the numbers, and the state at one physics time ----------
  setParams: M.setParams,
  // every scene runs on the one clock
  stateAt: t => ({ t }),
  rate: () => M.SLOW,
  // one run: the longest period on the page
  runOf: scene => ({ pendulum: M.P_T, double: M.periodPendulum(M.DOUBLE.L4), ignore: M.periodPendulum(M.IGNORE.L), physical: M.periodPendulum(M.ROD.L),
    torsion: M.TORS.T, life: M.SWING.T })[scene] ?? M.T0,
  readout({ t }, page) {
    switch (page.scene) {
      case 'spring': case 'hooke': case 'trace': { const s = M.spring(t); return `x ${f(s.x)} m   v ${f(s.v)} m/s
F ${f(s.F)} N   a ${f(s.a)} m/s²`; }
      case 'energy': { const s = M.spring(t); return `K ${f(s.KE)} J   U ${f(s.U)} J
K + U ${f(s.KE + s.U)} J`; }
      case 'hang': { const s = M.hang(t); return `y ${f(s.y)} m   spring ${f(s.Fs)} N   berat ${f(M.WEIGHT)} N
ΣF ${f(s.net)} N   a ${f(s.a)} m/s²`; }
      case 'pendulum': { const p = M.pendulum(t); return `θ ${f(p.th / M.DEG, 1)}°   v ${f(p.v)} m/s
pemulih ${f(p.restoring, 3)} N   T ${f(M.P_T, 3)} s`; }
      case 'double': { const a = M.periodSpring(1, M.K), b = M.periodSpring(4, M.K), c = M.periodPendulum(M.DOUBLE.L), d = M.periodPendulum(M.DOUBLE.L4);
        return `kitaran  m ${f(t / a, 1)}   4m ${f(t / b, 1)}
        L ${f(t / c, 1)}   4L ${f(t / d, 1)}`; }
      case 'ignore': return `spring: T ${f(M.T0, 3)} s, kedua-duanya   kitaran ${f(t / M.T0, 1)}
bandul: T ${f(M.periodPendulum(M.IGNORE.L), 3)} s, kedua-duanya   kitaran ${f(t / M.periodPendulum(M.IGNORE.L), 1)}`;
      case 'ode': { const a = M.start(0, t), b = M.start(1, t); return `dilepaskan: x ${f(a.x)} m   v ${f(a.v)} m/s
ditolak: x ${f(b.x)} m   v ${f(b.v)} m/s`; }
      case 'physical': { const r = M.physical(M.ROD, t), p = M.pendulum(t, M.ROD.L, M.ROD.th0); return `rod θ ${f(r.th / M.DEG, 1)}°   T ${f(M.ROD.T, 3)} s
tali θ ${f(p.th / M.DEG, 1)}°   T ${f(M.periodPendulum(M.ROD.L), 3)} s`; }
      case 'torsion': { const r = M.torsion(t); return `θ ${f(r.th / M.DEG, 1)}°   τ ${f(r.torque, 3)} N·m
T ${f(M.TORS.T, 3)} s`; }
      case 'life': return `kereta: T ${f(M.CAR.T, 2)} s   lantunan ${f(t / M.CAR.T, 1)}
buaian: T ${f(M.SWING.T, 2)} s   hayunan ${f(t / M.SWING.T, 1)}`;
    }
    return '';
  },
  onFrame({ t }, sheets) {
    // chart cursors follow the live motion
    const s = M.spring(t), u = (t % (2 * M.T0)) / (2 * M.T0), p = M.pendulum(t);
    const vals = { x0: [u, s.x], Fx: [s.x, s.F], tx: [u, s.x / M.A], tv: [u, s.v / M.VMAX], ta: [u, s.a / M.AMAX], U: [s.x, s.U], K: [s.x, s.KE], th: [Math.abs(p.th) / M.DEG, Math.sin(Math.abs(p.th))],
      st0: [u, M.start(0, t).x], st1: [u, M.start(1, t).x], rodNow: [0, M.physical(M.ROD, t).th / M.DEG], strNow: [0, M.pendulum(t, M.ROD.L, M.ROD.th0).th / M.DEG],
      tq: [M.torsion(t).th / M.DEG, M.torsion(t).torque] };
    for (const el of sheets) el.querySelectorAll('circle[data-cursor]').forEach(c => {
      const k = c.dataset.cursor; if (!vals[k] || !CURSORS[k]) return;
      const [cx, cy] = CURSORS[k](...vals[k]); c.setAttribute('cx', cx); c.setAttribute('cy', cy);
    });
    // series drawn over the last few seconds, redrawn as time runs
    for (const el of sheets) el.querySelectorAll('path[data-live]').forEach(p => { const fn = LIVE[p.dataset.live]; if (fn) p.setAttribute('d', fn(t)); });
  },
});
