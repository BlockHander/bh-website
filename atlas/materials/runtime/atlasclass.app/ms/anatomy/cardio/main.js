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
      case 'blood': return `plasma ${M.SPUN.plasma}%, lapisan buffy <${M.SPUN.buffy}%, sel darah merah ${M.SPUN.rbc}%
hematokrit kira-kira ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${Math.round(L * M.RBC.hemes)} daripada ${M.RBC.hemes} heme membawa O₂
${L > 0.5 ? "dalam peparu: pemuatan" : "dalam tisu: pembebasan"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `jenis ${r.type}: plasma mempunyai ${r.antibodies}
boleh menerima sel darah merah daripada ${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
${M.HR} denyutan seminit (surih ilustrasi)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL pada ${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "limfa: bendalir yang dikembalikan daripada tisu\ndituras dalam nodus limfa dalam perjalanan ke darah";
    }
    return '';
  },
});
