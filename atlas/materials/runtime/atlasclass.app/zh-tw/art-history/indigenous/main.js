// Unit 5 of AP Art History: the Indigenous Americas, 1000 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': return `${M.fmtYear(M.mapYear(u))}
已完成 ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} / ${M.UNIT.works} 件作品`;
      case 'mesa': return `${M.monthOf(u)}:正午太陽高度 ${Math.round(M.noonAlt(u))}°
${M.sunlit(u) ? "陽光照進房間" : "被突簷擋住"}`;
      case 'yax': return `門楣 ${M.YAX.lintels.join(', ')}
於 ${M.YAX.dedicated} CE 獻祭落成`;
      case 'machu': return `高約 ${M.MACHU.alt.toLocaleString('en-US')} 公尺
多達 ${M.MACHU.under}% 的工程在地下`;
      case 'bag': return `已縫上 ${Math.round(M.beadU(u) * M.BAG.beads)} / ${M.BAG.beads} 顆珠子
皮革上的串珠工藝`;
      case 'hide': return `中央是太陽舞
邊緣是狩獵`;
      case 'head': return `約 ${M.HEAD.h} × ${M.HEAD.w} 公分
數以百計的格查爾鳥羽毛`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "地震:印加城牆屹立不搖" : y >= M.CUSCO.convent[0] ? "建在印加城牆上的修道院" : "印加神廟"}`; }
      case 'maize': return `已頂起 ${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} 顆玉米粒
反打浮雕(repoussé):從背面敲打`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} 公分
全是 t’oqapu`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `第 ${M.phaseU(u)} 期 / 共 ${M.TEMPLO.phases} 期
每一期都建在前一期之上`;
      case 'mask': return `${M.openU(u) > 0.5 ? "開啟:內側的臉" : "闔上:外側的生物"}`;
      case 'chavin': return `蘭松高約 ${M.CHAVIN.lanzon} 公尺
位於上方約 ${M.CHAVIN.alt.toLocaleString('en-US')} 公尺處`;
      case 'serpent': return `長約 ${M.SERPENT.ft.toLocaleString('en-US')} 英尺
蛇頭朝向 ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
