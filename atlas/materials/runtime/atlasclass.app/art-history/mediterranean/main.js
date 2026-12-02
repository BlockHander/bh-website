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
      case 'map': { const y = M.mapYear(u); return `${M.fmtYear(y)}\n${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} of ${M.UNIT.works} works`; }
      case 'zig': return `ziggurat about ${M.ZIG.m} m high\nmud brick, for ${M.ZIG.god}`;
      case 'narmer': return `greywacke, about ${M.NARMER.cm} cm\n${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} figures in the hoard\ntallest about ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `painted limestone, ${M.SCRIBE.cm} cm\n${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)} side\n${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} of ${p.h} m`).join('\n');
      case 'menkaura': return `greywacke, ${M.MENK.cm} cm\nleft foot forward`;
      case 'karnak': return `${M.KARNAK.cols} columns: ${M.KARNAK.tall} m and ${M.KARNAK.short} m\nsun ${Math.round(M.sunEl(u))}° up`;
      case 'amarna': return `limestone, ${M.AMARNA.h} × ${M.AMARNA.w} cm\nrays ${pct(M.rayU(u))}`;
      case 'hunefer': return `beam ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°\nlevel: the heart is light`;
      case 'lamassu': return `${M.lamView(u)}\n${M.LAMASSU.legs} legs, about ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} buildings\nin use ${-M.AGORA_SPAN[0]} BCE–${M.AGORA_SPAN[1]} CE`;
      case 'kore': return `marble, about ${M.KORE.m} m\npaint shown ${pct(M.paintU(u))}`;
      case 'spouses': return `terra cotta, ${M.SPOUSES.h} × ${M.SPOUSES.l} m\n${work(29).date}`;
      case 'triclinium': return `tufa and fresco, Tarquinia\n${work(32).date}`;
      case 'krater': return `red-figure, ${M.KRATER.cm} cm\n${M.KRATER.grounds} ground lines`;
      case 'hegeso': return `marble, about ${M.HEGESO.m} m\n${work(36).date}`;
      case 'pergamon': return `frieze about ${M.PERG.frieze} m long\n${M.PERG.fh} m high`;
      case 'mosaic': return `${pct(M.tileU(u))} of the tesserae set\n${M.MOSAIC.tesserae} in all`;
      case 'boxer': return `bronze, ${M.BOXER.m} m\n${work(41).date}`;
      case 'pantheon': return `dome ${M.PAN.d} m across = ${M.PAN.d} m high\noculus about ${M.PAN.oculus} m`;
      case 'ludovisi': return `marble, ${M.LUDO.m} m\n${work(47).date}`;
      case 'kouros': return `marble, about ${M.KOUROS.m} m\n${work(27).date}`;
      case 'doryphoros': return `hips ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, shoulders ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°\nhead = 1/${M.DORY.heads} of height`;
      case 'augustus': return `marble, ${M.AUG.m} m\nDoryphoros shown ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, ${M.COL.h} m high\n${M.COL.arches} arches a storey`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `solid gold, ${M.TUT.kg} kg\nopened ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} columns, about ${M.APA.m} m\n${M.APA.delegations} delegations`;
      case 'acropolis': return `Parthenon ${M.PARTH.ends} × ${M.PARTH.sides} columns\n${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → atrium → peristyle\nrebuilt ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} CE`;
      case 'patrician': return `marble, about ${M.PATR.cm} cm\n${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} of ${M.TRAJ.turns} turns\nfrieze about ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `basalt, ${M.CODE.m} m\n${pct(M.write(u))} of the laws written`;
      case 'veii': return `Apollo: terra cotta, about ${M.VEII.m} m\n${M.VEII.cellas} cellas`;
      case 'nike': return `marble, about ${M.NIKE.m} m\n${work(37).date}`;
    }
    return '';
  },
});
