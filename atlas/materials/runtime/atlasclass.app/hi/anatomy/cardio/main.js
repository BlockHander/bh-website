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
      case 'blood': return `प्लाज़्मा ${M.SPUN.plasma}%, बफ़ी कोट <${M.SPUN.buffy}%, लाल कोशिकाएँ ${M.SPUN.rbc}%
हेमाटोक्रिट लगभग ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${M.RBC.hemes} में से ${Math.round(L * M.RBC.hemes)} हीम O₂ ले जाते हैं
${L > 0.5 ? "फेफड़ों में: भरना" : "ऊतकों में: छोड़ना"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `प्रकार ${r.type}: प्लाज़्मा में ${r.antibodies} होता है
${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')} से लाल कोशिकाएँ ले सकता है`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
${M.HR} धड़कनें प्रति मिनट (उदाहरण आलेख)`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(M.volAt(ms))} mL पर ${Math.round(ms)} ms
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "लसीका: ऊतकों से लौटाया गया द्रव\nरक्त तक जाते हुए लसीका ग्रंथियों में छाना जाता है";
    }
    return '';
  },
});
