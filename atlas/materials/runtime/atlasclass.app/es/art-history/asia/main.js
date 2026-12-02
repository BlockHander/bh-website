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
${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} de ${M.UNIT.works} obras`; }
      case 'crown': return `lámina de oro y jade, ${M.CROWN.cm} cm de alto
siglos V a VI d. C.`;
      case 'vases': return `porcelana, unos ${M.VASES.cm} cm cada uno
fechados en ${M.VASES.year}`;
      case 'sukju': return "tinta y color sobre seda\nprobablemente 1455";
      case 'korin': return `cada biombo de ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% abierto del todo`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
azul de Prusia, importado`;
      case 'sanchi': return `${M.SANCHI.d} m de ancho, ${M.SANCHI.h} m de alto
se ha recorrido el ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% de la vuelta`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} de ${M.PARTS.length} piezas en su lugar
más de ${M.n0(M.ARMY.figures)} figuras en total`; }
      case 'dai': return `seda pintada, ${M.DAI.cm} cm de largo
inframundo · tierra · cielo`;
      case 'todaiji': return `salón de unos ${M.TODAI.wide} m de ancho (el primero: ${M.TODAI.wideOld} m)
Buda de unos ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `consagrado en ${M.LAK.year} d. C.
${i ? M.LAK.roofs[i - 1] : "la plataforma"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
tinta y color sobre seda`;
      case 'nataraja': return "bronce fundido, cera perdida\ndinastía Chola, Tamil Nadu";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
leído el ${Math.round(100 * M.scrollU(u))}%, de derecha a izquierda`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} millones de copias
de unos ${M.MAO.copies / 1e6} millones`;
      case 'longmen': return `Vairocana de ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} cuevas y nichos`;
      case 'borobudur': { const v = M.climb(u); return `nivel ${v.lvl + 2} de 9
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "la llanura"}
torre central de unos ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
acuarela, oro y tinta sobre papel`;
      case 'taj': return `construido en ${M.TAJ.from}–${M.TAJ.to}
unos ${M.TAJ.h} m hasta el remate`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} de ${M.RYO.rocks} rocas a la vista
${h} ocultas desde este asiento`; }
    }
    return '';
  },
});
