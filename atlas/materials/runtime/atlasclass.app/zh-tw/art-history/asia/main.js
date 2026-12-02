// Unit 8 of AP Art History: South, East, and Southeast Asia, 300 BCE–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';
import { work } from '../works.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
第 ${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} 件，共 ${M.UNIT.works} 件作品`; }
      case 'crown': return `金片與玉，高 ${M.CROWN.cm} cm
西元五至六世紀`;
      case 'vases': return `瓷器，每件約 ${M.VASES.cm} cm
年代：${M.VASES.year}`;
      case 'sukju': return "絹本水墨設色\n可能為 1455 年";
      case 'korin': return `每扇屏風 ${M.KORIN.h} × ${M.KORIN.w} cm
已攤平 ${Math.round(100 * M.foldU(u))}%`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
普魯士藍，進口`;
      case 'sanchi': return `寬 ${M.SANCHI.d} m，高 ${M.SANCHI.h} m
已繞行 ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}%`;
      case 'warriors': { const b = M.buildU(u); return `已就位 ${b.filter(x => x > 0.99).length}／${M.PARTS.length} 個部件
共超過 ${M.n0(M.ARMY.figures)} 尊俑像`; }
      case 'dai': return `彩繪絲綢，長 ${M.DAI.cm} cm
冥界 · 人間 · 天界`;
      case 'todaiji': return `大殿寬約 ${M.TODAI.wide} m（最初的：${M.TODAI.wideOld} m）
佛像高約 ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `西元 ${M.LAK.year} 年落成
${i ? M.LAK.roofs[i - 1] : "台基"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
絹本水墨設色`;
      case 'nataraja': return "失蠟法鑄造青銅\n朱羅王朝，坦米爾納德邦";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
已讀 ${Math.round(100 * M.scrollU(u))}%，由右向左`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `已印 ${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} 百萬份
總數約 ${M.MAO.copies / 1e6} 百萬份`;
      case 'longmen': return `盧舍那佛 ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} 個洞窟與壁龕`;
      case 'borobudur': { const v = M.climb(u); return `第 ${v.lvl + 2} 層，共 9 層
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "平原"}
中央塔高約 ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
紙本水彩、金與墨`;
      case 'taj': return `建於 ${M.TAJ.from}–${M.TAJ.to} 年
至塔頂約 ${M.TAJ.h} m`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `看得到 ${M.RYO.rocks - h}／${M.RYO.rocks} 塊岩石
從這個座位看不到 ${h} 塊`; }
    }
    return '';
  },
});
