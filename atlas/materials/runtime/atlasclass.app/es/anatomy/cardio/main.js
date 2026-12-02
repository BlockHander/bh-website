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
      case 'blood': return `plasma ${M.SPUN.plasma}%, capa leucocitaria <${M.SPUN.buffy}%, glóbulos rojos ${M.SPUN.rbc}%
hematocrito cerca de ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${Math.round(L * M.RBC.hemes)} de ${M.RBC.hemes} grupos hemo transportan O₂
${L > 0.5 ? "en los pulmones: carga" : "en los tejidos: descarga"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `tipo ${r.type}: el plasma tiene ${r.antibodies}
puede recibir glóbulos rojos de ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
${M.HR} latidos por minuto (trazo ilustrativo)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL a ${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "linfa: líquido que regresa de los tejidos\nse filtra en los ganglios linfáticos de camino a la sangre";
    }
    return '';
  },
});
