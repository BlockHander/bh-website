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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} / ${M.UNIT.works} 件作品`; }
      case 'zig': return `塔庙高约 ${M.ZIG.m} 米
泥砖,${M.ZIG.god}`;
      case 'narmer': return `硬砂岩,约 ${M.NARMER.cm} 厘米
${work(13).date}`;
      case 'votive': return `窖藏中有 ${M.VOTIVE.n} 尊像
最高约 ${M.VOTIVE.tallest} 厘米`;
      case 'scribe': return `彩绘石灰岩,${M.SCRIBE.cm} 厘米
${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)} 面
${M.UR.h} × ${M.UR.l} 厘米`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}:${Math.round(p.h * M.pyrRise(u, i))},共 ${p.h} 米`).join('\n');
      case 'menkaura': return `硬砂岩,${M.MENK.cm} 厘米
左脚在前`;
      case 'karnak': return `${M.KARNAK.cols} 根柱子:${M.KARNAK.tall} 米和 ${M.KARNAK.short} 米
太阳升起 ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `石灰岩,${M.AMARNA.h} × ${M.AMARNA.w} 厘米
光线 ${pct(M.rayU(u))}`;
      case 'hunefer': return `光束 ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
水平:心脏是轻的`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} 条腿,约 ${M.LAMASSU.m} 米`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} 座建筑
使用于公元前 ${-M.AGORA_SPAN[0]} 年至公元 ${M.AGORA_SPAN[1]} 年`;
      case 'kore': return `大理石,约 ${M.KORE.m} 米
颜料显示 ${pct(M.paintU(u))}`;
      case 'spouses': return `陶土,${M.SPOUSES.h} × ${M.SPOUSES.l} 米
${work(29).date}`;
      case 'triclinium': return `凝灰岩和壁画,塔尔奎尼亚
${work(32).date}`;
      case 'krater': return `红绘式,${M.KRATER.cm} 厘米
${M.KRATER.grounds} 条地平线`;
      case 'hegeso': return `大理石,约 ${M.HEGESO.m} 米
${work(36).date}`;
      case 'pergamon': return `饰带长约 ${M.PERG.frieze} 米
高 ${M.PERG.fh} 米`;
      case 'mosaic': return `已镶 ${pct(M.tileU(u))} 块镶嵌片
共 ${M.MOSAIC.tesserae} 块`;
      case 'boxer': return `青铜,${M.BOXER.m} 米
${work(41).date}`;
      case 'pantheon': return `穹顶直径 ${M.PAN.d} 米 = 高 ${M.PAN.d} 米
圆孔约 ${M.PAN.oculus} 米`;
      case 'ludovisi': return `大理石,${M.LUDO.m} 米
${work(47).date}`;
      case 'kouros': return `大理石,约 ${M.KOUROS.m} 米
${work(27).date}`;
      case 'doryphoros': return `臀部 ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°,肩部 ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
头部 = 身高的 1/${M.DORY.heads}`;
      case 'augustus': return `大理石,${M.AUG.m} 米
${pct(M.ghostU(u))} 持矛者`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} 米,高 ${M.COL.h} 米
每层 ${M.COL.arches} 个拱`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `纯金,${M.TUT.kg} 千克
${pct(M.opened(u))} 打开`;
      case 'apadana': return `${M.APA.total} 根柱子,约 ${M.APA.m} 米
${M.APA.delegations} 个使团`;
      case 'acropolis': return `帕特农神庙 ${M.PARTH.ends} × ${M.PARTH.sides} 根柱子
${M.PARTH.l} × ${M.PARTH.w} 米`;
      case 'vettii': return `入口通道 → 中庭 → 列柱廊
重建于公元 ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} 年`;
      case 'patrician': return `大理石,约 ${M.PATR.cm} 厘米
${work(42).date}`;
      case 'trajan': return `第 ${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} 圈,共 ${M.TRAJ.turns} 圈
饰带约 ${M.TRAJ.frieze} 米`;
      case 'hammurabi': return `玄武岩,${M.CODE.m} 米
已刻 ${pct(M.write(u))} 的法律条文`;
      case 'veii': return `阿波罗像:陶土,约 ${M.VEII.m} 米
${M.VEII.cellas} 间神室`;
      case 'nike': return `大理石,约 ${M.NIKE.m} 米
${work(37).date}`;
    }
    return '';
  },
});
