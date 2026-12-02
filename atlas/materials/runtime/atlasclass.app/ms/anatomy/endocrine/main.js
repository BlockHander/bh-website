// Chapter 5: hormones and reproduction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'glands': { const g = M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k]; return `${g.name}: ${g.makes}\n${g.does}`; }
      case 'receptors': return M.recStep(M.U(s, 'receptors'));
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "pituitari posterior\nmembebaskan ADH dan oksitosin yang dihasilkan dalam hipotalamus" : "pituitari anterior\nmenghasilkan hormonnya sendiri apabila hormon pembebas tiba";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃ dan T₄: ${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "maklum balas kuat: TRH dan TSH menurun" : "maklum balas lemah: TRH dan TSH meningkat"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${Math.round(M.gluAt(t))} mg/dL pada ${t.toFixed(1)} j (ilustrasi)
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `hari ${Math.min(Math.floor(d) + 1, M.DAYS)} daripada ${M.DAYS}
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} kromosom`;
    }
    return '';
  },
});
