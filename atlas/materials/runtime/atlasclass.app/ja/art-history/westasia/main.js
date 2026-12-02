// Unit 7 of AP Art History: West and Central Asia, 500 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 7, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
${M.UNIT.works}作品中${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length}作品目`;
      case 'basin': return `真鍮、直径 ${M.BASIN.d} cm
署名${M.BASIN.signed}回`;
      case 'bahram': return `フォリオ ${M.BAHRAM.h} × ${M.BAHRAM.w} cm
タブリーズ、${work(189).date}`;
      case 'ardabil': return `織り上がり${Math.round(100 * M.weaveU(u))}%
結び目 ${(M.weaveU(u) * M.knotsTotal / 1e6).toFixed(1)} 百万`;
      case 'kaaba': return `${M.KAABA.circuits}周のうち${M.circuitOf(u)}周目
反時計回り`;
      case 'jowo': return `時計回りに${M.JOWO.rings}周
${M.JOWO.brought}年に伝来`;
      case 'isfahan': { const st = M.STAGES[Math.max(M.stageOf(u), 0)]; return `${st.when}\n${st.name.replace(/ \(.*/, '')}`; }
      case 'gayumars': return `${M.GAYU.h} × ${M.GAYU.w} cm
${M.GAYU.paintings}点の絵画のうちの1点`;
      case 'petra': return `幅約 ${M.PETRA.w} m
岩の${Math.round(100 * M.cutU(u))}%を削り取った`;
      case 'bamiyan': return M.goneU(u) > 0.5 ? `${M.BAMIYAN.destroyed}年以来の空の龕
${M.BAMIYAN.west} m と ${M.BAMIYAN.east} m` : `西 ${M.BAMIYAN.west} m
東 ${M.BAMIYAN.east} m`;
      case 'dome': return `ドーム直径約 ${M.DOME.d} m
支持材${M.DOME.drum}、次に${M.DOME.arcade}`;
      case 'quran': return `${M.FOLIO.lines}行のうち${Math.min(Math.floor(M.penU(u) * M.FOLIO.lines) + 1, M.FOLIO.lines)}行目
右から左へ`;
    }
    return '';
  },
});
