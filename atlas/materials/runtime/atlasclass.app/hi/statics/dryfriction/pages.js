// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "घर्षण", sub: "वह बल जो केवल उतना ही पीछे धकेलता है जितना ज़रूरी हो",
    body: `
      <p class="lede">एक ब्लॉक को तख्ते पर रखें और तख्ते को झुकाएँ। कुछ देर तक कुछ नहीं होता: सतह ढलान के अनुदिश ब्लॉक को थामने भर का बल लगाती है। फिर अचानक वह फिसल जाता है।</p>
      <p>यही <b>शुष्क घर्षण</b> है। जब तक ब्लॉक टिका है, घर्षण बल <i>F</i> उतना ही होता है जितना संतुलन के लिए चाहिए, अभिलंब बल <i>N</i> द्वारा तय सीमा तक:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> <b>स्थैतिक घर्षण गुणांक</b> है; <i>μ</i><sub>k</sub>, पहले से फिसलती सतह के लिए, आम तौर पर लगभग एक-चौथाई कम होता है। इनमें से कोई भी इस पर निर्भर नहीं करता कि कितना क्षेत्रफल संपर्क में है। लकड़ी पर लकड़ी के लिए यह लगभग 0.3 से 0.7 होता है।</p>
      <p>तल पर, <i>F</i> = <i>W</i> sin <i>θ</i> और <i>N</i> = <i>W</i> cos <i>θ</i>। फिसलना तब शुरू होता है जब <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, यानी <b>स्थैतिक घर्षण कोण</b> पर:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>इस ${TI.m} kg के ब्लॉक (<i>W</i> = ${f(TI.W)} N) के लिए <i>μ</i><sub>s</sub> = ${TI.mus} है, इसलिए वह ${f(TI.phi, 1)}° पर फिसलता है, उसका भार चाहे जो हो। वहाँ <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N और <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N है, ठीक सीमा पर।</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "घर्षण कोण तक झुकते तल पर ब्लॉक",
  },
  {
    kicker: '7.1', title: "फिसलना या पलटना", sub: "संतुलन खोने के दो तरीके",
    body: `
      <p class="lede">क्रेट को बगल से धकेलें तो वह दो तरह से विफल हो सकता है: वह <b>फिसल</b> सकता है, या अपने आगे के कोने पर <b>पलट</b> सकता है। हर एक के लिए धक्का निकालें, और जो छोटा हो वही होता है।</p>
      <p>इस क्रेट का भार ${TP.W} N है, चौड़ाई ${TP.b} m है, और उसे उसकी बगल पर ${TP.h} m ऊपर धकेला जाता है, <i>μ</i><sub>s</sub> = ${TP.mus} के साथ।</p>
      <p><b>फिसलना:</b> <i>N</i> = <i>W</i>, और घर्षण अपनी सीमा तक तब पहुँचता है जब</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>पलटना:</b> पलटने की कगार पर फर्श केवल आगे के कोने को छूता है, इसलिए <i>N</i> और <i>F</i> वहीं लगते हैं। उस कोने के परितः आघूर्ण:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N पहले आता है, इसलिए वह फिसलता है। <i>N</i> को देखें: धक्का बढ़ने पर उसकी क्रिया रेखा <i>x</i> = <i>Ph</i>/<i>W</i> से आगे की ओर खिसकती है, और 200 N पर ${f(TP.Pslip * TP.h / TP.W, 2)} m तक पहुँचती है, जो अब भी आधी चौड़ाई 0.5 m के भीतर है।</p>
      <p>${TP.hEq} m से ऊपर धकेलें तो पलटने वाला धक्का 200 N से नीचे आ जाता है: तब वह पहले पलटता है। इसीलिए ऊँचे डिब्बे को नीचे से धकेला जाता है।</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "बगल से धकेला गया क्रेट",
  },
  {
    kicker: '7.2', title: "टिकी हुई सीढ़ी", sub: "फिसलने से पहले कितनी चपटी हो सकती है?",
    body: `
      <p class="lede">${LA.W} N भार की ${LA.L} m लंबी सीढ़ी एक चिकनी दीवार से टिकी है। दीवार केवल सीधे बाहर की ओर धकेल सकती है, इसलिए सीढ़ी के पाँव को फिसलने से केवल फर्श का घर्षण रोकता है।</p>
      <p>तीन समीकरण, तीन अज्ञात: पाँव पर <i>N</i><sub>A</sub> और <i>F</i><sub>A</sub>, दीवार पर <i>N</i><sub>B</sub>।</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>75° पर पाँव को फर्श के दिए जा सकने वाले ${f(at75.Fmax, 0)} N में से केवल ${f(at75.F)} N चाहिए (<i>μ</i> = ${LA.mu})। इसे और चपटा झुकाएँ तो ज़रूरत बढ़ती है। यह सीमा के बराबर तब होती है जब</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>लंबाई और भार कट जाते हैं: कोण केवल <i>μ</i> तय करता है। असली सीढ़ियाँ 75° के आसपास (ऊँचाई और दूरी 4 के अनुपात 1) लगाई जाती हैं, जो उससे काफ़ी दूर है।</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "सीढ़ी जो चपटी होते-होते फिसल जाती है",
  },
  {
    kicker: '7.3', title: "फन्नियाँ", sub: "छोटा धक्का, बड़ा उठान",
    body: `
      <p class="lede"><b>फन्नी</b> बगल के धक्के को बड़े उठान में बदल देती है। यहाँ ${WE.a}° की फन्नी को चिकनी ऊर्ध्वाधर पथदर्शिका में थमे ${WE.W} kN के ब्लॉक के नीचे ठोका गया है, और फन्नी के दोनों फलकों पर <i>μ</i><sub>s</sub> = ${WE.mu} है।</p>
      <p>ब्लॉक और फन्नी को अलग-अलग बनाएँ। हर फलक पर घर्षण उस फिसलन का विरोध करता है जो होने वाली है। अकेला ब्लॉक, ऊर्ध्वाधर दिशा में:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>फन्नी, ऊर्ध्वाधर दिशा में, फर्श का <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN देती है; क्षैतिज दिशा में, उसे लगने वाला धक्का:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>चिकने फलकों के साथ केवल ${f(WE.P0, 2)} kN लगता; घर्षण अधिकतर प्रयास खा जाता है। पर वह उसे लौटा भी देता है: धक्का हटा दें और फन्नी जहाँ है वहीं टिकी रहती है। उसे बाहर निकालने के लिए ${f(-WE.Pout, 2)} kN का खिंचाव चाहिए। फन्नी <b>स्वतः-बंधक</b> है, इसीलिए दरवाज़े का स्टॉपर काम करता है।</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "पथदर्शिका में ब्लॉक के नीचे ठोकी गई फन्नी",
  },
  {
    kicker: '7.4', title: "पट्टा घर्षण", sub: "हर फेरा पकड़ को कई गुना कर देता है",
    body: `
      <p class="lede">रस्सी को खंभे पर लपेटें और खींचें। लपेट के अनुदिश तनाव बदलता है, क्योंकि घर्षण हर बिंदु पर थोड़ा-थोड़ा थामता है। इन टुकड़ों को जोड़ने पर</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> बड़ा तनाव है, उस ओर जिधर रस्सी फिसलने वाली है, और <i>β</i> लपेट कोण है, <b>रेडियन में</b>। खंभे की त्रिज्या इसमें नहीं आती।</p>
      ${tbl(['wrap', "<i>β</i>", "थामने वाला बल <i>T</i><sub>1</sub>"], [["आधा फेरा", 'π', `${f(M.holdOf(Math.PI))} N`], ["एक चक्कर", '2π', `${f(M.BELT_1)} N`], ["डेढ़ फेरा", '3π', `${f(M.BELT_15)} N`]])}
      <p>${BE.T2} N के भार और <i>μ</i> = ${BE.mu} के साथ, हर आधा फेरा थामने वाले बल को <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)} से भाग देता है। कुछ फेरे और एक हाथ जहाज़ थाम लेता है: नाविक की क्लीट या घाट का बोलार्ड इसी तरह काम करता है। यही नियम तय करता है कि पट्टा फिसलने से पहले पुली को कितनी ज़ोर से चला सकता है।</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "खंभे पर लिपटी रस्सी",
  },
];

export const PLATES = {
  tilt: { text: "झुकाव के साथ घर्षण (लाल) बढ़ता है जब तक वह अपनी सीमा μsN तक नहीं पहुँच जाता, घर्षण कोण पर।",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["आवश्यक <i>F</i>", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["पर फिसलता है", `${f(TI.phi)}°`]]; } },
  tip: { text: "धक्का बढ़ने पर अभिलंब बल आगे के कोने की ओर खिसकता है। घर्षण पहले चुक जाता है।",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["पर फिसलता है", `${f(TP.Pslip, 0)} N`], ["सिरे पर", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "पाँव को चाहिए घर्षण (लाल) बनाम सीमा μN (निशान)। वे 59° पर मिलते हैं।",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["आवश्यक <i>F</i><sub>A</sub>", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "ब्लॉक और फन्नी, तीनों फिसलते फलकों पर गति का विरोध करता घर्षण।",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["बाहर खींचने के लिए", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "रस्सी, खंभा और भार। लपेट का हर रेडियन थामने वाले बल को e^(−0.3) गुना कर देता है।",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
