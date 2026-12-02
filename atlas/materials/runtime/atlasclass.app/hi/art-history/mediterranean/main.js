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
${M.UNIT.works} में से ${Object.keys(M.SITE).filter(n => work(+n).y[0] <= y).length} कृतियाँ`; }
      case 'zig': return `ज़िगुरात लगभग ${M.ZIG.m} m ऊँचा
मिट्टी की ईंट, ${M.ZIG.god} के लिए`;
      case 'narmer': return `ग्रेवैक, लगभग ${M.NARMER.cm} cm
${work(13).date}`;
      case 'votive': return `भंडार में ${M.VOTIVE.n} मूर्तियाँ
सबसे ऊँची लगभग ${M.VOTIVE.tallest} cm`;
      case 'scribe': return `रँगा चूनापत्थर, ${M.SCRIBE.cm} cm
${work(15).date}`;
      case 'ur': return `${M.urSide(u + 0.07)} ओर
${M.UR.h} × ${M.UR.l} cm`;
      case 'giza': return M.PYR.map((p, i) => `${p.name}: ${p.h} m में से ${Math.round(p.h * M.pyrRise(u, i))}`).join('\n');
      case 'menkaura': return `ग्रेवैक, ${M.MENK.cm} cm
बायाँ पैर आगे`;
      case 'karnak': return `${M.KARNAK.cols} स्तंभ: ${M.KARNAK.tall} m और ${M.KARNAK.short} m
सूरज ${Math.round(M.sunEl(u))}° ऊपर`;
      case 'amarna': return `चूनापत्थर, ${M.AMARNA.h} × ${M.AMARNA.w} cm
किरणें ${pct(M.rayU(u))}`;
      case 'hunefer': return `किरण ${(M.beam(u) * 180 / Math.PI).toFixed(1)}°
समतल: हृदय हल्का है`;
      case 'lamassu': return `${M.lamView(u)}
${M.LAMASSU.legs} पैर, लगभग ${M.LAMASSU.m} m`;
      case 'agora': return `${M.AGORA_PERIODS[M.agoraPhase(u)]} इमारतें
${-M.AGORA_SPAN[0]} ईसा-पूर्व–${M.AGORA_SPAN[1]} ईस्वी में उपयोग में`;
      case 'kore': return `संगमरमर, लगभग ${M.KORE.m} m
रंग ${pct(M.paintU(u))} दिखाया गया`;
      case 'spouses': return `टेराकोटा, ${M.SPOUSES.h} × ${M.SPOUSES.l} m
${work(29).date}`;
      case 'triclinium': return `टूफ़ा और भित्तिचित्र, तारक्विनिया
${work(32).date}`;
      case 'krater': return `लाल-आकृति, ${M.KRATER.cm} cm
${M.KRATER.grounds} भूमि-रेखाएँ`;
      case 'hegeso': return `संगमरमर, लगभग ${M.HEGESO.m} m
${work(36).date}`;
      case 'pergamon': return `उत्कीर्ण पट्टा लगभग ${M.PERG.frieze} m लंबा
${M.PERG.fh} m ऊँचा`;
      case 'mosaic': return `जमाए गए टुकड़ों (टेसेरा) में से ${pct(M.tileU(u))}
कुल ${M.MOSAIC.tesserae}`;
      case 'boxer': return `काँसा, ${M.BOXER.m} m
${work(41).date}`;
      case 'pantheon': return `गुंबद ${M.PAN.d} m चौड़ा = ${M.PAN.d} m ऊँचा
छिद्र लगभग ${M.PAN.oculus} m`;
      case 'ludovisi': return `संगमरमर, ${M.LUDO.m} m
${work(47).date}`;
      case 'kouros': return `संगमरमर, लगभग ${M.KOUROS.m} m
${work(27).date}`;
      case 'doryphoros': return `कूल्हे ${(M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°, कंधे ${(-M.HIP * M.contra(u) * 180 / Math.PI).toFixed(1)}°
सिर = ऊँचाई का 1/${M.DORY.heads}`;
      case 'augustus': return `संगमरमर, ${M.AUG.m} m
डोरीफ़ोरोस ${pct(M.ghostU(u))} दिखाया गया`;
      case 'colosseum': return `${M.COL.a} × ${M.COL.b} m, ${M.COL.h} m ऊँचा
हर मंज़िल में ${M.COL.arches} मेहराब`;
      case 'hatshepsut': return `${M.HAT.terraces} terraces\n${work(21).date}`;
      case 'tut': return `ठोस सोना, ${M.TUT.kg} kg
${pct(M.opened(u))} खुला`;
      case 'apadana': return `${M.APA.total} स्तंभ, लगभग ${M.APA.m} m
${M.APA.delegations} प्रतिनिधिमंडल`;
      case 'acropolis': return `पार्थेनॉन ${M.PARTH.ends} × ${M.PARTH.sides} स्तंभ
${M.PARTH.l} × ${M.PARTH.w} m`;
      case 'vettii': return `फ़ाउसेस → आत्रियम → पेरिस्टाइल
पुनर्निर्मित ${M.VETTII.rebuilt[0]}–${M.VETTII.rebuilt[1]} ईस्वी`;
      case 'patrician': return `संगमरमर, लगभग ${M.PATR.cm} cm
${work(42).date}`;
      case 'trajan': return `${M.TRAJ.turns} में से ${Math.floor(M.frieze(u) * M.TRAJ.turns + 1e-6)} घुमाव
उत्कीर्ण पट्टा लगभग ${M.TRAJ.frieze} m`;
      case 'hammurabi': return `बेसाल्ट, ${M.CODE.m} m
लिखे गए क़ानूनों का ${pct(M.write(u))}`;
      case 'veii': return `अपोलो: टेराकोटा, लगभग ${M.VEII.m} m
${M.VEII.cellas} गर्भगृह`;
      case 'nike': return `संगमरमर, लगभग ${M.NIKE.m} m
${work(37).date}`;
    }
    return '';
  },
});
