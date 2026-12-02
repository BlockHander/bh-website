// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "अध्याय 14", title: "चुंबकीय क्षेत्र", sub: "गतिमान आवेश द्वारा उत्पन्न",
    body: `
      <p class="lede"><b>चुंबकीय क्षेत्र</b> <b>B</b> गतिमान आवेश से बनता है: धारा से, या चुंबक के भीतर घूमते इलेक्ट्रॉनों से। इसे टेस्ला में मापा जाता है (1 T = 10<sup>4</sup> गाउस)।</p>
      <p>चुंबक के बाहर रेखाएँ N से S की ओर जाती हैं; अंदर S से N की ओर, इसलिए हर रेखा स्वयं में बंद होती है। चुंबकीय एकध्रुव नहीं होते (एक को काटें तो दो चुंबक मिलते हैं), इसलिए किसी भी बंद पृष्ठ से</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>यह ${f(M.MAG.L * 100, 0)} cm का चुंबक वैसे बनाया गया है जैसा ऐम्पियर ने सोचा था: इसकी बगल की सतह के चारों ओर धारा की एक चादर। हर रेखा उसी धारा के बायो–सावर्ट योग से खींची गई है।</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "अक्ष के अनुदिश x (cm)", ylabel: "B (mT)", label: "चुंबक के अक्ष के अनुदिश क्षेत्र", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">चुंबक के N सिरे के चारों ओर बंद डिब्बा देखने के लिए चुंबक पर क्लिक कीजिए। ग्रिड का एक वर्ग 10 cm है।</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "रेखाएँ N से निकलती हैं और S में लौट आती हैं",
  },
  {
    kicker: '14.1', title: "चुंबकीय बल", sub: "F = qv × B",
    body: `
      <p class="lede">चुंबकीय क्षेत्र केवल <b>गतिमान</b> आवेश पर बल लगाता है, और वह भी बगल की ओर: <b>v</b> और <b>B</b> दोनों के लंबवत।</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>दाएँ हाथ का नियम:</b> अंगूठा <b>v</b> की दिशा में, तर्जनी <b>B</b> की दिशा में; मध्यमा + आवेश पर <b>F</b> देती है, − आवेश के लिए उलटी। <b>B</b> के अनुदिश गति करने पर कोई बल नहीं लगता।</p>
      <p><b>F</b> ⊥ <b>v</b> सदैव, इसलिए <b>B</b> कोई <b>कार्य नहीं</b> करता: यह आवेश को मोड़ता है पर उसकी चाल नहीं बढ़ाता। <b>E</b> भी हो तो <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (लॉरेंज़ बल)।</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "v और B के बीच θ (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "कोण के साथ बल", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline"><b>v</b> को <b>B</b> के अनुदिश और उसके लंबवत घटकों में बाँटने के लिए क्लिक कीजिए। <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> ${sci(M.RHR.Fmax, 1)} N पर 1.5 वर्ग है।</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "एक प्रोटॉन और एक इलेक्ट्रॉन, समान वेग",
  },
  {
    kicker: '14.2', title: "क्षेत्र में वृत्ताकार गति", sub: "r = mv/qB",
    body: `
      <p class="lede">एकसमान <b>B</b> में बल वेग के लंबवत रहता है। यह अभिकेंद्र बल है: आवेश नियत चाल से वृत्त में घूमता है।</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>दो प्रोटॉन विरामावस्था से 50 V और 200 V से त्वरित होते हैं (50 eV और 200 eV, ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)} के साथ)। ऊर्जा चार गुनी, चाल दोगुनी, त्रिज्या दोगुनी: ${f(M.CYC.r[0] * 100)} और ${f(M.CYC.r[1] * 100)} cm।</p>
      <p>फिर भी दोनों के लिए ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)}, इसलिए वे हर चक्कर में शुरुआत पर मिलते हैं। <b>साइक्लोट्रॉन</b> इसी का उपयोग करता है, और उन्हें ${f(M.CYC.f / 1e6)} MHz पर अंतराल के पार धकेलता है।</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "चाल के साथ त्रिज्या", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">बल और त्रिज्याएँ देखने के लिए क्लिक कीजिए। <i>B</i> = ${f(M.CYC.B)} T, नीचे की ओर। ग्रिड का एक वर्ग 1 cm है; समय ${slow(M.CYC.show / M.CYC.T)}× धीमा चलता है।</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "चाल दोगुनी, त्रिज्या दोगुनी, आवर्तकाल वही",
  },
  {
    kicker: '14.3', title: "परस्पर लंबवत E और B", sub: "वेग चयनकर्ता",
    body: `
      <p class="lede">प्लेटों के बीच <b>E</b> प्रोटॉन को <i>qE</i> से − प्लेट की ओर धकेलता है। पृष्ठ के अंदर की ओर <b>B</b> उसे <i>qvB</i> से वापस धकेलता है। ये एक ही चाल पर संतुलित होते हैं:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>यहाँ <i>E</i> = ${f(M.SEL.E, 0)} V/m और <i>B</i> = ${f(M.SEL.B, 3)} T है, इसलिए ${sci(M.SEL.v0, 1)} m/s पर प्रोटॉन सीधा जाता है। कम चाल पर <i>qE</i> जीतता है और वह नीचे मुड़ता है; अधिक चाल पर <i>qvB</i> जीतता है और वह ऊपर मुड़ता है।</p>
      <p><b>हॉल प्रभाव</b> तार में यही संतुलन है: एक किनारे पर आवेश तब तक जमा होता है जब तक <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i> न हो जाए, जिससे ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)} मिलता है।</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, ऊपर की ओर (10⁻¹⁶ N)", label: "चाल के साथ नेट बल",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">हर प्रोटॉन पर <i>q</i><b>E</b> और <i>q</i><b>v</b> × <b>B</b> देखने के लिए क्लिक कीजिए। ग्रिड का एक वर्ग 1 cm है।</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "केवल v = E/B वाले कण सीधे निकलते हैं",
  },
  {
    kicker: '14.4', title: "धारा पर बल", sub: "और लूप पर बल आघूर्ण",
    body: `
      <p class="lede">धारा बहुत से गतिमान आवेशों से बनती है। <i>I</i> = <i>nqAv</i><sub>d</sub> के साथ, तार में आवेश <i>nqAL</i> पर लगने वाला बल यह हो जाता है</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>एकसमान क्षेत्र में लूप पर किनारों के बल जुड़कर शून्य हो जाते हैं, पर दोनों ऊर्ध्वाधर भुजाएँ अलग-अलग रेखाओं पर विपरीत दिशाओं में धकेलती हैं। ये उसे घुमा देती हैं:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>जैसे आवेश द्विध्रुव के लिए <i>U</i> = −<b>p</b> · <b>E</b> होता है, वैसे <i>U</i> = −<b>μ</b> · <b>B</b>: <b>B</b> के अनुदिश न्यूनतम (स्थायी), उसके विपरीत अधिकतम (अस्थायी)। यहाँ μ = ${f(M.LOOP.mu, 2)} A·m² है।</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "μ और B के बीच θ (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "कोण के साथ बल आघूर्ण और ऊर्जा",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">लूप को धीरे-धीरे हर कोण से घुमाया जाता है। हर भुजा पर बल देखने के लिए उस पर क्लिक कीजिए (प्रति N 4 वर्ग)।</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "ऐम्पियर का नियम", sub: "लंबे तार के चारों ओर B",
    body: `
      <p class="lede">लंबे तार के चारों ओर रेखाएँ वृत्त होती हैं: अंगूठा <i>I</i> की दिशा में, उँगलियाँ <b>B</b> के साथ मुड़ती हैं।</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>वृत्त पर <b>B</b> ∥ d<b>s</b> और <i>B</i> नियत है: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, इसलिए ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}। मोटे तार के अंदर, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}।</p>
      <p>आयत के आर-पार पट्टियाँ जोड़ने पर: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, या</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "मोटे तार से दूरी के साथ क्षेत्र", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">d<b>s</b> देखने के लिए तार पर और पट्टियाँ देखने के लिए आयत पर क्लिक कीजिए। <b>B</b>: प्रति 100 μT 0.8 वर्ग।</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `लंबे तार में ऊपर की ओर ${f(M.AMP.I, 0)} A`,
  },
  {
    kicker: '14.6', title: "बायो–सावर्ट", sub: "हर टुकड़े का योग",
    body: `
      <p class="lede">समरूपता न हो तो तार के हर टुकड़े d<b>l</b> का क्षेत्र जोड़िए, जैसे कूलॉम का नियम आवेश के टुकड़ों को जोड़ता है। <b>r̂</b> d<b>l</b> से P की ओर है:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>लूप की अक्ष पर हर d<b>l</b> ⊥ <b>r</b> है। d<b>B</b> के बगल वाले घटक लूप के चारों ओर कट जाते हैं; अक्ष के अनुदिश घटक (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) जुड़ते हैं:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>केंद्र पर, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}। बहुत दूर, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: द्विध्रुव का ${tex.inline(String.raw`\frac{1}{z^3}`)}।</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "अक्ष के अनुदिश z (cm)", ylabel: "B (μT)", cursor: 'ring', label: "लूप के अक्ष के अनुदिश क्षेत्र",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">${M.RING.pieces} टुकड़े d<b>l</b> और उनके d<b>B</b> (5× लंबे खींचे गए) देखने के लिए लूप पर क्लिक कीजिए। <b>B</b>: प्रति 20 μT 1 वर्ग।</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "समानांतर तार", sub: "समान दिशा की धाराएँ आकर्षित करती हैं",
    body: `
      <p class="lede">हर तार दूसरे के क्षेत्र में है, इसलिए हर एक पर <b>F</b> = <i>I</i> <b>L</b> × <b>B</b> लगता है।</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>प्रत्येक में ${f(M.WIRES.I, 0)} A और ${f(M.WIRES.d * 100, 0)} cm की दूरी होने पर यह ${f(M.WIRES.FL * 1000)} mN प्रति मीटर है। <b>एक ही</b> दिशा की धाराएँ आकर्षित करती हैं; <b>विपरीत</b> दिशा की प्रतिकर्षित करती हैं, आवेशों के उलट।</p>
      <p>क्षेत्र रेखाएँ यह दिखाती हैं। समान धाराओं के लिए तारों के बीच क्षेत्र कट जाता है (बीच में <i>B</i> = 0) और बाहरी रेखाएँ दोनों को घेर लेती हैं। विपरीत धाराओं के बीच क्षेत्र घना हो जाता है।</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "दूरी के साथ प्रति इकाई लंबाई बल",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">हर तार पर दूसरे के क्षेत्र से लगने वाला बल देखने के लिए जोड़ी पर क्लिक कीजिए। बल: प्रति mN/m 2 वर्ग।</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "एक ही दिशा में, फिर विपरीत दिशाओं में",
  },
  {
    kicker: '14.8', title: "परिनालिकाएँ", sub: "और टोरॉइड: एकसमान क्षेत्र",
    body: `
      <p class="lede">बहुत से लूप एक के ऊपर एक रखिए: उनके क्षेत्र अंदर जुड़ते हैं और बाहर लगभग कट जाते हैं। यही <b>परिनालिका</b> है।</p>
      <p>आधा अंदर वाला आयत लीजिए। केवल उसकी अंदर की भुजा गिनी जाती है (सिरों पर <b>B</b> ⊥ d<b>s</b>, बाहर <i>B</i> ≈ 0), इसलिए <i>BL</i> = μ<sub>0</sub><i>NI</i>। प्रति मीटर ${tex.inline(String.raw`n = \frac{N}{L}`)} फेरों के साथ:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>यहाँ μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT है; बायो–सावर्ट योग ${uT(SOLC)} μT देता है, क्योंकि यह कुंडली केवल ${f(M.SOL.L / M.SOL.R, 1)} त्रिज्या लंबी है। इसे छल्ले में मोड़ने पर <b>टोरॉयड</b> बनता है: अंदर <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i>, और छिद्र में तथा बाहर 0।</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "अक्ष के अनुदिश x (cm)", ylabel: "B (μT)", label: "परिनालिका के अक्ष के अनुदिश क्षेत्र", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">ऐम्पियर आयत देखने के लिए परिनालिका पर और अंदर देखने के लिए टोरॉयड पर क्लिक कीजिए। <b>B</b>: प्रति 100 μT 1 वर्ग।</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} फेरे और ${M.TOR.N} फेरे, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `चुंबक धुँधला हो जाता है ताकि अंदर की रेखाएँ दिखें, और उसके N सिरे के चारों ओर एक बंद डिब्बा रखा जाता है। रेखाएँ डिब्बे के बाहरी फलकों से निकलती हैं, और वही रेखाएँ चुंबक को काटने वाले फलक से वापस अंदर आती हैं। बाहर और अंदर कट जाते हैं: कोई अकेला ध्रुव नहीं।`,
    facts: () => [["बाहर जाता फ्लक्स", `${sci(MAGFLUX.out)} Wb`], ["अंदर आता फ्लक्स", `${sci(MAGFLUX.in)} Wb`], ["कुल ∮B·dA", `बाहर जाने वाले फ्लक्स का ${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}%: 0`], ["केंद्र पर B", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> दो भागों में बँटता है: <b>B</b> के अनुदिश और उसके लंबवत (धूसर)। केवल लंबवत भाग पर बल लगता है: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ। <b>F</b> , <b>v</b> और <b>B</b> दोनों के लंबवत है। ऋणावेशित इलेक्ट्रॉन विपरीत दिशा में धकेला जाता है।`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["B के अनुदिश v", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["B के लंबवत v", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["F द्वारा किया गया कार्य", '0']]; } },
  cyclo: { text: `बल (लाल) प्रत्येक वृत्त के केंद्र की ओर है और <b>v</b> के ⊥ है, इसलिए चाल कभी नहीं बदलती। तेज़ प्रोटॉन को बड़ा वृत्त चाहिए, पर वह उसे उसी समय में पूरा करता है।`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["इस चक्कर में t", `${f(M.CYC.T * 1e6, 3)} μs में से ${f(t * 1e6, 3)} μs`], ["50 V वाले प्रोटॉन पर F", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["200 V वाले प्रोटॉन पर F", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `प्लेटों के बीच प्रत्येक प्रोटॉन पर: <i>q</i><b>E</b> नीचे की ओर, सबके लिए समान, और <i>q</i><b>v</b> × <b>B</b> ऊपर की ओर, जो चाल के साथ बढ़ता है। इनका योग (लाल) केवल ${tex.inline(String.raw`v = \frac{E}{B}`)} के लिए शून्य होता है। केवल <b>E</b> कार्य करता है, इसलिए धीमा प्रोटॉन − प्लेट की ओर गिरते हुए तेज़ होता है।`,
    facts: () => [["qE (तीनों के लिए)", `${sci(M.QE * M.SEL.E)} N`], ["0.8 E/B पर qvB", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["E/B पर qvB", `${sci(M.QE * M.SEL.E)} N`], ["1.25 E/B पर qvB", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `प्रत्येक भुजा पर <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>। ऊर्ध्वाधर भुजाओं पर <b>F</b><sub>1</sub> और <b>F</b><sub>3</sub> सदा <i>IbB</i> होते हैं, पर वे अलग-अलग रेखाओं पर लगते हैं, इसलिए ऐंठन पैदा करते हैं। ऊपर और नीचे की भुजाओं पर <b>F</b><sub>2</sub> और <b>F</b><sub>4</sub> समान और विपरीत हैं तथा एक ही रेखा पर हैं: वे केवल पाश को खींचते या दबाते हैं। मुड़े हुए तार में भी यही होता है: त्रिज्या <i>R</i> के अर्धवृत्त पर ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i> बल लगता है, जो उसकी सीधी जीवा के बराबर है।`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (ऊर्ध्वाधर भुजाएँ)", `प्रत्येक पर ${f(M.len(S[0].F), 3)} N`], ["F₂, F₄ (ऊपरी, निचली भुजाएँ)", `प्रत्येक पर ${f(M.len(S[1].F), 3)} N`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `ऐम्पियर वृत्त को छोटे टुकड़ों d<b>s</b> में काटा गया है। प्रत्येक टुकड़े पर <b>B</b> की दिशा d<b>s</b> जैसी ही है और परिमाण समान है, इसलिए ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} बस <i>B</i> × 2π<i>r</i> है। जैसे-जैसे वृत्त बड़ा होता है, <i>B</i> उसी अनुपात में घटता है: कुल मान μ<sub>0</sub><i>I</i> ही रहता है।`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `आयत को चौड़ाई d<i>r</i> की ${M.FLUX.strips} पट्टियों में काटा गया है। प्रत्येक पट्टी पर <i>B</i> लगभग स्थिर है, इसलिए प्रत्येक का फ्लक्स <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i> है। पास की पट्टियों का योगदान सबसे अधिक है। इन्हें जोड़ना ही समाकलन है।`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`पट्टी ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `पाश के बारह टुकड़े d<b>l</b>, प्रत्येक का P पर d<b>B</b> (धूसर)। प्रत्येक d<b>B</b>, d<b>l</b> और <b>r</b> दोनों के ⊥ है, इसलिए सब मिलकर एक शंकु बनाते हैं। पाश के चारों ओर पार्श्व भाग जोड़ों में कट जाते हैं, और अक्ष के अनुदिश भाग जुड़कर <b>B</b> बनाते हैं।`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["प्रत्येक |dB|", `${f(one * 1e6, 2)} μT`], ["प्रत्येक अक्ष के अनुदिश", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`${p.length} का योग`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `तार 2 पर तार 1 का क्षेत्र <b>B</b><sub>1</sub> तार के ⊥ है। <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> तार 1 की ओर है। दूसरी ओर से भी यही होता है: समान और विपरीत युग्म।`,
    facts: () => [["तार 2 पर B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["प्रत्येक पर F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["मध्य बिंदु पर B", '0'], ['direction', "एक-दूसरे की ओर"]] },
  opposite: { text: `<i>I</i><sub>2</sub> उलट दीजिए तो <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> भी उलट जाता है: तार एक-दूसरे को दूर धकेलते हैं। उनके बीच अब दोनों क्षेत्र जुड़ते हैं।`,
    facts: () => [["तार 2 पर B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["प्रत्येक पर F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["मध्य बिंदु पर B", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `फेरे धुंधले हो जाते हैं ताकि भीतर का क्षेत्र दिखे: लगभग एकसमान, लगभग समांतर। बिंदुदार ऐम्पियर आयत ${M.rectTurns()} फेरों को घेरता है। केवल अक्ष के अनुदिश उसकी भुजा ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} में योगदान देती है।`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["परिबद्ध फेरे N", `${N}`], ["भीतर की भुजा, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, मॉडल से जोड़ा गया", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `फेरे धुंधले हो जाते हैं। बिंदुदार वृत्त छिद्र से क्रोड के भीतर होते हुए बाहर तक फैलता-सिकुड़ता है। इसके <b>B</b> तीर केवल तब दिखते हैं जब यह कुंडली के भीतर होता है, जहाँ यह सभी ${M.TOR.N} फेरों को एक बार घेरता है।`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["परिबद्ध धारा", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["मॉडल से", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
