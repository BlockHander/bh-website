// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "अध्याय 9", title: "वैद्युत आवेश", sub: "इलेक्ट्रॉनों में गिना गया",
    body: `
      <p class="lede">परमाणु आवेशित भागों से बने होते हैं: नाभिक में <b>प्रोटॉन</b> (+), उसके चारों ओर <b>इलेक्ट्रॉन</b> (−), और उदासीन न्यूट्रॉन। समान आवेश प्रतिकर्षित करते हैं; विपरीत आवेश आकर्षित करते हैं।</p>
      <table class="data">
        <tr><th>कण</th><th>आवेश</th><th>द्रव्यमान</th></tr>
        <tr><td>प्रोटॉन</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>इलेक्ट्रॉन</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>न्यूट्रॉन</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>बराबर संख्या: <b>उदासीन</b>। अतिरिक्त इलेक्ट्रॉन: <b>ऋणात्मक</b>। कम इलेक्ट्रॉन: <b>धनात्मक</b>। ठोसों को आवेशित करने में केवल इलेक्ट्रॉन गति करते हैं, और हर आवेश <i>e</i> का पूर्ण गुणज होता है।</p>
      <p><b>आवेश संरक्षण:</b> आवेश न बनाया जाता है, न नष्ट किया जाता है, केवल स्थानांतरित होता है। छड़ को फर से रगड़ें तो एक को +<i>q</i> मिलता है, दूसरे को −<i>q</i>।</p>
      <p class="hintline">अतिरिक्त इलेक्ट्रॉन और कमी वाले इलेक्ट्रॉन को खोजने के लिए परमाणुओं पर क्लिक कीजिए।</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "उदासीन, ऋणात्मक, धनात्मक",
  },
  {
    kicker: '9.1', title: "वस्तुओं को आवेशित करना", sub: "इलेक्ट्रॉनों को स्थानांतरित करने के चार तरीके",
    body: `
      <p class="lede">आवेशन कभी आवेश नहीं बनाता। वह इलेक्ट्रॉनों को किसी वस्तु पर लाता है, उससे हटाता है या उसके आर-पार ले जाता है।</p>
      <table class="data">
        <tr><td><b>घर्षण</b></td><td>फर को PVC पर रगड़ें: इलेक्ट्रॉन एक से दूसरे पर चले जाते हैं</td></tr>
        <tr><td><b>चालन</b></td><td>स्पर्श: धातु पर फैल जाता है, विद्युतरोधी पर वहीं रहता है</td></tr>
        <tr><td><b>प्रेरण</b></td><td>बिना संपर्क: धातु के इलेक्ट्रॉनों को दूर धकेलिए, भू-संपर्कित कीजिए</td></tr>
        <tr><td><b>ध्रुवण</b></td><td>विद्युतरोधी के अणु खिंचकर द्विध्रुव बन जाते हैं</td></tr>
      </table>
      <p>${f(M.ROD.Q / M.nC, 0)} nC की छड़ ${cm(M.ROD.near)} cm के भीतर आती है। गोले के मुक्त इलेक्ट्रॉन दूर वाले किनारे पर जमा हो जाते हैं; भू-संपर्कन उन्हें बाहर निकलने देता है। गोले पर <b>+${f(M.QG / M.nC)} nC</b> बचता है, जो छड़ के विपरीत है।</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "समय (s)", ylabel: "गोले पर नेट आवेश (nC)", cursor: 'induce', label: "प्रेरण चक्र के दौरान गोले पर नेट आवेश",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">मनके का आकार पृष्ठीय आवेश σ दर्शाता है। गोले या गुब्बारे पर क्लिक कीजिए।</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "प्रेरण और ध्रुवण",
  },
  {
    kicker: '9.2', title: "कूलॉम का नियम", sub: "व्युत्क्रम वर्ग",
    body: `
      <p class="lede">दो बिंदु आवेशों के बीच का बल आवेशों के गुणनफल के साथ बढ़ता है और दूरी के वर्ग के साथ घटता है।</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C²। यहाँ परिमाण |<i>q</i>| लीजिए; चिह्न केवल आकर्षण या प्रतिकर्षण बताते हैं। दोनों बल तीसरे नियम का युग्म हैं: बराबर, भले ही एक आवेश दूसरे से दोगुना हो।</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "दूरी r (cm)", ylabel: "प्रत्येक पर बल (N)", cursor: 'coulomb', label: "बल बनाम पृथक्करण, जो 1/r² के अनुसार घटता है",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>कितना प्रबल?</b> ${M.PEOPLE.m} kg के दो व्यक्तियों को 1 m दूरी पर रखिए, और प्रत्येक में इलेक्ट्रॉनों से 1% अधिक प्रोटॉन दीजिए: प्रत्येक पर ${sci(M.PEOPLE.q)} C, और <i>F</i> = ${sci(M.PEOPLE.F)} N, जो पृथ्वी को ${f(M.PEOPLE.a, 1)} m/s² से त्वरित करने के लिए पर्याप्त है।</p>
      <p class="hintline">पूर्ण आकार का ${S}×; बल ${cm(F_SCALE.coulomb)} cm प्रति N। सजातीय युग्म के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC और −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "नेट बल", sub: "और संतुलन बिंदु",
    body: `
      <p class="lede">कई आवेश हों, तो अपने आवेश पर प्रत्येक बल ज्ञात कीजिए, फिर उन्हें सदिशों की तरह जोड़िए: <b>अध्यारोपण</b>।</p>
      <p>एक +${f(M.LINE.q0 / M.uC, 1)} μC परीक्षण आवेश A (+${M.LINE.qA / M.uC} μC) और B (+${M.LINE.qB / M.uC} μC) के बीच रखा है, जो ${cm(M.LINE.D)} cm दूर हैं। दोनों इसे धकेलते हैं। धक्के वहाँ संतुलित होते हैं जहाँ</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>संतुलन बिंदु हमेशा <b>छोटे आवेश के निकट</b> होता है। यह उनके बीच में ही हो, ज़रूरी नहीं: B को ऋणात्मक कर दें तो यह B के आगे, ${cm(M.LINE.xEqUnlike)} cm पर चला जाता है।</p>
      <div class="charts">${chart({ ...R.line, xlabel: "स्थिति x (cm)", ylabel: "q₀ पर नेट बल (N)", cursor: 'line', label: "परीक्षण आवेश पर नेट बल बनाम स्थिति, जो साम्य बिंदु पर शून्य को पार करता है",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">बल ${f(F_SCALE.line, 0)} cm प्रति 0.01 N। परीक्षण आवेश को संतुलन बिंदु पर रखने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "A और B के बीच एक परीक्षण आवेश",
  },
  {
    kicker: '9.4', title: "वैद्युत क्षेत्र", sub: "प्रति एकांक आवेश पर बल",
    body: `
      <p class="lede">आवेश अपने आसपास के स्थान को बदल देता है। कहीं भी रखा छोटा धनात्मक <b>परीक्षण आवेश</b> <i>q</i><sub>0</sub> बल अनुभव करता है; क्षेत्र प्रति कूलॉम वही बल है।</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> <i>Q</i> से दूर की ओर संकेत करता है। +<i>Q</i> के लिए क्षेत्र बाहर की ओर होता है; −<i>Q</i> के लिए, भीतर की ओर। मात्रक N/C।</p>
      <table class="data">
        <tr><td><b>क्षेत्र रेखाएँ</b></td><td>दिशा, और प्रबलता इस से कि वे कितनी पास-पास हैं; + से शुरू, − पर समाप्त</td></tr>
        <tr><td><b>क्षेत्र सदिश</b></td><td>परिमाण भी: 10, 20, 30 cm पर ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "दूरी r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "क्षेत्र की प्रबलता बनाम दूरी, जो 1/r² के अनुसार घटती है",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">प्रत्येक आवेश अकेला दिखाया गया, पूर्ण आकार का ${S}×; E ${cm(E_SCALE.field * 100)} cm प्रति 100 N/C। +${f(M.POINT.q0 / M.nC, 1)} nC परीक्षण आवेश का बल E जितना लंबा खींचा गया है। r̂ के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC और −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "वैद्युत द्विध्रुव", sub: "क्षेत्र सदिश रूप में जुड़ते हैं",
    body: `
      <p class="lede">दो विपरीत आवेश ±<i>q</i>, 2<i>a</i> दूरी पर। P पर <b>E</b> प्रत्येक आवेश के क्षेत्र का सदिश योग है।</p>
      <p><b>अक्ष पर</b> दोनों क्षेत्र रेखा के अनुदिश होते हैं और निकटतर आवेश जीतता है:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>समद्विभाजक पर</b> <i>y</i> भाग कट जाते हैं और <i>x</i> भाग जुड़ जाते हैं:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>दूर जाने पर ये ${tex.inline(String.raw`4kqa/x^3`)} और ${tex.inline(String.raw`2kqa/y^3`)} हो जाते हैं: दोनों क्षेत्र लगभग कट जाते हैं, इसलिए E <b>${tex.inline(String.raw`1/r^3`)}</b> के अनुसार घटता है।</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "केंद्र से दूरी (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "अक्ष और समद्विभाजक पर द्विध्रुव का क्षेत्र बनाम दूरी, उनके दूर-क्षेत्र सन्निकटन के साथ",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">बिंदुदार: 1/r³। पूर्ण आकार का ${S}×; E ${cm(E_SCALE.dipole * 100)} cm प्रति 100 N/C। E को E₊ और E₋ में बाँटने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, ${cm(2 * M.DIPOLE.a)} cm दूर`,
  },
  {
    kicker: '9.6', title: "आवेशित छड़", sub: "टुकड़ों को जोड़ें",
    body: `
      <p class="lede">छड़ को d<i>x</i> के टुकड़ों में काटिए, प्रत्येक में d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m)। प्रत्येक टुकड़ा एक बिंदु आवेश है; समाकलन कीजिए।</p>
      <p><b>अक्ष पर</b>, सिरे से <i>a</i> आगे:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>समद्विभाजक पर</b>, मध्य से <i>a</i> ऊपर, <i>x</i> भाग कट जाते हैं:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>दूर (<i>a</i> ≫ <i>L</i>) दोनों ${tex.inline(String.raw`kQ/a^2`)} हो जाते हैं, यानी बिंदु आवेश। मध्य के निकट (<i>a</i> ≪ <i>L</i>) यह ${tex.inline(String.raw`2k\lambda/a`)} है।</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "दूरी a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "अक्ष और समद्विभाजक पर छड़ का क्षेत्र बनाम दूरी, बिंदु आवेश के क्षेत्र के साथ",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">पूर्ण आकार का ${S}×; E ${cm(E_SCALE.rod * 100)} cm प्रति 100 N/C। छड़ को ${M.RODE.slices} टुकड़ों में काटने के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `${cm(M.RODE.L)} cm की छड़ पर +${M.RODE.Q / M.nC} nC`,
  },
  {
    kicker: '9.7', title: "आवेशित वलय", sub: "और एक चकती",
    body: `
      <p class="lede">वलय का प्रत्येक भाग अक्ष पर स्थित बिंदु P से समान दूरी पर है। पार्श्व भाग कट जाते हैं; प्रत्येक का केवल ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} बचता है।</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>केंद्र पर शून्य, दूर जाने पर ${tex.inline(String.raw`kQ/z^2`)}, और बीच में एक शिखर, ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm पर।</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "अक्ष के अनुदिश दूरी z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "वलय का अक्ष पर क्षेत्र: केंद्र पर शून्य, फिर शिखर, फिर घटता हुआ",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>चकती</b> वलयों का ढेर है, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>इसके केंद्र के ठीक ऊपर यह ${tex.inline(String.raw`\sigma/2\varepsilon_0`)} है, शून्य नहीं: चकती का आवेश P के ठीक नीचे है।</p>
      <p class="hintline">पूर्ण आकार का ${S}×; E ${cm(E_SCALE.ring * 100)} cm प्रति 100 N/C, d<i>E</i> ×2। टुकड़ों के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `वलय पर +${(M.RING.Q / M.nC).toFixed(0)} nC, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "एकसमान क्षेत्र", sub: "फिर से प्रक्षेप्य गति",
    body: `
      <p class="lede">दो बड़ी, विपरीत आवेशित प्लेटों के बीच क्षेत्र हर जगह समान होता है, + से − की ओर। वहाँ आवेश पर नियत बल लगता है और वह फेंकी गई गेंद की तरह गति करता है।</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>एक इलेक्ट्रॉन ${sci(M.PLATES.v0, 1)} m/s से प्रवेश करता है; <i>E</i> = ${M.PLATES.E} N/C। उसका बल <b>E</b> के <i>विपरीत</i>, + प्लेट की ओर है।</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², ऊपर की ओर</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${cm(M.PLATES.L)} cm की प्लेटों के बीच ${f(M.PLATES.tCross * 1e9, 1)} ns</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; ${f(M.PLATES.angle, 1)}° पर बाहर निकलता है</td></tr>
      </table>
      <p>प्रोटॉन दूसरी ओर मुड़ेगा, ${f(M.MP / M.ME, 0)}× कम: ${f(M.PLATES.yProton * 1e6, 1)} μm।</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "इलेक्ट्रॉन का पथ: प्लेटों के बीच परवलय, फिर सीधी रेखा",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "प्लेटों का सिरा"] }] })}</div>
      <p class="hintline">~10⁹× धीमा किया गया; पूर्ण आकार का ${PL.S}×; E ${f(PL.E * 100 * 1000, 0)} cm प्रति kN/C। v<sub>x</sub>, v<sub>y</sub> के लिए क्लिक कीजिए।</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "आवेशित प्लेटों के बीच इलेक्ट्रॉन",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `तीनों का नाभिक एक ही है: 6 प्रोटॉन, +6<i>e</i>। ऋणात्मक आयन ने एक अतिरिक्त इलेक्ट्रॉन ग्रहण किया है, जिसे यहाँ बाहर खींचकर दिखाया गया है। धनात्मक आयन ने एक खो दिया है; रेखाचित्र उसका खाली स्थान दिखाता है। नेट आवेश हमेशा (प्रोटॉन − इलेक्ट्रॉन) × <i>e</i> होता है। (यह केवल कार्टून है: वास्तविक परमाणु लगभग 10⁻¹⁰ m चौड़ा होता है, उसका नाभिक 100 000 गुना छोटा, और इलेक्ट्रॉन ग्रहों की तरह परिक्रमा नहीं करते।)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `मणि का आकार गोले पर पृष्ठ आवेश घनत्व σ दर्शाता है। छड़ पास हो और कुछ जुड़ा न हो, तो σ निकट की ओर + और दूर की ओर − होता है, फिर भी कुल शून्य रहता है: इलेक्ट्रॉन केवल खिसके हैं। भूसंपर्कन से दूर वाले इलेक्ट्रॉन चले जाते हैं। जो बचता है उसे छड़ थामे रखती है, और छड़ हटने पर वह समान रूप से फैल जाता है।`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["छड़ का सिरा केंद्र तक", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["गोले पर नेट आवेश", `${f(st.Qnet / M.nC)} nC`], ["भू-संपर्क के बाद", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `दीवार विद्युतरोधी है, इसलिए उसके इलेक्ट्रॉन अपने अणुओं से बाहर नहीं जा सकते। प्रत्येक अणु बस खिंच जाता है, उसका − सिरा + गुब्बारे की ओर। − सिरे निकट हैं, इसलिए उनका आकर्षण + सिरों के प्रतिकर्षण से अधिक होता है, और गुब्बारा खिंच जाता है। यहाँ खिंचाव गुब्बारे के क्षेत्र के साथ बढ़ता है।`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["गुब्बारे का आवेश", `+${M.BALLOON.q / M.nC} nC`], ["दीवार से अंतराल", `${f(g * 100, 1)} cm`], ["दीवार पर गुब्बारे का क्षेत्र", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `नीचे उतनी ही दूरी पर एक सजातीय युग्म है: वह प्रतिकर्षित करता है। +4 μC आवेश पर दोनों युग्मों में छोटे आवेश जितना ही बल लगता है। गुणनफल q₁q₂ बल का परिमाण तय करता है, और चिह्न तय करते हैं कि आकर्षण होगा या प्रतिकर्षण।`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["2r पर F", `${f(pairF(2 * r))} N (¼)`], ["विजातीय युग्म", 'attract'], ["सजातीय युग्म", 'repel']]; } },
  line: { text: `x<sub>eq</sub> पर रखने पर दोनों धक्के बराबर और विपरीत होते हैं और लाल नेट बल शून्य हो जाता है। किसी भी ओर हटाइए तो निकटतर आवेश इसे वापस धकेलता है: इस रेखा के अनुदिश बिंदु स्थायी है। विधि: (1) प्रत्येक बल की दिशा से तय कीजिए कि संतुलन कहाँ हो सकता है; (2) बल बराबर रखकर दूरी निकालिए; (3) जाँचिए कि वह छोटे आवेश के निकट है।`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `A से ${cm(M.LINE.xEq)} cm`], ["वहाँ F<sub>A</sub>", `${f(r.FA[0], 3)} N →`], ["वहाँ F<sub>B</sub>", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `परीक्षण आवेश 20 cm पर रुकता है। r̂ (धूसर) इकाई सदिश है, लंबाई 1, जो आवेश से परीक्षण आवेश से होकर बाहर की ओर है। क्षेत्र ${tex.inline(String.raw`kQ/r^2`)} गुणा r̂ है। −Q के लिए वही सूत्र −r̂ देता है, इसलिए धनात्मक परीक्षण आवेश पर बल भीतर की ओर होता है।`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `प्रत्येक P पर पतले तीर E₊ (+q से, दूर की ओर) और E₋ (−q की ओर) हैं। अक्ष पर वे विपरीत दिशाओं में हैं और निकटतर जीतता है। समद्विभाजक पर वे बराबर हैं: धूसर y भाग कट जाते हैं और x भाग जुड़ जाते हैं। किसी भी आवेश-समूह के लिए विधि: (1) P पर प्रत्येक आवेश का क्षेत्र ज्ञात कीजिए; (2) देखिए कि समरूपता से कौन-से घटक कटते हैं; (3) शेष को भुजाओं की लंबाई से sin और cos द्वारा निकालिए; (4) जोड़िए।`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["अक्ष पर: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["समद्विभाजक पर: प्रत्येक", `${f(k / (a * a + y * y), 0)} N/C`], ["समद्विभाजक पर: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `दोनों P पास आ जाते हैं। छड़ को ${M.RODE.slices} टुकड़ों में बाँट दिया गया, प्रत्येक एक बिंदु आवेश Q/${M.RODE.slices}। ऊपरी P पर उनके dE तीर सममित रूप से फैलते हैं, इसलिए पार्श्व भाग कट जाते हैं। उनका सदिश योग पहले से ही समाकल के निकट है; अधिक, पतले टुकड़े इसे सटीक बना देते हैं। समद्विभाजक पर समाकलन ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)} का उपयोग करते हैं, जो सममित सीमाओं के बीच E<sub>x</sub> = 0 देता है, और E<sub>y</sub> के लिए ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)}।`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (समद्विभाजक)", `${f(b * 100, 1)} cm`], [`${M.RODE.slices} टुकड़ों का योग`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, निरस्त"]]; } },
  ring: { text: `P शिखर पर रुकता है, ${tex.inline(String.raw`z = R/\sqrt{2}`)}। ${M.RING.beads} टुकड़ों में से प्रत्येक वलय से अपनी रेखा के अनुदिश dE देता है (बिंदुदार)। वलय के चारों ओर पार्श्व भाग हर दिशा में होते हैं और कट जाते हैं; अक्ष के अनुदिश भाग सब जुड़ जाते हैं। प्रत्येक टुकड़े का <i>r</i> और cos φ समान है, इसलिए θ पर समाकल बस 2π है: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}। चकती के लिए इन वलयों को <i>r</i> = 0 से <i>R</i> तक ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)} के साथ समाकलित कीजिए।`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["प्रत्येक dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `दोनों वेग घटक, धूसर रंग में। v<sub>x</sub> कभी नहीं बदलता; जब तक इलेक्ट्रॉन प्लेटों के बीच रहता है, v<sub>y</sub> लगातार बढ़ता है, फिर दोनों स्थिर रहते हैं। यह प्रक्षेप्य गति है, जिसमें क्षेत्र गुरुत्व की भूमिका निभाता है। स्ट्रोब रूपरेखाओं के बीच समय का अंतर बराबर है।`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};
