// Chapter 6: blood, heart and vessels, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'blood': return `plasma ${M.SPUN.plasma}%, buffy coat <${M.SPUN.buffy}%, red cells ${M.SPUN.rbc}%\nhematocrit about ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${Math.round(L * M.RBC.hemes)} of ${M.RBC.hemes} hemes carry O₂\n${L > 0.5 ? 'in the lungs: loading' : 'in the tissues: unloading'}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `type ${r.type}: plasma has ${r.antibodies}\ncan receive red cells from ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}\n${M.HR} beats per minute (illustrative trace)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL at ${Math.round(ms)} ms\n${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return 'lymph: fluid returned from the tissues\nfiltered in lymph nodes on its way to the blood';
    }
    return '';
  },
});
