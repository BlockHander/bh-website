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
共 ${M.UNIT.works} 件作品,已完成 ${Object.keys(M.SITE).filter(n => M.mapYear(u) >= work(+n).y[0]).length} 件`;
      case 'mesa': return `${M.monthOf(u)}:正午太阳高度 ${Math.round(M.noonAlt(u))}°
${M.sunlit(u) ? "照进房间" : "被岩檐挡住"}`;
      case 'yax': return `门楣 ${M.YAX.lintels.join(', ')}
${M.YAX.dedicated} CE 落成`;
      case 'machu': return `高约 ${M.MACHU.alt.toLocaleString('en-US')} 米
高达 ${M.MACHU.under}% 的工程在地下`;
      case 'bag': return `已缝 ${Math.round(M.beadU(u) * M.BAG.beads)} / ${M.BAG.beads} 颗珠子
皮革上的串珠工艺`;
      case 'hide': return `中央是太阳舞
周围是狩猎`;
      case 'head': return `约 ${M.HEAD.h} × ${M.HEAD.w} cm
数百根格查尔鸟羽毛`;
      case 'cusco': { const y = M.cuscoYear(u); return `${M.fmtYear(y)}\n${M.shake(y) > 0.05 ? "地震:印加墙屹立不倒" : y >= M.CUSCO.convent[0] ? "印加墙上的修道院" : "印加神庙"}`; }
      case 'maize': return `已顶起 ${Math.round(M.raiseU(u) * M.MAIZE.rows * M.MAIZE.per)} 粒玉米粒
敲花工艺(repoussé):从背面敲打`;
      case 'tunic': return `${M.TUNIC.h} × ${M.TUNIC.w} cm
全是托卡普(t’oqapu)`;
      case 'pot': return M.stageOf(u).name;
      case 'templo': return `第 ${M.phaseU(u)} 期,共 ${M.TEMPLO.phases} 期
每一期都建在前一期之上`;
      case 'mask': return `${M.openU(u) > 0.5 ? "打开:里面的脸" : "合上:外面的生物"}`;
      case 'chavin': return `兰松神像约 ${M.CHAVIN.lanzon} 米
高约 ${M.CHAVIN.alt.toLocaleString('en-US')} 米`;
      case 'serpent': return `长约 ${M.SERPENT.ft.toLocaleString('en-US')} ft
蛇头朝向 ${Math.round(M.sunsetAz)}°`;
    }
    return '';
  },
});
