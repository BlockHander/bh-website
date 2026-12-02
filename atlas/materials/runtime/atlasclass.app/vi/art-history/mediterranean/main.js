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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} trên ${M.UNIT.works} tác phẩm`; }
      case 'zig': return `ziggurat cao khoảng ${M.ZIG.m} m
gạch bùn, trong ${M.ZIG.god}`;
      case 'narmer': return `đá greywacke, khoảng ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} tượng trong kho
cao nhất khoảng ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `đá vôi sơn màu, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `mặt ${M.urSide(u + 0.07)}
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} trên ${p.h} m`).join('\n');
      case 'menkaura': return `đá greywacke, ${M.MENK.cm} cm
chân trái bước trước`;
      case 'karnak': return `${M.KARNAK.cols} cột: ${M.KARNAK.tall} m và ${M.KARNAK.short} m
mặt trời cao ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `đá vôi, ${M.AMARNA.h} × ${M.AMARNA.w} cm
tia sáng ${pct(M.rayU(u))}`;
      case 'hunefer': return `đòn cân ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
cân bằng: trái tim nhẹ`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} chân, khoảng ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} công trình
sử dụng ${-M.AGORA_SPAN[0]} BCE–${M.AGORA_SPAN[1]} CE`;
      case 'kore': return `đá cẩm thạch, khoảng ${M.KORE.m} m
lớp sơn: ${pct(M.paintU(u))}`;
      case 'spouses': return `đất nung, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `đá tufa và fresco, Tarquinia
${work(32).date}`;
      case 'krater': return `hình đỏ, ${M.KRATER.cm} cm
${M.KRATER.grounds} đường nền`;
      case 'hegeso': return `đá cẩm thạch, khoảng ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `dải phù điêu dài khoảng ${M.PERG.frieze} m
cao ${M.PERG.fh} m`;
      case 'mosaic': return `${pct(M.tileU(u))} viên tessera đã ghép
tổng cộng ${M.MOSAIC.tesserae}`;
      case 'boxer': return `đồng, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `mái vòm rộng ${M.PAN.d} m = cao ${M.PAN.d} m
oculus khoảng ${M.PAN.oculus} m`;
      case 'ludovisi': return `đá cẩm thạch, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `đá cẩm thạch, khoảng ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `hông ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, vai ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
đầu = 1/${M.DORY.heads} chiều cao`;
      case 'augustus': return `đá cẩm thạch, ${M.AUG.m} m
Doryphoros hiển thị ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, cao ${M.COL.h} m
${M.COL.arches} vòm mỗi tầng`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `vàng đặc, ${M.TUT.kg} kg
mở ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} cột, khoảng ${M.APA.m} m
${M.APA.delegations} đoàn sứ giả`;
      case 'acropolis': return `Parthenon ${M.PARTH.ends} × ${M.PARTH.sides} cột
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → atrium → peristyle
tái thiết ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} CE`;
      case 'patrician': return `đá cẩm thạch, khoảng ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} trên ${M.TRAJ.turns} vòng
dải phù điêu khoảng ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `đá bazan, ${M.CODE.m} m
${pct(M.write(u))} điều luật đã được khắc`;
      case 'veii': return `Apollo: đất nung, khoảng ${M.VEII.m} m
${M.VEII.cellas} cella`;
      case 'nike': return `đá cẩm thạch, khoảng ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
