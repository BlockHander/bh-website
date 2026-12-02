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
      case 'blood': return `血しょう ${M.SPUN.plasma}%、バフィーコート <${M.SPUN.buffy}%、赤血球 ${M.SPUN.rbc}%
ヘマトクリット約 ${M.SPUN.rbc}%`;
      case 'rbc': { const L = M.loadAt(M.U(s, 'rbc')); return `${M.RBC.hemes} 個のヘムのうち ${Math.round(L * M.RBC.hemes)} 個が O₂ を運ぶ
${L > 0.5 ? "肺で：O₂ を受け取る" : "組織で：O₂ を手放す"}`; }
      case 'abo': { const r = M.ABO[M.cycle(s, 'abo', M.ABO.length).k]; return `${r.type}型：血しょうに ${r.antibodies} がある
${M.ABO.filter(d => M.canGive(d, r)).map(d => d.type).join(', ')}から赤血球を受け取れる`; }
      case 'flow': { const p = M.PATH[M.cycle(s, 'flow', M.PATH.length).k]; return `${p.name}\n${p.say}`; }
      case 'ecg': { const t = M.clk(s, 'ecg') % (2 * M.BEAT); return `${M.ecgSay(t)}
1分間に ${M.HR} 拍（説明用の記録）`; }
      case 'cycle': { const ms = (M.clk(s, 'cycle') % M.BEAT) * 1000; return `${Math.round(ms)} ms で ${Math.round(M.volAt(ms))} mL
${M.ccSay(ms)}`; }
      case 'bp': return `${M.BP.sys}/${M.BP.dia} mm Hg\nMAP = ${M.BP.dia} + (${M.BP.sys} − ${M.BP.dia})/3 ≈ ${Math.round(M.MAP)} mm Hg`;
      case 'lymph': return "リンパ：組織からもどってきた液体\n血液にもどる途中で、リンパ節でろ過される";
    }
    return '';
  },
});
