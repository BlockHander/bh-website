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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} daripada ${M.UNIT.works} karya`; }
      case 'zig': return `ziggurat kira-kira ${M.ZIG.m} m tinggi
bata lumpur, untuk ${M.ZIG.god}`;
      case 'narmer': return `grauwake, kira-kira ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} patung dalam simpanan
yang tertinggi kira-kira ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `batu kapur bercat, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `sisi ${M.urSide(u + 0.07)}
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} daripada ${p.h} m`).join('\n');
      case 'menkaura': return `grauwake, ${M.MENK.cm} cm
kaki kiri ke hadapan`;
      case 'karnak': return `${M.KARNAK.cols} tiang: ${M.KARNAK.tall} m dan ${M.KARNAK.short} m
matahari ${Math.round(M.sunEl(u))}° ke atas`;
      case 'amarna': return `batu kapur, ${M.AMARNA.h} × ${M.AMARNA.w} cm
sinar ${pct(M.rayU(u))}`;
      case 'hunefer': return `palang ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
lurus: jantung itu ringan`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} kaki, kira-kira ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} bangunan
digunakan ${-M.AGORA_SPAN[0]} SM–${M.AGORA_SPAN[1]} TM`;
      case 'kore': return `marmar, kira-kira ${M.KORE.m} m
cat ditunjukkan ${pct(M.paintU(u))}`;
      case 'spouses': return `terakota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `tuf dan fresko, Tarquinia
${work(32).date}`;
      case 'krater': return `figura merah, ${M.KRATER.cm} cm
${M.KRATER.grounds} garis tanah`;
      case 'hegeso': return `marmar, kira-kira ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `frieze kira-kira ${M.PERG.frieze} m panjang
${M.PERG.fh} m tinggi`;
      case 'mosaic': return `${pct(M.tileU(u))} tessera dipasang
${M.MOSAIC.tesserae} kesemuanya`;
      case 'boxer': return `gangsa, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `kubah ${M.PAN.d} m lebar = ${M.PAN.d} m tinggi
oculus kira-kira ${M.PAN.oculus} m`;
      case 'ludovisi': return `marmar, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `marmar, kira-kira ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `pinggul ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, bahu ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
kepala = 1/${M.DORY.heads} daripada tinggi`;
      case 'augustus': return `marmar, ${M.AUG.m} m
Doryphoros ditunjukkan ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, ${M.COL.h} m tinggi
${M.COL.arches} gerbang setiap tingkat`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `emas tulen, ${M.TUT.kg} kg
dibuka ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} tiang, kira-kira ${M.APA.m} m
${M.APA.delegations} perwakilan`;
      case 'acropolis': return `Parthenon ${M.PARTH.ends} × ${M.PARTH.sides} tiang
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → atrium → peristil
dibina semula ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} TM`;
      case 'patrician': return `marmar, kira-kira ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} daripada ${M.TRAJ.turns} lilitan
frieze kira-kira ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `basalt, ${M.CODE.m} m
${pct(M.write(u))} undang-undang ditulis`;
      case 'veii': return `Apollo: terakota, kira-kira ${M.VEII.m} m
${M.VEII.cellas} cella`;
      case 'nike': return `marmar, kira-kira ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
