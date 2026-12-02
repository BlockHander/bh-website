// Chapter 7 of Statics: friction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

startBook({
  no: 7, PAGES, PLATES, equations: false, clock0: 4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'tilt': { const p = M.tiltAt(t(s, 'tilt')); return `θ ${f(p.th)}°   F ${f(p.F)} N
μsN ${f(p.Fmax)} N`; }
      case 'tip': { const p = M.tipAt(t(s, 'tip')); return `P ${f(p.P)} N   x ${f(p.x, 2)} m
tergelincir pada ${f(M.TIP.Pslip, 0)} N, terguling pada ${f(M.TIP.Ptip)} N`; }
      case 'ladder': { const th = M.ladderAt(t(s, 'ladder')), r = M.ladderNeeds(th); return `θ ${f(th)}°
butuh ${f(r.F)} N dari ${f(r.Fmax, 0)} N`; }
      case 'wedge': return `P ${f(M.WED.P, 2)} kN untuk menggerakkannya
${f(M.WED.P0, 2)} kN jika licin`;
      case 'belt': { const b = M.beltAt(t(s, 'belt')); return `β ${f(b / Math.PI, 2)}π
T1 ${f(M.holdOf(b))} N menahan ${M.BELT.T2} N`; }
    }
    return '';
  },
});
