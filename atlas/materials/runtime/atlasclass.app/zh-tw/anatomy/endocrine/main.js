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
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "腦下垂體後葉\n釋放由下視丘製造的 ADH 與催產素" : "腦下垂體前葉\n釋放激素抵達時,製造自己的激素";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃ 與 T₄:${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "強回饋:TRH 與 TSH 下降" : "弱回饋:TRH 與 TSH 上升"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${Math.round(M.gluAt(t))} mg/dL,在第 ${t.toFixed(1)} 小時(示意)
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `第 ${Math.min(Math.floor(d) + 1, M.DAYS)} 天,共 ${M.DAYS} 天
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 條染色體`;
    }
    return '';
  },
});
