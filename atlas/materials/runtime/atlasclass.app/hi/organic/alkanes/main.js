// Chapter 3: alkanes and cycloalkanes, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const t = M.tOf(s, page.scene);
    switch (page.scene) {
      case 'name': return `${M.NAMED.name}\n${M.NAMED.formula}`;
      case 'newman': { const p = M.phiAt(t); return `φ ${p.toFixed(0)}°  ${M.confName(p)}
E ${M.butaneE(p).toFixed(1)} kJ/mol`; }
      case 'rings': { const r = M.ringNow(t); return `${r.name}  समतल कोण ${M.planarAngle(r.n)}°
विकृति ${(r.kcal * M.KCAL).toFixed(1)} kJ/mol`; }
      case 'chair': return M.flipU(t) < 0.5 ? "लाल: अक्षीय   नीला: विषुवतीय" : "लाल: विषुवतीय   नीला: अक्षीय";
      case 'methyl': { const sh = M.share(M.AVAL.Me); return `${M.flipU(t) < 0.5 ? "मेथिल विषुवतीय" : "मेथिल अक्षीय"}
25 °C पर: ${(100 * sh.eq).toFixed(0)}% विषुवतीय · ${(100 * (1 - sh.eq)).toFixed(0)}% अक्षीय`; }
    }
    return '';
  },
});
