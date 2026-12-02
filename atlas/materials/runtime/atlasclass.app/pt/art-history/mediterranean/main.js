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
      case 'zig': return `zigurate com cerca de ${M.ZIG.m} m de altura
tijolo de barro, para ${M.ZIG.god}`;
      case 'narmer': return `grauvaca, cerca de ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `${M.VOTIVE.n} figuras no tesouro
mais alta com cerca de ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `calcário pintado, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `lado ${M.urSide(u + 0.07)}
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${Math.round(p.h * M.pyrRise(u, i))} de ${p.h} m`).join('\n');
      case 'menkaura': return `grauvaca, ${M.MENK.cm} cm
pé esquerdo à frente`;
      case 'karnak': return `${M.KARNAK.cols} colunas: ${M.KARNAK.tall} m e ${M.KARNAK.short} m
sol a ${Math.round(M.sunEl(u))}°`;
      case 'amarna': return `calcário, ${M.AMARNA.h} × ${M.AMARNA.w} cm
raios ${pct(M.rayU(u))}`;
      case 'hunefer': return `travessa a ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
nivelada: o coração é leve`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} patas, cerca de ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} edifícios
em uso de ${-M.AGORA_SPAN[0]} a.C. a ${M.AGORA_SPAN[1]} d.C.`;
      case 'kore': return `mármore, cerca de ${M.KORE.m} m
tinta mostrada ${pct(M.paintU(u))}`;
      case 'spouses': return `terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `tufo e afresco, Tarquínia
${work(32).date}`;
      case 'krater': return `figuras vermelhas, ${M.KRATER.cm} cm
${M.KRATER.grounds} linhas de base`;
      case 'hegeso': return `mármore, cerca de ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `friso com cerca de ${M.PERG.frieze} m de comprimento
${M.PERG.fh} m de altura`;
      case 'mosaic': return `${pct(M.tileU(u))} das tesselas colocadas
${M.MOSAIC.tesserae} no total`;
      case 'boxer': return `bronze, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `cúpula com ${M.PAN.d} m de diâmetro = ${M.PAN.d} m de altura
óculo com cerca de ${M.PAN.oculus} m`;
      case 'ludovisi': return `mármore, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `mármore, cerca de ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `quadris ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, ombros ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
cabeça = 1/${M.DORY.heads} da altura`;
      case 'augustus': return `mármore, ${M.AUG.m} m
Doríforo mostrado ${pct(M.ghostU(u))}`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, ${M.COL.h} m de altura
${M.COL.arches} arcos por andar`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `ouro maciço, ${M.TUT.kg} kg
aberto ${pct(M.opened(u))}`;
      case 'apadana': return `${M.APA.total} colunas, cerca de ${M.APA.m} m
${M.APA.delegations} delegações`;
      case 'acropolis': return `Partenon ${M.PARTH.ends} × ${M.PARTH.sides} colunas
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `fauces → átrio → peristilo
reconstruída em ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} d.C.`;
      case 'patrician': return `mármore, cerca de ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} de ${M.TRAJ.turns} voltas
friso com cerca de ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `basalto, ${M.CODE.m} m
${pct(M.write(u))} das leis escritas`;
      case 'veii': return `Apolo: terracota, cerca de ${M.VEII.m} m
${M.VEII.cellas} celas`;
      case 'nike': return `mármore, cerca de ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
