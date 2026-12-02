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
      case 'crown': return `folha de ouro e jade, ${M.CROWN.cm} cm de altura
século V ao VI d.C.`;
      case 'vases': return `porcelana, cerca de ${M.VASES.cm} cm cada
datados de ${M.VASES.year}`;
      case 'sukju': return "tinta e cor sobre seda\nprovavelmente 1455";
      case 'korin': return `cada biombo ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% aberto na horizontal`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
azul-da-prússia, importado`;
      case 'sanchi': return `${M.SANCHI.d} m de largura, ${M.SANCHI.h} m de altura
${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% do percurso em volta já percorrido`;
      case 'warriors': { const b = M.buildU(u); return `${b.filter(x => x > 0.99).length} de ${M.PARTS.length} partes no lugar
mais de ${M.n0(M.ARMY.figures)} figuras no total`; }
      case 'dai': return `seda pintada, ${M.DAI.cm} cm de comprimento
mundo inferior · terra · céu`;
      case 'todaiji': return `salão com cerca de ${M.TODAI.wide} m de largura (o primeiro: ${M.TODAI.wideOld} m)
Buda com cerca de ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `consagrado em ${M.LAK.year} d.C.
${i ? M.LAK.roofs[i - 1] : "a plataforma"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
tinta e cor sobre seda`;
      case 'nataraja': return "bronze fundido, cera perdida\ndinastia Chola, Tâmil Nadu";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
lido ${Math.round(100 * M.scrollU(u))}%, da direita para a esquerda`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} milhões de cópias
de cerca de ${M.MAO.copies / 1e6} milhões`;
      case 'longmen': return `Vairocana ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} cavernas e nichos`;
      case 'borobudur': { const v = M.climb(u); return `nível ${v.lvl + 2} de 9
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "a planície"}
torre central com cerca de ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
aquarela, ouro e tinta sobre papel`;
      case 'taj': return `construído em ${M.TAJ.from}–${M.TAJ.to}
cerca de ${M.TAJ.h} m até o pináculo`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks - h} de ${M.RYO.rocks} pedras à vista
${h} escondidas deste assento`; }
    }
    return '';
  },
});
