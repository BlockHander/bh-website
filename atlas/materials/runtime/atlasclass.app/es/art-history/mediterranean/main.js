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
${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} de ${M.UNIT.works} obras`; }
      case 'zig': return `zigurat de unos ${M.ZIG.m} m de alto
ladrillo de adobe, para ${M.ZIG.god}`;
      case 'narmer': return `grauvaca, de unos ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} figuras en el depósito
la más alta, de unos ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `caliza pintada, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `lado de ${M.urSide(u + 0.07)}
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} de ${p.h} m`).join('\n');
      case 'menkaura': return `grauvaca, ${M.MENK.cm} cm
pie izquierdo adelante`;
      case 'karnak': return `${M.KARNAK.cols} columnas: ${M.KARNAK.tall} m y ${M.KARNAK.short} m
sol a ${Math.round(M.sunEl(u))}° de altura`;
      case 'amarna': return `caliza, ${M.AMARNA.h} × ${M.AMARNA.w} cm
rayos ${pct(M.rayU(u))}`;
      case 'hunefer': return `astil ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
nivelado: el corazón es ligero`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} patas, de unos ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} edificios
en uso ${-M.AGORA_SPAN[0]} a. C.–${M.AGORA_SPAN[1]} d. C.`;
      case 'kore': return `mármol, de unos ${M.KORE.m} m
pintura mostrada ${pct(M.paintU(u))}`;
      case 'spouses': return `terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `toba y fresco, Tarquinia
${work(32).date}`;
      case 'krater': return `figuras rojas, ${M.KRATER.cm} cm
${M.KRATER.grounds} líneas de suelo`;
      case 'hegeso': return `mármol, de unos ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `friso de unos ${M.PERG.frieze} m de largo
${M.PERG.fh} m de alto`;
      case 'mosaic': return `${pct(M.tileU(u))} de las teselas colocadas
${M.MOSAIC.tesserae} en total`;
      case 'boxer': return `bronce, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `cúpula de ${M.PAN.d} m de diámetro = ${M.PAN.d} m de alto
óculo de unos ${M.PAN.oculus} m`;
      case 'ludovisi': return `mármol, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `mármol, de unos ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `caderas ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, hombros ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
cabeza = 1/${M.DORY.heads} de la altura`;
      case 'augustus': return `mármol, ${M.AUG.m} m
Doríforo mostrado ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, ${M.COL.h} m de alto
${M.COL.arches} arcos por piso`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `oro macizo, ${M.TUT.kg} kg
abierto ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} columnas, de unos ${M.APA.m} m
${M.APA.delegations} delegaciones`;
      case 'acropolis': return `Partenón de ${M.PARTH.ends} × ${M.PARTH.sides} columnas
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → atrio → peristilo
reconstruida ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} d. C.`;
      case 'patrician': return `mármol, de unos ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} de ${M.TRAJ.turns} vueltas
friso de unos ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `basalto, ${M.CODE.m} m
${pct(M.write(u))} de las leyes escritas`;
      case 'veii': return `Apolo: terracota, de unos ${M.VEII.m} m
${M.VEII.cellas} celas`;
      case 'nike': return `mármol, de unos ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
