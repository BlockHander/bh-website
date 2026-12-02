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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} dari ${M.UNIT.works} karya`; }
      case 'zig': return `ziggurat setinggi sekitar ${M.ZIG.m} m
bata lumpur, untuk ${M.ZIG.god}`;
      case 'narmer': return `greywacke, sekitar ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} patung dalam timbunan
yang tertinggi sekitar ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `batu kapur berwarna, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `sisi ${M.urSide(u + 0.07)}
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} dari ${p.h} m`).join('\n');
      case 'menkaura': return `greywacke, ${M.MENK.cm} cm
kaki kiri di depan`;
      case 'karnak': return `${M.KARNAK.cols} kolom: ${M.KARNAK.tall} m dan ${M.KARNAK.short} m
matahari ${Math.round(M.sunEl(u))}° di atas cakrawala`;
      case 'amarna': return `batu kapur, ${M.AMARNA.h} × ${M.AMARNA.w} cm
sinar ${pct(M.rayU(u))}`;
      case 'hunefer': return `batang timbangan ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
seimbang: hatinya ringan`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} kaki, sekitar ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} bangunan
dipakai ${-M.AGORA_SPAN[0]} SM–${M.AGORA_SPAN[1]} M`;
      case 'kore': return `marmer, sekitar ${M.KORE.m} m
cat terlihat ${pct(M.paintU(u))}`;
      case 'spouses': return `terakota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `tufa dan fresko, Tarquinia
${work(32).date}`;
      case 'krater': return `figur merah, ${M.KRATER.cm} cm
${M.KRATER.grounds} garis dasar`;
      case 'hegeso': return `marmer, sekitar ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `fris sepanjang sekitar ${M.PERG.frieze} m
tinggi ${M.PERG.fh} m`;
      case 'mosaic': return `${pct(M.tileU(u))} tesera terpasang
${M.MOSAIC.tesserae} seluruhnya`;
      case 'boxer': return `perunggu, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `kubah selebar ${M.PAN.d} m = setinggi ${M.PAN.d} m
oculus sekitar ${M.PAN.oculus} m`;
      case 'ludovisi': return `marmer, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `marmer, sekitar ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `pinggul ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, bahu ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
kepala = 1/${M.DORY.heads} tinggi badan`;
      case 'augustus': return `marmer, ${M.AUG.m} m
Doryphoros ditampilkan ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, tinggi ${M.COL.h} m
${M.COL.arches} lengkung per lantai`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `emas murni, ${M.TUT.kg} kg
dibuka ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} kolom, sekitar ${M.APA.m} m
${M.APA.delegations} delegasi`;
      case 'acropolis': return `Parthenon ${M.PARTH.ends} × ${M.PARTH.sides} kolom
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → atrium → peristilium
dibangun ulang ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} M`;
      case 'patrician': return `marmer, sekitar ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} dari ${M.TRAJ.turns} lilitan
fris sekitar ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `basal, ${M.CODE.m} m
${pct(M.write(u))} hukum telah ditulis`;
      case 'veii': return `Apollo: terakota, sekitar ${M.VEII.m} m
${M.VEII.cellas} cella`;
      case 'nike': return `marmer, sekitar ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
