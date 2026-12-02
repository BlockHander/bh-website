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
${M.UNIT.works} में से ${Object.keys(M.SITE).filter(n => y >= work(+n).y[0]).length} कृतियाँ`; }
      case 'crown': return `चादरी सोना और जेड, ${M.CROWN.cm} cm ऊँचा
पाँचवीं से छठी सदी ई.`;
      case 'vases': return `चीनी मिट्टी, प्रत्येक लगभग ${M.VASES.cm} cm
तिथि ${M.VASES.year}`;
      case 'sukju': return "रेशम पर स्याही और रंग\nसंभवतः 1455";
      case 'korin': return `प्रत्येक पर्दा ${M.KORIN.h} × ${M.KORIN.w} cm
${Math.round(100 * M.foldU(u))}% सपाट खुला`;
      case 'wave': return `${M.WAVE.h} × ${M.WAVE.w} cm
प्रशियन नीला, आयातित`;
      case 'sanchi': return `${M.SANCHI.d} m चौड़ा, ${M.SANCHI.h} m ऊँचा
घेरे का ${Math.round(Math.min(Math.max((M.walkBearing(u) - 90) / 360, 0), 1) * 100)}% हिस्सा चला`;
      case 'warriors': { const b = M.buildU(u); return `${M.PARTS.length} में से ${b.filter(x => x > 0.99).length} अंग अपनी जगह पर
कुल मिलाकर ${M.n0(M.ARMY.figures)} से अधिक आकृतियाँ`; }
      case 'dai': return `रंगा हुआ रेशम, ${M.DAI.cm} cm लंबा
पाताल · पृथ्वी · स्वर्ग`;
      case 'todaiji': return `सभागार लगभग ${M.TODAI.wide} m चौड़ा (पहला: ${M.TODAI.wideOld} m)
बुद्ध लगभग ${M.TODAI.buddha} m`;
      case 'lakshmana': { const r = M.riseU(u), i = r.filter(x => x > 0.5).length; return `${M.LAK.year} ई. में समर्पित
${i ? M.LAK.roofs[i - 1] : "चबूतरा"}`; }
      case 'fankuan': return `${M.FAN.h} × ${M.FAN.w} cm
रेशम पर स्याही और रंग`;
      case 'nataraja': return "ढली हुई कांस्य, लुप्त-मोम विधि\nचोल राजवंश, तमिलनाडु";
      case 'sanjo': return `${M.SANJO.h} × ${M.SANJO.w} cm
${Math.round(100 * M.scrollU(u))}% पढ़ा गया, दाएँ से बाएँ`;
      case 'forbidden': { const p = M.placeOn(M.walkZ(u)); return `${p.name}
${M.FORB.long} × ${M.FORB.wide} m`; }
      case 'mao': return `${M.n0(Math.round(M.copiesU(u) * M.MAO.copies / 1e6))} million प्रतियाँ
लगभग ${M.MAO.copies / 1e6} million में से`;
      case 'longmen': return `वैरोचन ${M.LONG.vairocana} m
${M.n0(M.LONG.caves)} गुफाएँ और आले`;
      case 'borobudur': { const v = M.climb(u); return `9 में से स्तर ${v.lvl + 2}
${M.REALM3[M.realmOf(v.lvl)]}`; }
      case 'angkor': { const r = M.stageU(u), i = r.filter(x => x > 0.5).length; return `${i ? M.STAGES[i - 1] : "मैदान"}
केंद्रीय मीनार लगभग ${M.ANGKOR.tower} m`; }
      case 'jahangir': return `${M.JAH.h} × ${M.JAH.w} cm
काग़ज़ पर जलरंग, सोना और स्याही`;
      case 'taj': return `निर्माण ${M.TAJ.from}–${M.TAJ.to}
कलश तक लगभग ${M.TAJ.h} m`;
      case 'ryoanji': { const h = M.hiddenFrom(M.viewX(u)).length; return `${M.RYO.rocks} में से ${M.RYO.rocks - h} चट्टानें दिख रही हैं
इस आसन से ${h} छिपी हैं`; }
    }
    return '';
  },
});
