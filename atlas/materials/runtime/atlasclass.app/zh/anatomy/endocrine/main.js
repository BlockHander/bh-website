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
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "垂体后叶\n释放在下丘脑合成的 ADH 和催产素" : "垂体前叶\n在释放激素到达时合成自己的激素";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃ 和 T₄:${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "强反馈:TRH 和 TSH 下降" : "弱反馈:TRH 和 TSH 上升"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${t.toFixed(1)} h 时 ${Math.round(M.gluAt(t))} mg/dL(示意)
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `第 ${Math.min(Math.floor(d) + 1, M.DAYS)} 天(共 ${M.DAYS} 天)
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 条染色体`;
    }
    return '';
  },
});
