// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `ऊँचाई: प्रत्येक ग्रिड वर्ग ${f(1 / HS, 0)} V के बराबर।`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "अध्याय 13", title: "धारा", sub: "गतिमान आवेश",
    body: `
      <p class="lede">बैटरी अपने दो टर्मिनलों के बीच एक निश्चित विभवांतर बनाए रखती है। उन्हें तार से जोड़िए और धातु के भीतर का क्षेत्र उसके मुक्त आवेशों को आगे धकेलता है: यही <b>धारा</b> है।</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, मानो <i>धनात्मक</i> आवेश गतिमान हो; इलेक्ट्रॉन विपरीत दिशा में अपवाहित होते हैं। Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> लंबाई के टुकड़े में <i>nqA</i>Δ<i>x</i> आवेश होता है, जो सब Δ<i>t</i> में <i>A</i> को पार कर जाता है। व्यापक रूप में ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}।</p>
      <table class="data">
        <tr><td>ताँबे के 1 mm² में 1 A: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>अपवाह चाल <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>हर इलेक्ट्रॉन तेज़ होता है, किसी आयन से टकराकर रुक जाता है, फिर शुरू करता है (ड्रूड मॉडल), और औसतन <i>v</i><sub>d</sub> रहता है: प्रति मीटर ${f(CU.hours, 1)} घंटे। फिर भी लैंप तुरंत जलता है, क्योंकि क्षेत्र तार में बहुत तेज़ी से फैलता है।</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "समय (टक्कर)", ylabel: "एक इलेक्ट्रॉन की चाल / v_d", cursors: ['drude'], label: "एक इलेक्ट्रॉन की आरी-दंत जैसी चाल, जिसका औसत अपवाह चाल है",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">जो टुकड़ा <i>A</i> को पार करता है उसे देखने के लिए तार पर क्लिक कीजिए। आकृति वास्तविक आकार से ${MAG}× बड़ी है; अपवाह वास्तविकता से ${SPEEDUP}× तेज़ है।</p>
    `,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "इलेक्ट्रॉन धारा की विपरीत दिशा में अपवाहित होते हैं",
  },
  {
    kicker: '13.1', title: "प्रतिरोध", sub: "लंबा और पतला तार अधिक प्रतिरोध करता है",
    body: `
      <p class="lede"><b>प्रतिरोध</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, ओम (V/A) में, यह बताता है कि किसी वस्तु में से धारा प्रवाहित करना कितना कठिन है।</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>पदार्थ <b>प्रतिरोधकता</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} तय करता है (ताँबा ${sci(M.RHO.copper, 2)}, नाइक्रोम ${sci(M.RHO.nichrome, 2)} Ω·m); आकार <i>L</i>/<i>A</i> तय करता है। दुगुनी लंबाई: श्रेणी में दो टुकड़े, <i>R</i> दुगुना। दुगुना व्यास: साथ-साथ चार तार, <i>R</i> का चौथाई।</p>
      <p>नाइक्रोम के तार ${f(M.RES.dThin * 1e3, 1)} और ${f(M.RES.dThick * 1e3, 1)} mm मोटे हैं, प्रत्येक पर 1.5 V। दोनों में वाहक समान चाल से अपवाहित होते हैं (समान ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); मोटे तार में चार गुना वाहक हैं।</p>
      <div class="charts">${chart({ ...R.res, xlabel: "लंबाई L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "दो व्यासों के लिए लंबाई के साथ प्रतिरोध",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">मोटे तार को चार भागों में बाँटने के लिए क्लिक कीजिए। लंबाई प्रति मीटर ${LEN_SCALE * 100} cm; मोटाई बढ़ाकर दिखाई गई है।</p>
    `,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "वही 1.5 V, अलग-अलग आकृतियाँ",
  },
  {
    kicker: '13.2', title: "ओम का नियम", sub: "V = IR",
    body: `
      <p class="lede">ओमीय चालक में धारा उसके सिरों के बीच की वोल्टता के समानुपाती होती है; इनका अनुपात उसका प्रतिरोध है।</p>
      <p>धातु में ओम के नियम <i>J</i> = σ<i>E</i> से शुरू कीजिए, जहाँ तार के अनुदिश ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} है:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.R} Ω पर ${M.OHM.E} V से ${f(ohmI, 1)} A धारा बहती है। हर बिंदु को उसके विभव की ऊँचाई पर खींचा गया है: बैटरी आवेश को ${M.OHM.E} V ऊपर उठाती है, आदर्श तार समतल रहते हैं, और प्रतिरोधक एक ढलान है। प्रतिरोधक से धारा की दिशा में चलने पर विभव <i>घटता</i> है।</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "3 ओम के प्रतिरोधक के लिए धारा बनाम वोल्टता: एक सीधी रेखा",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "ढाल 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">प्रतिरोधक में क्षेत्र देखने के लिए क्लिक कीजिए। ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "बैटरी से ऊपर, प्रतिरोधक से नीचे",
  },
  {
    kicker: '13.3', title: "शक्ति", sub: "P = IΔV",
    body: `
      <p class="lede">प्रत्येक कूलॉम बैटरी में Δ<i>V</i> जूल ऊर्जा पाता है और प्रतिरोधक में उसे ऊष्मा के रूप में, तथा बल्ब में प्रकाश के रूप में भी, छोड़ देता है।</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>अंतिम दो में Δ<i>V</i> = <i>IR</i> का उपयोग हुआ है: धारा ज्ञात हो तो <i>I</i>²<i>R</i> (श्रेणी), वोल्टता ज्ञात हो तो ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} (समांतर)। मात्रक: वाट, J/s।</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>ऊर्जा <i>E</i> = <i>Pt</i>: हर ${M.BULB.run} s में ${f(bulbP * M.BULB.run, 0)} J।</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "समय (s)", ylabel: "ऊर्जा (J)", cursors: ['energy'], label: "समय के साथ दी गई ऊर्जा: ढाल P वाली सीधी रेखा", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "ढाल P = 6 W"] }] })}</div>
      <p class="hintline">काँच हटाने के लिए बल्ब पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "छह वाट ऊष्मा और प्रकाश",
  },
  {
    kicker: '13.4', title: "विद्युत वाहक बल", sub: "एक वास्तविक बैटरी",
    body: `
      <p class="lede"><b>विद्युत वाहक बल</b> ℰ वह ऊर्जा है जो बैटरी की रासायनिक क्रिया प्रत्येक कूलॉम को देती है। नाम के बावजूद यह बल नहीं है।</p>
      <p>वास्तविक बैटरी में एक <b>आंतरिक प्रतिरोध</b> <i>r</i> होता है, और धारा उसके भीतर <i>Ir</i> खो देती है:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>यहाँ ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω है, और बल्ब का <i>R</i> ${M.CELL.Rmin}–${M.CELL.Rmax} Ω तक बदलता है। धारा अधिक, टर्मिनल वोल्टता कम, और <i>I</i>²<i>r</i> बैटरी को गर्म करता है। बल्ब को ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)} मिलता है; <i>R</i> = <i>r</i> पर ${tex.inline(String.raw`\frac{dP}{dR} = 0`)}, जहाँ वह सबसे अधिक चमकता है: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}।</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "भार R (Ω)", ylabel: "बल्ब को शक्ति (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "भार प्रतिरोध के साथ भार की शक्ति, R = r पर अधिकतम",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">बैटरी खोलने के लिए उस पर क्लिक कीजिए। ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "विद्युत वाहक बल 12 V, आंतरिक प्रतिरोध 2 Ω",
  },
  {
    kicker: '13.5', title: "श्रेणी और समांतर क्रम", sub: "एक ही पथ, या साथ-साथ",
    body: `
      <p class="lede"><b>श्रेणी</b> क्रम में धारा के लिए एक ही पथ होता है, इसलिए वह हर प्रतिरोधक में समान रहती है और वोल्टताएँ जुड़ती हैं। <b>समांतर</b> क्रम में हर शाखा उन्हीं दो बिंदुओं के बीच होती है, इसलिए वोल्टता समान रहती है और धाराएँ जुड़ती हैं।</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>श्रेणी, 9 V</th><th>समांतर, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>श्रेणी में और जोड़ने से <i>R</i><sub>eq</sub> बढ़ता है; समांतर में और जोड़ने से यह घटता है, सबसे छोटी शाखा से भी कम हो जाता है। समांतर क्रम में बिंदु पटरियों के अनुदिश तेज़ हो जाते हैं, जहाँ शाखाओं की धाराएँ मिलती हैं।</p>
      <p class="hintline">किसी भी परिपथ को ऊपर उठाने के लिए क्लिक कीजिए। बिंदु की चाल ∝ धारा (समांतर में प्रति ऐम्पियर ${f(K_DOT.parallel / K_DOT.series, 1)}× तेज़)।</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω और 4 Ω; 2, 4 और 6 Ω",
  },
  {
    kicker: '13.6', title: "संयोजन", sub: "सरल करें, फिर वापस हल करें",
    body: `
      <p class="lede">श्रेणी और समांतर भागों वाला परिपथ चरण-दर-चरण एक तुल्य प्रतिरोधक में बदल जाता है। फिर हर वोल्टता और धारा के लिए उलटे क्रम में चलिए।</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub> में एक ही धारा है: श्रेणी में, 4 + 2 + 2 = ${M.COMBO.R245} Ω।</li>
        <li>R<sub>3</sub> और वह ${M.COMBO.R245} Ω उन्हीं दो बिंदुओं के बीच हैं: समांतर में, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}।</li>
        <li>R<sub>1</sub> उसके साथ श्रेणी में: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, इसलिए <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A।</li>
      </ol>
      <table class="data">
        <tr><th>वापस निकालिए</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (समांतर भाग)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>हर चरण में वही 2.5 A बहती है: “तुल्य” का यही अर्थ है। (ऑर्गनाइज़र R<sub>245</sub> = 10 Ω और 3.667 Ω लिखता है; जैसा नामांकित है, 4 + 2 + 2 = 8 Ω।)</p>
      <p class="hintline">पूरे परिपथ (1) को ऊपर उठाने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "पाँच प्रतिरोधक से एक",
  },
  {
    kicker: '13.7', title: "किरखोफ़ के नियम", sub: "आवेश और ऊर्जा संरक्षित",
    body: `
      <p class="lede">अलग-अलग शाखाओं में दो बैटरियाँ हों तो परिपथ एक प्रतिरोधक में नहीं बदलता। किरखोफ़ के दो नियम हमेशा काम करते हैं।</p>
      <ul class="rules"><li><b>संधि नियम</b> (आवेश संरक्षित रहता है): अंदर आने वाली = बाहर जाने वाली। A पर <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>।</li>
        <li><b>पाश नियम</b> (ऊर्जा संरक्षित रहती है): किसी भी पाश में एक चक्कर पर ${tex.inline(String.raw`\sum \Delta V = 0`)}। प्रतिरोधक से धारा की दिशा में −<i>IR</i>; बैटरी में − से + की ओर, +ℰ।</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>इसलिए <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, जो ऑर्गनाइज़र के उत्तर हैं। इसके लिए 6 V बैटरी का + सिरा नीचे होना चाहिए, जैसा यहाँ बना है। उसकी शीट में + ऊपर बना है: तब पाश 2 में −6 आता है और <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A होता है, धारा विपरीत दिशा में।</p>
      <p class="hintline">ऊपर उठाने और हर पाश पर चलने के लिए क्लिक कीजिए। ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; प्रत्येक पाश में ΣΔV = 0",
  },
  {
    kicker: '13.8', title: "RC परिपथ", sub: "आवेशन और विसर्जन",
    body: `
      <p class="lede"><b>a</b> पर बैटरी <i>R</i> के रास्ते संधारित्र को आवेशित करती है; <b>b</b> पर संधारित्र धारा को <i>R</i> से वापस धकेलता है, जब तक वह खाली न हो जाए।</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(अलग से: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}।) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}। τ = <i>RC</i> = ${f(RC.tau, 1)} s: एक τ बाद <i>q</i>, ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC का 63.2% होता है और <i>I</i>, ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA का 36.8%। निरावेशन में <i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>।</p>
      <p>खाली संधारित्र तार की तरह काम करता है; भरा हुआ, खुले परिपथ की तरह। बैटरी के <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ में से आधा संचित होता है, आधा ऊष्मा बनता है।</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "समय (s)", ylabel: "अधिकतम का %", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "आवेशन और निरावेशन के दौरान समय के साथ आवेश और धारा",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">ऊपर उठाने के लिए क्लिक कीजिए: Δ<i>V</i><sub>R</sub> घटता है और Δ<i>V</i><sub>C</sub> बढ़ता है।</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `नीला खंड <i>A</i> और धारा के विपरीत दिशा में दूरी Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> के बीच का तार है। इसका हर इलेक्ट्रॉन Δ<i>t</i> के भीतर <i>A</i> को पार कर लेता है, इसलिए <i>A</i> से गुज़रने वाला आवेश <i>nqA</i>Δ<i>x</i> है और धारा <i>nqAv</i><sub>d</sub> है।`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["पट्टिका की लंबाई Δx", `${f(dx * 1e3, 2)} mm (1.5 इकाई में बनाया गया)`], ["पार करने का समय Δt = Δx/v_d", `${f(dt, 1)} s`], ["उसमें आवेश nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["टक्करों के बीच का समय", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `मोटा तार चार पतले धागों में बँट जाता है, जिनमें से हर एक पतले तार जैसा है। साथ-साथ चार बराबर पथ उसी वोल्टता पर चार गुनी धारा ले जाते हैं: प्रतिरोध एक चौथाई।`,
    facts: s => { const L = M.resLength(s.clock); return [["लंबाई L", `${f(L)} m`], ["पतला: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["मोटा: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (नाइक्रोम)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `नीले तीर: प्रतिरोधक में क्षेत्र, जो ढलान के नीचे की ओर है। आदर्श तारों में कोई ढलान नहीं है, इसलिए क्षेत्र की ज़रूरत नहीं: शून्य प्रतिरोध, शून्य वोल्टता। पूरी ${M.OHM.E} V प्रतिरोधक के सिरों पर खर्च होती है।`,
    facts: () => [["बैटरी से वृद्धि", `+${M.OHM.E} V`], ['wires', "0 V"], ["प्रतिरोधक पर पात IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["पाश के चारों ओर", "0 V"]] },
  bulb: { text: `काँच के नीचे पतले टंगस्टन तार की कुंडली है: एक प्रतिरोधक जो इतना गर्म हो जाता है कि चमकने लगता है। परिपथ में बल्ब बस ${M.BULB.R} Ω है।`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["अब तक की ऊर्जा E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `भीतर: एक आदर्श ${M.CELL.E} V विद्युत वाहक बल और श्रेणी में एक ${M.CELL.r} Ω प्रतिरोधक। ऊपर उठाने पर बैटरी आवेश को ${M.CELL.E} V ऊपर उठाती है और टर्मिनल से पहले आंतरिक प्रतिरोधक <i>Ir</i> वापस ले लेता है।`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["भार R", `${f(R)} Ω`], ["धारा I = ℰ/(R + r)", `${f(I)} A`], ["भीतर क्षय Ir", `${f(I * M.CELL.r)} V`], ["टर्मिनल ΔV = ℰ − Ir", `${f(M.terminalV(I))} V`], ["बल्ब की शक्ति", `${f(M.loadP(R))} W`], ["भीतर व्यर्थ I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `ऊपर उठाने पर बैटरी 9 V उठाती है और धारा बारी-बारी से दो ढलानों से उतरती है: 2 Ω पर 3 V, 4 Ω पर 6 V। बड़ा प्रतिरोधक, वोल्टता में बड़ा हिस्सा।`,
    facts: () => [['R_eq', "6 Ω"], ["I (हर जगह)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `ऊपर उठाने पर बायीं पटरी 9 V पर और दायीं 0 V पर होती है, इसलिए हर शाखा पर पूरे 9 V गिरते हैं। हर शाखा अपनी धारा, ΔV/R, लेती है; पटरियाँ उनका योग ले जाती हैं।`,
    facts: () => [["प्रत्येक शाखा पर ΔV", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `ऊपर उठाने पर: R<sub>1</sub> पर 5 V गिरते हैं, फिर बचे 4 V दो तरह से एक साथ: या तो एक ही बार में R<sub>3</sub> पर, या R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub> पर 2, 1 और 1 V के तीन चरणों में।`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["बैटरी की धारा", "2.5 A"], ["R₁ के सिरों पर", "5.0 V"], ["R₃ के सिरों पर", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V पर 0.5 A"]] },
  kirch: { text: `ऊपर उठाने पर हर बिंदु अपने विभव पर होता है। नीली गेंद पाश 1 पर, फिर पाश 2 पर चलती है और हर चढ़ाव और उतार जोड़ती है। वह हमेशा वहीं लौट आती है जहाँ से चली थी: ΣΔV = 0।`,
    facts: s => [["A पर V", `${f(kr.V.a)} V`], ["B पर V", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["पाश में चलना", `${s.walk.loop}`], ["अब तक का ΣΔV", `${f(s.walk.sum)} V`]] },
  rc: { text: `ऊपर उठाने पर: बैटरी 12 V उठाती है; प्रतिरोधक की ढलान <i>IR</i> है, संधारित्र की सीढ़ी <i>q</i>/<i>C</i> है। आवेशन में प्रतिरोधक का हिस्सा घटता है और संधारित्र का बढ़ता है; दोनों का योग हमेशा 12 V रहता है। निरावेशन में बैटरी हट जाती है और संधारित्र की सीढ़ी धारा को वापस चलाती है।`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: आवेशन" : "b: निरावेशन"], ["स्विच करने के बाद t", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["संचित q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
