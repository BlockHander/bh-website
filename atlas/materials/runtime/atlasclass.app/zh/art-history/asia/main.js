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
${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} / ${M.UNIT.works} 件作品`; }
      case 'crown': return `金片和玉,高 ${M.CROWN.cm} cm
公元五至六世纪`;
      case 'vases': return `瓷,每件约 ${M.VASES.cm} cm
纪年 ${M.VASES.year}`;
      case 'sukju': return "绢本水墨设色\n可能为 1455 年";
      case 'korin': return `每扇屏风 ${M.KORIN.h} × ${M.KORIN.w} cm
已展平 ${Math.round(100 * M.foldU(u))}%`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
普鲁士蓝,进口`;
      case 'sanchi': return `宽 ${M.SANCHI.d} m,高 ${M.SANCHI.h} m
已绕行一圈的 ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}%`;
      case 'warriors': { const b = M.buildU(u); return `已就位 ${b.filter(x => x > 0.99).length} / ${M.PARTS.length} 个部件
共有 ${M.n0(M.ARMY.figures)} 多尊人像`; }
      case 'dai': return `彩绘帛画,长 ${M.DAI.cm} cm
冥界 · 人间 · 天界`;
      case 'todaiji': return `殿宽约 ${M.TODAI.wide} m(最初:${M.TODAI.wideOld} m)
佛像约 ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `公元 ${M.LAK.year} 年落成
${i ? M.LAK.roofs[i - 1] : "台基"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
绢本水墨设色`;
      case 'nataraja': return "失蜡法铸青铜\n朱罗王朝,泰米尔纳德邦";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
已读 ${Math.round(100 * M.scrollU(u))}%,从右向左`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} 百万份
总数约 ${M.MAO.copies / 1e6} 百万份`;
      case 'longmen': return `卢舍那佛 ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} 个洞窟和龛`;
      case 'borobudur': { const v = M.climb(u); return `第 ${v.lvl + 2} 层,共 9 层
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "平原"}
中央塔楼高约 ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
纸本水彩、金和墨`;
      case 'taj': return `建于 ${M.TAJ.from}–${M.TAJ.to} 年
至顶饰约 ${M.TAJ.h} m`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `视野中有 ${M.RYO.rocks - h} / ${M.RYO.rocks} 块石头
从这个座位上看不到 ${h} 块`; }
    }
    return '';
  },
});
