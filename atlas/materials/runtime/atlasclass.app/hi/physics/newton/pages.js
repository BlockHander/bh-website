// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "आरोपित बल (N)", ylabel: "घर्षण (N)", cursor: 'friction', label: "आरोपित बल के विरुद्ध घर्षण",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "स्थैतिक: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "गतिज: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "न्यूटन के गति नियम", sub: "गति में क्या परिवर्तन लाता है",
    body: `
      <p class="lede">शुद्धगतिकी ने गति का वर्णन किया। गतिकी उसे समझाती है: <b>बल</b> एक धक्का या खिंचाव है, और बल ही गति को बदलते हैं।</p>
      <p>बल एक सदिश है, जिसे वस्तु के केंद्र से एक तीर के रूप में खींचा जाता है। 1 न्यूटन वह बल है जो 1 kg को 1 m/s² का त्वरण देता है। इस ${f(M.M1, 1)} kg के गुटके पर दो बल लगते हैं:</p>
      <table class="data">
        <tr><th>बल</th><th>प्रतीक</th><th>यहाँ</th></tr>
        <tr><td>भार (गुरुत्व)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N नीचे</td></tr>
        <tr><td>अभिलंब (सतह का)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N ऊपर</td></tr>
        <tr><td>तनाव (डोरी का)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>घर्षण</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>अवरोध (वायु का)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>हमेशा सबसे पहले एक <b>मुक्त-पिंड आरेख</b> बनाइए: वस्तु को एक बिंदु के रूप में, और उस पर लगने वाले हर बल को एक तीर के रूप में। इसे देखने के लिए गुटके पर क्लिक कीजिए।</p>
    `,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "विराम में एक गुटका",
  },
  {
    kicker: '2.1', title: "तनाव", sub: "डोरी केवल खींच सकती है",
    body: `
      <p class="lede"><b>तनाव</b> <i>T</i> डोरी या रस्सी का खिंचाव है, जो डोरी के अनुदिश लगता है। डोरी खींच सकती है, धक्का कभी नहीं दे सकती।</p>
      <p>बाईं ओर ${f(M.M1, 1)} kg का गुटका एक डोरी से लटका है। यह साम्यावस्था में है, इसलिए <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N।</p>
      <p>दाईं ओर दो डोरियाँ भार बाँटती हैं। गुटके को केवल उनके ऊर्ध्वाधर भाग थामते हैं, इसलिए 2<i>T</i> sin θ = <i>mg</i> और</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>डोरियाँ जैसे-जैसे सीधी होती हैं, θ घटता है और तनाव बढ़ता है: 70° पर ${f(M.tension2(70), 1)} N, 30° पर ${f(M.tension2(30), 1)} N, 20° पर ${f(M.tension2(20), 1)} N। इसीलिए कपड़े सुखाने की रस्सी को कभी पूरी तरह सीधा नहीं खींचा जा सकता। क्षैतिज भाग एक-दूसरे को निरस्त कर देते हैं।</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "डोरी का कोण θ (°)", ylabel: "प्रत्येक डोरी में तनाव (N)", cursor: 'tension', label: "डोरी के कोण के साथ तनाव",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">हर तनाव को भागों में बाँटने के लिए डोरियों पर क्लिक कीजिए।</p>
    `,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "एक डोरी, फिर दो",
  },
  {
    kicker: '2.2', title: "पहला नियम", sub: "जड़त्व",
    body: `
      <p class="lede">विरामावस्था में रखी वस्तु विराम में ही रहती है, और सरल रेखा में गतिमान वस्तु उसी वेग से चलती रहती है, जब तक उस पर कोई शून्येतर <b>नेट बल</b> न लगे।</p>
      <p>यह गुटका घर्षणरहित सतह पर ${f(M.V_GLIDE, 1)} m/s से फिसल रहा है। इसका भार और अभिलंब बल एक-दूसरे को निरस्त करते हैं, इसलिए Σ<i>F</i> = 0 है और कुछ भी इसकी गति नहीं बदलता। स्ट्रोब छवियाँ बराबर दूरी पर हैं।</p>
      <p><b>साम्यावस्था</b> का अर्थ है Σ<i>F</i> = 0। इसमें नियत वेग से गति भी आती है, केवल विराम ही नहीं। गति को <i>बनाए रखने</i> के लिए किसी चीज़ की आवश्यकता नहीं है।</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "समय (s)", ylabel: "स्थिति (m)", label: "स्थिति–समय: एक सीधी रेखा", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>
    `,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "नियत वेग, परिणामी बल शून्य",
  },
  {
    kicker: '2.3', title: "क्षैतिज उड़ान", sub: "गतिमान, फिर भी संतुलन में",
    body: `
      <p class="lede">${M.PLANE.m} kg का एक विमान ${M.PLANE.v} m/s की नियत चाल से, क्षैतिज, सरल रेखा में उड़ रहा है। इसका वेग नहीं बदल रहा, इसलिए प्रथम नियम के अनुसार नेट बल शून्य है।</p>
      <table class="data">
        <tr><td>उत्थापक बल (ऊपर, पंखों से)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>भार (नीचे)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>प्रणोद (आगे, प्रोपेलर से)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>अवरोध</b> (पीछे, वायु से)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>अवरोध</b> वह बल है जो कोई तरल उसमें गति के विरुद्ध लगाता है। यह चाल के साथ बढ़ता है, लगभग ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} के रूप में (<i>D</i> अवरोध गुणांक, <i>A</i> प्रवाह के सामने का क्षेत्रफल)। इंजन को विमान को गतिमान रखने की आवश्यकता नहीं है; उसे अवरोध को निरस्त करना होता है।</p>
      <p class="hintline">यहाँ तीर प्रति किलोन्यूटन ${(KN_SCALE * 100).toFixed(0)} cm पर बनाए गए हैं।</p>
    `,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "उत्थापक बल = भार, प्रणोद = अपकर्ष",
  },
  {
    kicker: '2.4', title: "दूसरा नियम", sub: "ΣF = ma",
    body: `
      <p class="lede">नेट बल अपनी दिशा में त्वरण उत्पन्न करता है, जिसका परिमाण ${tex.inline(String.raw`\frac{\Sigma F}{m}`)} है।</p>
      <p>घर्षणरहित सतह पर दोनों गुटकों को एक ही ${f(M.PUSH, 1)} N का धक्का मिलता है। ${f(M.M1, 1)} kg का गुटका ${f(M.A1, 1)} m/s² से त्वरित होता है। ${f(M.M2, 1)} kg का गुटका, जिसका द्रव्यमान दोगुना है, उसका आधा पाता है: ${f(M.A2, 1)} m/s²।</p>
      <p>अधिक बल, अधिक त्वरण। अधिक द्रव्यमान, कम त्वरण।</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "नेट बल (N)", ylabel: "त्वरण (m/s²)", label: "2 kg और 4 kg के लिए त्वरण बनाम नेट बल", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>
    `,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "2 kg और 4 kg पर समान 6.0 N",
  },
  {
    kicker: '2.5', title: "कार को कौन धक्का देता है?", sub: "सड़क",
    body: `
      <p class="lede">इंजन पहियों को घुमाता है, लेकिन इंजन कार का ही भाग है, और कोई वस्तु स्वयं को धक्का नहीं दे सकती। कार पर आगे का बल <b>सड़क</b> से आता है: टायरों पर स्थैतिक घर्षण।</p>
      <p>टायर सड़क को पीछे धकेलते हैं। तृतीय नियम के अनुसार सड़क टायरों को आगे धकेलती है, यहाँ ${f(M.CAR.F / 1000, 1)} kN के बल से। टायर फिसलता नहीं, इसलिए यह <i>स्थैतिक</i> घर्षण है, भले ही कार चल रही हो।</p>
      <p>वायु का अवरोध पीछे की ओर लगता है और <i>v</i>² के साथ बढ़ता है: ${f(M.car(M.CAR.run).v, 1)} m/s पर केवल ${f(M.car(M.CAR.run).D, 0)} N, पर राजमार्ग की चाल (30 m/s) पर ${f(M.CAR.k * 30 * 30, 0)} N। कार की चाल बढ़ने पर नेट बल, और इसलिए त्वरण, घटता जाता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "समय (s)", ylabel: "चाल (m/s)", cursor: 'car', label: "समय के साथ कार की चाल",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">तीर: प्रति किलोन्यूटन ${(KN_SCALE * 100).toFixed(0)} cm।</p>
    `,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "घर्षण आगे, अपकर्ष पीछे",
  },
  {
    kicker: '2.6', title: "घर्षण", sub: "पहले स्थैतिक, फिर गतिज",
    body: `
      <p class="lede">खुरदरे फर्श पर धक्का हर सेकंड ${f(M.RAMP, 1)} N के हिसाब से लगातार बढ़ता है। शुरू में गुटका नहीं हिलता: <b>स्थैतिक घर्षण</b> धक्के के ठीक बराबर होता है।</p>
      <p>स्थैतिक घर्षण की एक सीमा होती है, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N। इससे ज़ोर से धक्का दें तो गुटका छूट जाता है। तब <b>गतिज घर्षण</b> एक छोटे, नियत मान μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N पर काम करने लगता है, चाहे धक्का कितना भी हो। लाल तीर, यानी नेट बल, तभी दिखता है जब धक्का जीत जाता है।</p>
      <div class="charts">${frictionChart}</div>
    `,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "खुरदरे फर्श पर बढ़ता हुआ धक्का",
  },
  {
    kicker: '2.7', title: "तीसरा नियम", sub: "बल जोड़ों में होते हैं",
    body: `
      <p class="lede">यदि A, B को धक्का देता है, तो B भी उसी क्षण A को उतने ही परिमाण के बल से विपरीत दिशा में धक्का देता है।</p>
      <p>${f(M.PUSH, 1)} N का धक्का दोनों गुटकों को साथ में ${f(M.A_PAIR, 1)} m/s² से गति देता है। B (${f(M.M2, 1)} kg) को वह त्वरण देने के लिए A को उसे ${f(M.CONTACT, 1)} N से धक्का देना होगा। B, A को ${f(M.CONTACT, 1)} N से वापस धक्का देता है, इसलिए A पर नेट बल ${f(M.PUSH - M.CONTACT, 1)} N है, जो ठीक ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s² है।</p>
      <p>किसी युग्म के दोनों बल <b>अलग-अलग वस्तुओं</b> पर लगते हैं, इसलिए वे कभी एक-दूसरे को निरस्त नहीं करते। भार और अभिलंब बल एक युग्म <i>नहीं</i> हैं: दोनों एक ही गुटके पर लगते हैं। गुटके के भार का युग्मी बल वह है जिससे गुटका पृथ्वी को ऊपर खींचता है।</p>
    `,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A, B को धकेलता है, B, A को धकेलता है",
  },

  {
    kicker: '2.8', title: "निकाय का चयन", sub: "आंतरिक बल निरस्त हो जाते हैं",
    body: `
      <p class="lede">आप जिन भी वस्तुओं के चारों ओर चाहें एक सीमा खींचिए और उन्हें <b>निकाय</b> कहिए। इसके अंदर की चीज़ों के बीच के बल <b>आंतरिक</b> होते हैं। बाहर की किसी भी चीज़ से लगने वाले बल <b>बाह्य</b> होते हैं।</p>
      <p>स्केटर A (${TG.mA} kg) और स्केटर B (${TG.mB} kg) घर्षणरहित बर्फ़ पर खड़े हैं और एक हल्की रस्सी खींचते हैं। रस्सी उनमें से प्रत्येक को ${TG.T} N से खींचती है, इसलिए A का त्वरण ${f(TG.aA, 1)} m/s² और B का ${f(TG.aB, 1)} m/s² है, एक-दूसरे की ओर।</p>
      <p>स्केटरों और रस्सी को निकाय मानिए। तनाव आंतरिक हैं, और वे बराबर और विपरीत युग्मों में आते हैं, इसलिए उनका योग शून्य है। भार और अभिलंब बल बाह्य हैं, पर वे निरस्त हो जाते हैं। पूरा निकाय त्वरित नहीं हो सकता। इसका <b>द्रव्यमान केंद्र</b> अपनी जगह रहता है:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>शुरू में</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>${f(TG.run, 2)} s के बाद</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>हल्का स्केटर अधिक बर्फ़ तय करता है, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m बनाम ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, ठीक उसी अनुपात में जो <i>x</i><sub>cm</sub> को स्थिर रखता है। यदि वे साथ-साथ फिसल रहे होते, तो <i>x</i><sub>cm</sub> उसी वेग से फिसलता रहता।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "समय (s)", ylabel: "स्थिति (m)", cursor: 'tug', label: "समय के साथ दोनों स्केटरों और द्रव्यमान केंद्र की स्थितियाँ",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">यहाँ तीर: प्रति न्यूटन ${(TUG_SCALE * 100).toFixed(1)} cm। निकाय की सीमा देखने के लिए स्केटरों पर क्लिक कीजिए।</p>
    `,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "बर्फ़ पर रस्सी खींचना",
  },
  {
    kicker: '2.9', title: "द्रव्यमान केंद्र त्वरित होता है", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">निकाय के हर भाग के लिए <i>F</i> = <i>ma</i> लिखिए और उन्हें जोड़ दीजिए। आंतरिक बल युग्मों में निरस्त हो जाते हैं, और जो बचता है वह पूरे निकाय के लिए द्वितीय नियम है:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>बर्फ़ पर रखे ${f(BD.Mb, 1)} kg के तख़्ते पर ${f(BD.m, 1)} kg का गुटका रखा है, और एक रस्सी तख़्ते को ${BD.F} N से खींचती है। यह उस बल से अधिक है जिसे स्थैतिक घर्षण बाँट सकता है (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), इसलिए गुटका फिसल जाता है। गतिज घर्षण, ${f(BD.f)} N, गुटके को आगे और तख़्ते को पीछे खींचता है।</p>
      <table class="data">
        <tr><td>गुटका: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>तख़्ता: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>निकाय</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>जाँच: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}। घर्षण से <i>a</i><sub>cm</sub> पर कभी कोई फ़र्क नहीं पड़ा। बर्तनों के नीचे से मेज़पोश खींचने पर भी यही होता है: घर्षण ही बर्तनों को खींचता है, और वह उन्हें केवल μ<i>g</i> त्वरण दे सकता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "समय (s)", ylabel: "वेग (m/s)", cursor: 'board', label: "समय के साथ गुटके, तख़्ते और द्रव्यमान केंद्र का वेग",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">तीर: प्रति न्यूटन ${(F_SCALE * 100).toFixed(0)} cm। गुटके को उठाने और घर्षण युग्म देखने के लिए क्लिक कीजिए।</p>
    `,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "गुटके के नीचे से खींचा गया तख़्ता",
  },
  {
    kicker: '2.10', title: "आनत तल", sub: "अक्षों को झुकाएँ",
    body: `
      <p class="lede">ढलान पर, उसके अनुदिश और उसके लंबवत मापिए। तब भार दो भागों में बँट जाता है।</p>
      <table class="data">
        <tr><td>ढलान के अनुदिश</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>ढलान के भीतर की ओर</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>ढलान के भीतर की ओर कुछ त्वरित नहीं होता, इसलिए अभिलंब बल दूसरे भाग को निरस्त करता है: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N। केवल ढलान के अनुदिश वाला भाग बचता है: <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s²।</p>
      <p>घर्षण जोड़ने पर गुटका तब नियत चाल से फिसलता है जब tan θ = μ<sub>k</sub> हो। μ<sub>k</sub> = ${f(M.MU_K)} के लिए यह ${f(M.critical(M.MU_K), 1)}° है।</p>
      <p class="hintline">भार को बाँटने के लिए गुटके पर क्लिक कीजिए।</p>
    `,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `${M.THETA_DEG}° की ढलान`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "v के समानुपाती अपकर्ष", sub: "सीमांत वेग",
    body: `
      <p class="lede">ड्रैग बल वेग के विपरीत लगता है और चाल के साथ बढ़ता है। गाढ़े द्रवों में छोटी, धीमी वस्तुओं के लिए यह सीधे चाल के समानुपाती होता है: <i>F</i><sub>d</sub> = −<i>bv</i>।</p>
      <p>${f(DR.m, 2)} kg की एक गेंद, जिसके लिए <i>b</i> = ${f(DR.b)} kg/s है, विरामावस्था से छोड़ी जाती है। नीचे की दिशा को धनात्मक लीजिए:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>शुरू में <i>v</i> = 0 और <i>a</i> = <i>g</i> होता है। चाल बढ़ने के साथ ड्रैग बढ़ता है, इसलिए नेट बल घटता है। जब <i>bv</i> = <i>mg</i> हो जाता है, तो नेट बल शून्य हो जाता है: यही <b>सीमांत वेग</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)} है। चरों को अलग कीजिए, जहाँ ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>यहाँ τ = ${f(DR.tau)} s है। एक τ के बाद गेंद <i>v</i><sub>t</sub> का ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% प्राप्त कर लेती है; 3τ के बाद 95%; 5τ के बाद 99.3%। यह कभी ठीक-ठीक वहाँ नहीं पहुँचती।</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "समय (s)", ylabel: "चाल (m/s)", cursor: 'drag', label: "सीमांत वेग की ओर बढ़ती चाल बनाम समय",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `τ = ${f(DR.tau, 1)} s पर 63.2%`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "समय (s)", ylabel: "बल (N)", cursor: 'dragF', label: "समय के साथ अपकर्ष और भार",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "भार <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "ड्रैग <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">यहाँ तीर: प्रति न्यूटन ${(DRAG_SCALE * 100).toFixed(0)} cm। गेंद का लाइव मुक्त-पिंड आरेख देखने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "अपकर्ष −bv के साथ गिरती गेंद",
  },
  {
    kicker: "2.12 · AP Physics C", title: "वास्तविक तरल", sub: "स्थिति, और कौन-सा अपकर्ष नियम",
    body: `
      <p class="lede">गिरी हुई दूरी पाने के लिए एक बार और समाकलन कीजिए:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>कुछ τ के बाद यह <i>v</i><sub>t</sub>(<i>t</i> − τ) हो जाता है: गेंद ऐसे गिरती है मानो वह शुरू से ही <i>v</i><sub>t</sub> पर रही हो, पर τ देर से चली हो (नीचे बिंदुकित रेखा)।</p>
      <p>रैखिक ड्रैग गाढ़े द्रवों में छोटी, धीमी वस्तुओं के लिए लागू होता है। बड़ी या तेज़ वस्तुएँ द्रव को किनारे धकेलती हैं और ड्रैग <i>kv</i>² की तरह बढ़ता है, जैसे पृष्ठ 2.5 में कार का। तब ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}।</p>
      <table class="data">
        <tr><th>गिरना</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>ड्रैग</th></tr>
        <tr><td>कोहरे की बूँद, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>शहद में स्टील की गेंद, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>बारिश की बूँद, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>बारिश की बूँद के लिए <i>bv</i> के अनुसार ${f(M.drop(1e-3).vLin, 0)} m/s का पूर्वानुमान मिलता। वास्तव में यह लगभग 6.5 m/s से गिरती है, जैसा <i>kv</i>² बताता है।</p>
      <p>शहद में स्टील की गेंद (वास्तविक आकार से 10 गुना बड़ी दिखाई गई) पर उत्प्लावन बल <i>B</i> भी लगता है, इसलिए <i>mg</i> बदलकर <i>mg</i> − <i>B</i> हो जाता है और ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}। τ केवल ${f(HN.tau * 1000, 1)} ms होने से यह एक मिलीमीटर के अंश में ही सीमांत चाल पर पहुँच जाती है, इसलिए लगता है कि यह शुरू से ही एकसमान गति से डूब रही है।</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "समय (s)", ylabel: "गिरी दूरी (m)", label: "गिरी हुई दूरी बनाम समय, उसकी अनंतस्पर्शी के साथ",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "समय (s)", ylabel: "चाल (m/s), समान v_t", label: "रैखिक और द्विघात ड्रैग, समान सीमांत चाल",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>², <i>v</i><sub>t</sub> से नीचे <i>bv</i> से कमज़ोर होता है, इसलिए समान <i>v</i><sub>t</sub> पर यह जल्दी पास पहुँच जाता है: <i>t</i> = τ पर ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}%, 63% नहीं।</p>
      <p class="hintline">यहाँ तीर: प्रति न्यूटन ${HONEY_SCALE} m। गेंद पर लगने वाले बल देखने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "शहद में डूबती इस्पात की गेंद",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `हल्के रंग का डिब्बा निकाय है: दोनों स्केटर और रस्सी। A पर तनाव और B पर तनाव आंतरिक बल हैं; ये बराबर और विपरीत हैं, इसलिए इनका योग शून्य है। प्रत्येक स्केटर का भार बर्फ़ के अभिलंब बल से संतुलित हो जाता है। कोई नेट बाह्य बल न होने पर द्रव्यमान केंद्र (चौथाई भाग वाली चकती) गति नहीं कर सकता।`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["आंतरिक: A पर T + B पर T", `${TG.T} − ${TG.T} = 0 N`], ["बाह्य: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `अलग करके देखने पर घर्षण का युग्म दिखता है: पटल गुटके को आगे खींचता है, गुटका पटल को पीछे खींचता है, प्रत्येक ${f(BD.f)} N से। गुटका + पटल निकाय के भीतर ये कट जाते हैं। केवल खींचने वाला बल F बाह्य है, इसलिए द्रव्यमान केंद्र F/M से त्वरित होता है, जो गुटके और पटल के त्वरणों के बीच है।`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>board</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>block</sub>, v<sub>board</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `गेंद सिकुड़कर अपने मुक्त-पिंड आरेख में बदल जाती है: भार नीचे, ड्रैग ऊपर। ड्रैग bv है, इसलिए यह चाल के साथ बढ़ता है, जब तक भार के बराबर न हो जाए, और नेट बल (लाल) समाप्त हो जाता है। त्वरण g e<sup>−t/τ</sup> है: शुरू में सबसे अधिक, सीमांत चाल पर शून्य।`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["चाल v", `${f(r.v)} m/s = v<sub>t</sub> का ${(100 * r.v / DR.vt).toFixed(1)}%`], ["अपकर्ष bv", `${f(r.D)} N`], ["भार mg", `${f(DR.W)} N`], ["परिणामी बल, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `तीन बल, पहले से संतुलित: भार नीचे; ड्रैग और उत्प्लावन ऊपर। गेंद सीमांत चाल पर है, इसलिए स्ट्रोब प्रतिबिंब समान दूरी पर हैं। यहाँ ड्रैग रैखिक है क्योंकि रेनॉल्ड्स संख्या ρvd/η, जो द्रव को किनारे धकेलने की तुलना उसकी श्यानता से करती है, 1 से बहुत कम है।`,
    facts: () => [["भार mg", `${f(HN.W * 1000, 1)} mN`], ["उत्प्लावन बल B", `${f(HN.B * 1000, 1)} mN`], ["ड्रैग bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["परिणामी बल", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["रेनॉल्ड्स संख्या", f(HN.Re, 3)]] },
  tension: { text: `प्रत्येक तनाव एक क्षैतिज घटक और एक ऊर्ध्वाधर घटक (धूसर) में बँट जाता है। क्षैतिज घटक बराबर और विपरीत हैं, इसलिए कट जाते हैं। दोनों ऊर्ध्वाधर घटकों का योग भार के बराबर है। डोरियाँ जितनी अधिक सपाट होंगी, प्रत्येक ऊर्ध्वाधर घटक उतना छोटा होगा, इसलिए तनाव को उतना ही बड़ा होना पड़ेगा।`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["कोण θ", `${th.toFixed(1)}°`], ["प्रत्येक तनाव T", `${f(T)} N`], ["ऊर्ध्वाधर घटक T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["क्षैतिज घटक T cos θ", `${f(T * Math.cos(r))} N, कटते हुए`]]; } },
  plane: { text: `चार बल, दो संतुलित युग्म। ध्यान दीजिए कि ये तीसरे नियम के युग्म नहीं हैं: चारों विमान पर ही लगते हैं। उत्थापक बल और भार संतुलित हैं क्योंकि विमान न ऊपर चढ़ रहा है, न नीचे आ रहा है; प्रणोद और ड्रैग संतुलित हैं क्योंकि इसकी चाल बदल नहीं रही।`,
    facts: () => [["उत्थापक बल − भार", "0 N"], ["प्रणोद − अपकर्ष", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, स्थिर`]] },
  car: { text: `भार और अभिलंब बल कट जाते हैं। क्षैतिज दिशा में दो बल हैं: सड़क से स्थैतिक घर्षण, आगे की ओर, और वायु का ड्रैग, पीछे की ओर। इनका अंतर नेट बल (लाल) है।`,
    facts: s => { const c = M.car(s.car.t); return [["सड़क का घर्षण (आगे)", `${f(M.CAR.F)} N`], ["वायु अपकर्ष (पीछे)", `${f(c.D)} N`], ["परिणामी बल", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `गुटका सिकुड़कर एक बिंदु बन जाता है, और केवल उस पर लगने वाले बल बचते हैं: उसका मुक्त-पिंड आरेख। दो बराबर और विपरीत बल हैं, इसलिए नेट बल शून्य है और वह विराम में रहता है।`,
    facts: () => [["भार F<sub>g</sub>", `${f(M.W1)} N नीचे`], ["अभिलंब F<sub>N</sub>", `${f(M.FN)} N ऊपर`], ["परिणामी बल", "0 N"]] },
  glide: { text: `मुक्त-पिंड आरेख विराम में रखे गुटके जैसा ही है। Σ<i>F</i> = 0 का अर्थ “गति नहीं कर रहा” नहीं है। इसका अर्थ है “वेग बदल नहीं रहा”।`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, स्थिर`], ["परिणामी बल", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `लाल तीर प्रत्येक गुटके पर नेट बल हैं: समान 6.0 N। प्रत्येक का त्वरण पाने के लिए इसे उसके द्रव्यमान से भाग दीजिए।`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `गुटके पर लगने वाले चारों बल, लाइव। ऊपर और नीचे के बल कट जाते हैं। क्षैतिज दिशा में घर्षण धक्के के बराबर रहता है, जब तक धक्का ${f(M.F_SMAX)} N से अधिक न हो जाए। उसके बाद घर्षण घटकर ${f(M.F_K)} N हो जाता है और अंतर गुटके को त्वरित करता है।`,
    facts: s => { const r = M.friction(s.friction.t); return [["धक्का F<sub>app</sub>", `${f(r.F)} N`], [`घर्षण (${r.kind})`, `${f(r.f)} N`], ["परिणामी बल", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `क्षण भर के लिए अलग करने पर युग्म आसानी से दिखता है: A, B को ${f(M.CONTACT, 1)} N से आगे धकेलता है और B, A को ${f(M.CONTACT, 1)} N से पीछे धकेलता है। परिमाण बराबर, दिशा विपरीत, और बल अलग-अलग गुटकों पर।`,
    facts: () => [["A पर F (बाहरी धक्का)", `${f(M.PUSH, 1)} N →`], ["F<sub>B on A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A on B</sub>", `${f(M.CONTACT, 1)} N →`], ["दोनों का त्वरण है", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `भार (सीधे नीचे) की जगह झुकी हुई अक्षों के अनुदिश उसके दो घटक ले लिए जाते हैं। अभिलंब बल ढलान के भीतर की ओर वाले घटक को संतुलित करता है। ढलान के अनुदिश घटक नेट बल है, इसलिए गुटका आनत तल पर नीचे की ओर तेज़ होता है।`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
