// Unit 4 of AP Art History: Later Europe and Americas, 1750–1980 CE, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import { work } from '../works.js';
import * as M from './model.js';

const N = Object.fromEntries(Object.entries(M.SCENE).map(([n, k]) => [k, +n]));
// one or two short lines per scene; a scene not listed shows its work's date and medium
const READ = {
  cover: u => `${Math.round(M.tlYear(u))}
${M.UNIT.works} में से ${M.ORDER.filter(n => work(n).y[0] <= M.tlYear(u)).length} कृतियाँ`,
  monticello: u => u < 0.25 ? `begun ${M.MONTICELLO.begun}` : u < 0.5 ? "पोर्टिको" : `गुंबद (पुनर्निर्माण ${M.MONTICELLO.remodel}–${M.MONTICELLO.done})`,
  washington: () => `${M.HOUDON.rods} छड़ों का फ़ेसेस
संगमरमर, ${work(104).date}`,
  odalisque: () => `${M.ODALISQUE.salon} का सैलों
“दो-तीन कशेरुकाएँ ज़्यादा”`,
  liberty: () => `जुलाई ${M.JULY.year}: ${M.JULY.days} दिन की लड़ाई`,
  westminster: () => `आग ${M.WESTMINSTER.fire} · डिज़ाइन जीता ${M.WESTMINSTER.won}
निर्मित ${M.WESTMINSTER.built.join('–')}`,
  stonebreakers: () => `आदमकद; नष्ट ${M.STONE.lost}`,
  lazare: () => `स्टेशन के लगभग ${M.LAZARE.canvases} कैनवस, ${M.LAZARE.show}`,
  starry: () => `${M.STARRY.stars} तारे और अर्धचंद्र
सैं-रेमी, जून 1889`,
  coiffure: u => u < 0.35 ? "ड्राईपॉइंट: रेखा" : "एक्वाटिंट: स्वर",
  gauguin: () => `लगभग ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm
दाएँ से बाएँ पढ़ा जाता है`,
  victoire: () => `${M.CEZANNE.times} से अधिक बार चित्रित`,
  demoiselles: () => `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm
पहली बार प्रदर्शित ${M.DEMOISELLES.shown}`,
  klimt: () => `${M.KLIMT.cm} × ${M.KLIMT.cm} cm, सोने की पत्ती`,
  goldfish: () => `${M.GOLDFISH.fish} सुनहरी मछलियाँ
हरे पर लाल`,
  goya: () => `प्रकाशित ${M.GOYA.published}
गोया की मृत्यु के ${M.GOYA.published - M.GOYA.died} वर्ष बाद`,
  slaveship: () => `ज़ोंग, ${M.ZONG.year}: लगभग ${M.ZONG.dead} मारे गए
रॉयल अकादमी, ${M.ZONG.ra}`,
  olympia: () => `${M.OLYMPIA.salon} का सैलों
टिशियन के बाद, ${M.OLYMPIA.titian}`,
  burghers: u => { const hi = M.smooth(0.35, 0.5, u) * (1 - M.smooth(0.8, 0.95, u)); return `${M.BURGHERS.men} burghers, ${M.BURGHERS.siege}\n${hi > 0.5 ? `${M.BURGHERS.unveiled} के चबूतरे पर` : "सड़क के स्तर पर"}`; },
  savoye: u => `5 में से बिंदु ${Math.min(4, Math.floor(u / 0.18)) + 1}: ${M.FIVE[Math.min(4, Math.floor(u / 0.18))]}`,
  migration: u => `${M.MIGRATION.colors} में से रंग ${Math.min(M.MIGRATION.colors, 1 + Math.floor(u * M.MIGRATION.colors))} (योजनाबद्ध)
${M.MIGRATION.panels} पट्ट`,
  alameda: () => `लगभग ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m, भित्तिचित्र (फ्रेस्को)`,
  fountain: () => `प्रस्तुत ${M.FOUNTAIN.first}
यह संस्करण ${M.FOUNTAIN.second}`,
  lipstick: () => `लगभग ${M.LIPSTICK.ft} ft · ${M.LIPSTICK.installed}
इस्पात में दोबारा बना ${M.LIPSTICK.remade}`,
  daguerre: () => "एक्सपोज़र: कई मिनट\nएक पट्टिका, कोई निगेटिव नहीं",
  nadar: () => `हवाई तस्वीरें ${M.NADAR.aerial}
लिथोग्राफ़ ${work(114).date}`,
  muybridge: u => `${M.MUYBRIDGE.cameras} में से फ़्रेम ${Math.min(M.MUYBRIDGE.cameras, Math.floor(u * M.MUYBRIDGE.cameras) + 1)}`,
  carson: u => `${M.CARSON.floors} में से मंज़िल ${Math.max(1, Math.round(M.stage(u, 0.05, 0.55) * M.CARSON.floors))}`,
  seagram: () => `${M.SEAGRAM.floors} मंज़िलें, लगभग ${M.SEAGRAM.m} m
लगभग ${M.SEAGRAM.back} m पीछे हटाई गई`,
  marilyn: () => `${2 * M.MARILYN.per} चित्र: ${M.MARILYN.per} + ${M.MARILYN.per}`,
  narcissus: () => `${M.NARCISSUS.balls.toLocaleString('en-US')} दर्पण-गोले
हर एक ${M.NARCISSUS.lire.toLocaleString('en-US')} लीरे`,
  jetty: u => `लगभग ${M.JETTY.ft.toLocaleString('en-US')} ft × ${M.JETTY.wide} ft
झील ${M.lakeLevel(u) > 0.6 ? "ऊँचा: डूबा हुआ" : M.lakeLevel(u) < 0.25 ? "नीचा: दिखाई देता" : 'changing'}`,
};

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const k = page.scene, u = M.U(s, k);
    if (READ[k]) return READ[k](u);
    const w = work(N[k]); return `${w.date}\n${w.medium}`;
  },
});
