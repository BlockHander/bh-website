// Chapter 4: cell communication and the cell cycle, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = (x, n = 1) => x.toFixed(n);
const on = x => x > 0.5 ? 'on' : 'off';

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'recv': { const t = M.local(s, M.RECV); return `thụ thể màng ${M.recvBound(t) > 0.5 ? 'bound' : 'empty'}
steroid ${t < 2.6 ? "đi qua màng" : t < 5.2 ? "đã gắn với thụ thể" : t < 7.3 ? "tại DNA: gen bật" : 'released'}`; }
      case 'path': { const t = M.local(s, M.PATH), n = M.TIER_N.map((k, i) => Math.round(M.tierOn(t, i) * k)); return `cAMP ${Math.round(100 * M.campOn(t))}% mức đỉnh
hoạt động  ${n[0]} → ${n[1]} → ${n[2]} kinase → ${n[3]} enzyme`; }
      case 'change': { const t = M.local(s, M.CHANGE); return `phối tử ${on(M.ligandIn(t))}
chuỗi chuyển tiếp: bình thường ${on(M.ligandIn(t))} · bị chặn · luôn bật`; }
      case 'neg': { const t = M.gluT(s); return `t ${Math.round(t)} phút   glucose ${Math.round(M.glucose(t))} mg/dL
insulin ${Math.round(M.insulin(t))} µU/mL   khi không có insulin ${Math.round(M.diabetic(t))} mg/dL`; }
      case 'pos': { const t = M.posT(s); return t < M.POS.n * M.POS.per ? `lần co ${M.pulseNo(t)} trên ${M.POS.n}
lực co ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} × lần đầu` : "sinh em bé: sự giãn dừng lại, vòng lặp chấm dứt"; }
      case 'cycle': { const h = M.cycleH(s); return `giờ ${f(h % M.CYCLE_H)} trên ${M.CYCLE_H}   pha ${M.PHASES[M.phaseAt(h)].plain}
DNA ${f(M.dnaC(h), 2)}C`; }
      case 'mitosis': { const t = M.mitT(s), c = M.counts(t); return `${M.MIT.stages[Math.max(M.stageAt(t), 0)][0].replace(/<\/?sub>/g, '')}
tế bào ${c.cells}   nhiễm sắc thể ${c.chromosomes}   chromatid ${c.chromatids}`; }
      case 'reg': { const h = M.regH(s); return `giờ ${f(h % M.CYCLE_H)}   pha ${M.PHASES[M.phaseAt(h)].plain}
cyclin ${f(M.cyclin(h), 2)}   hoạt tính MPF ${f(M.mpf(h), 2)}`; }
      case 'cancer': return `số tế bào trong khối u ${M.cloneSize(M.cloneT(s))}`;
      default: return '';
    }
  },
});
