// Unit 2 of AP Art History: the Ancient Mediterranean, 3500 BCE–300 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const pct = x => `${Math.round(100 * x)}%`;
startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const u = M.U(s, page.scene);
    switch (page.scene) {
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}
第 ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} 件，共 ${M.UNIT.works} 件作品`; }
      case 'zig': return `金字形神塔高約 ${M.ZIG.m} m
泥磚,供 ${M.ZIG.god} 使用`;
      case 'narmer': return `硬砂岩,約 ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `窖藏共 ${M.VOTIVE.n} 尊人像
最高約 ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `彩繪石灰岩,${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)} 面
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}:${Math.round(p.h * M.pyrRise(u, i))},共 ${p.h} m`).join('\n');
      case 'menkaura': return `硬砂岩,${M.MENK.cm} cm
左腳向前`;
      case 'karnak': return `${M.KARNAK.cols} 根柱子:${M.KARNAK.tall} m 與 ${M.KARNAK.short} m
太陽仰角 ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `石灰岩,${M.AMARNA.h} × ${M.AMARNA.w} cm
光線 ${pct(M.rayU(u))}`;
      case 'hunefer': return `天平桿 ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
持平:心是輕的`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} 條腿,約 ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} 棟建築
使用於西元前 ${-M.AGORA_SPAN[0]} 年至西元 ${M.AGORA_SPAN[1]} 年`;
      case 'kore': return `大理石,約 ${M.KORE.m} m
彩繪 ${pct(M.paintU(u))}`;
      case 'spouses': return `赤陶,${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `凝灰岩與濕壁畫,塔爾奎尼亞
${work(32).date}`;
      case 'krater': return `紅繪式,${M.KRATER.cm} cm
${M.KRATER.grounds} 條地平線`;
      case 'hegeso': return `大理石,約 ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `飾帶長約 ${M.PERG.frieze} m
高 ${M.PERG.fh} m`;
      case 'mosaic': return `已鋪設的鑲嵌小塊:${pct(M.tileU(u))}
共 ${M.MOSAIC.tesserae} 塊`;
      case 'boxer': return `青銅,${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `圓頂寬 ${M.PAN.d} m = 高 ${M.PAN.d} m
圓孔約 ${M.PAN.oculus} m`;
      case 'ludovisi': return `大理石,${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `大理石,約 ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `髖部 ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°,肩膀 ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
頭 = 身高的 1/${M.DORY.heads}`;
      case 'augustus': return `大理石,${M.AUG.m} m
持矛者 ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m,高 ${M.COL.h} m
每層 ${M.COL.arches} 個拱`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `純金,${M.TUT.kg} kg
打開 ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} 根圓柱,約 ${M.APA.m} m
${M.APA.delegations} 個使團`;
      case 'acropolis': return `帕德嫩神廟 ${M.PARTH.ends} × ${M.PARTH.sides} 根柱
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `入口走廊(fauces)→ 中庭(atrium)→ 列柱廊庭院(peristyle)
重建於西元 ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} 年`;
      case 'patrician': return `大理石,約 ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `第 ${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} 圈,共 ${M.TRAJ.turns} 圈
飾帶約 ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `玄武岩,${M.CODE.m} m
已寫入的法條:${pct(M.write(u))}`;
      case 'veii': return `阿波羅:赤陶,約 ${M.VEII.m} m
${M.VEII.cellas} 間神室(cella)`;
      case 'nike': return `大理石,約 ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
