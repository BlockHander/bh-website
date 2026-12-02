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
${M.UNIT.works}作品中${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length}作品目`; }
      case 'zig': return `ジッグラト 高さ約 ${M.ZIG.m} m
日干しレンガ、${M.ZIG.god}のために`;
      case 'narmer': return `グレイワッケ、約 ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `埋蔵された像 ${M.VOTIVE.n}体
最も高いもので約 ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `彩色した石灰岩、${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)}面
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}：${p.h} m のうち ${Math.round(p.h * M.pyrRise(u, i))}`).join('\n');
      case 'menkaura': return `グレイワッケ、${M.MENK.cm} cm
左足を前に`;
      case 'karnak': return `円柱${M.KARNAK.cols}本：${M.KARNAK.tall} m と ${M.KARNAK.short} m
太陽高度 ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `石灰岩、${M.AMARNA.h} × ${M.AMARNA.w} cm
光線 ${pct(M.rayU(u))}`;
      case 'hunefer': return `秤 ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
水平：心臓は軽い`;
      case 'lamassu': return `${M.lamView(u)}
脚${M.LAMASSU.legs}本、約 ${M.LAMASSU.m} m`;
      case 'agora': return `建物${M.AGORA_PERIODS[M.agoraPhase(u)]}棟
使用期間 紀元前${-M.AGORA_SPAN[0]}～紀元後${M.AGORA_SPAN[1]}年`;
      case 'kore': return `大理石、約 ${M.KORE.m} m
彩色の表示：${pct(M.paintU(u))}`;
      case 'spouses': return `テラコッタ、${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `凝灰岩とフレスコ、タルクィニア
${work(32).date}`;
      case 'krater': return `赤像式、${M.KRATER.cm} cm
地面線${M.KRATER.grounds}本`;
      case 'hegeso': return `大理石、約 ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `フリーズ 長さ約 ${M.PERG.frieze} m
高さ ${M.PERG.fh} m`;
      case 'mosaic': return `置かれたテッセラ ${pct(M.tileU(u))}
全${M.MOSAIC.tesserae}個`;
      case 'boxer': return `青銅、${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `ドーム直径 ${M.PAN.d} m ＝ 高さ ${M.PAN.d} m
オクルス約 ${M.PAN.oculus} m`;
      case 'ludovisi': return `大理石、${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `大理石、約 ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `腰 ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°、肩 ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
頭 ＝ 身長の1/${M.DORY.heads}`;
      case 'augustus': return `大理石、${M.AUG.m} m
ドリュフォロスは${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m、高さ ${M.COL.h} m
各層にアーチ${M.COL.arches}個`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `純金、${M.TUT.kg} kg
${pct(M.opened(u))}を開いた状態`;
      case 'apadana': return `円柱${M.APA.total}本、約 ${M.APA.m} m
使節団${M.APA.delegations}`;
      case 'acropolis': return `パルテノン ${M.PARTH.ends} × ${M.PARTH.sides} 本の円柱
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `ファウケス → アトリウム → ペリスタイル
再建 紀元${M.VETTII.rebuilt[0]}～${M.VETTII.rebuilt[1]}年`;
      case 'patrician': return `大理石、約 ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${M.TRAJ.turns}周のうち${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)}
フリーズ約 ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `玄武岩、${M.CODE.m} m
刻まれた法 ${pct(M.write(u))}`;
      case 'veii': return `アポロ：テラコッタ、約 ${M.VEII.m} m
内陣${M.VEII.cellas}室`;
      case 'nike': return `大理石、約 ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
