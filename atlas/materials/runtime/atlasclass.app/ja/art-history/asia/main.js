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
${M.UNIT.works}作品中${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length}作品目`; }
      case 'crown': return `薄い金板と翡翠、高さ${M.CROWN.cm} cm
5〜6世紀 CE`;
      case 'vases': return `磁器、各約${M.VASES.cm} cm
${M.VASES.year}の年代銘あり`;
      case 'sukju': return "絹に墨と彩色\nおそらく1455年";
      case 'korin': return `各屏風${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}%平らに開いた状態`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
輸入されたプルシアンブルー`;
      case 'sanchi': return `幅${M.SANCHI.d} m、高さ${M.SANCHI.h} m
一周の${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}%を歩いた`;
      case 'warriors': { const b = M.buildU(u); return `${M.PARTS.length}個中${b.filter(x => x > 0.99).length}個の部品が所定の位置に
全部で${M.n0(M.ARMY.figures)}体を超える像`; }
      case 'dai': return `彩色した絹、長さ${M.DAI.cm} cm
冥界 · 地上 · 天界`;
      case 'todaiji': return `堂の幅約${M.TODAI.wide} m(最初の堂:${M.TODAI.wideOld} m)
大仏の高さ約${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `${M.LAK.year}年 CE に開眼
${i ? M.LAK.roofs[i - 1] : "基壇"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
絹に墨と彩色`;
      case 'nataraja': return "鋳造の青銅、蝋型鋳造\nチョーラ朝、タミル・ナードゥ";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
右から左へ${Math.round(100 * M.scrollU(u))}%読み進めた`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))}百万部
約${M.MAO.copies / 1e6}百万部のうち`;
      case 'longmen': return `毘盧遮那仏${M.LONG.vairocana} m
石窟と龕${M.n0(M.LONG.caves)}`;
      case 'borobudur': { const v = M.climb(u); return `9段中${v.lvl + 2}段目
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "平地"}
中央の塔の高さ約${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
紙に水彩、金、墨`;
      case 'taj': return `${M.TAJ.from}〜${M.TAJ.to}年に建造
尖塔の頂まで約${M.TAJ.h} m`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks}個の岩のうち${M.RYO.rocks - h}個が見える
この席からは${h}個が隠れている`; }
    }
    return '';
  },
});
