// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "अध्याय 11", title: "विद्युत स्थितिज ऊर्जा", sub: "आवेशों के जोड़े में संचित कार्य",
    body: `
      <p class="lede">किसी आवेश को उसी चिह्न के दूसरे आवेश की ओर धकेलिए, तो आप प्रतिकर्षण के विरुद्ध कार्य करते हैं। वह कार्य <b>वैद्युत स्थितिज ऊर्जा</b> के रूप में संचित होता है।</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p>आवेश अनंत दूरी पर हों तो <i>U</i> = 0। +2 nC को +4 nC के पास ${M.PAIR.r0 * 100} cm से ${M.PAIR.r1 * 100} cm तक लाने में ${uJ(Ulike.W)} μJ लगता है। विजातीय आवेश एक-दूसरे को खींचते हैं, इसलिए उनकी <i>U</i> <b>ऋणात्मक</b> होती है और पास आने पर घटती है। <i>U</i> अदिश है: आवेशों के चिह्न ही इसका चिह्न तय करते हैं।</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "दूरी r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "सजातीय और विजातीय युग्मों के लिए पृथक्करण के साथ स्थितिज ऊर्जा",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "सजातीय: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "विजातीय: U < 0"] }] })}</div>
      <p class="hintline">पथ को चरणों में देखने के लिए क्लिक कीजिए; हर चरण में <i>F</i>Δ<i>r</i> जुड़ता है। 1 वर्ग = 10 cm; बल ${(SC.F * 10).toFixed(1)} cm प्रति μN।</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "सजातीय और विजातीय जोड़े, पास आते हुए",
  },
  {
    kicker: '11.1', title: "आवेशों को जुटाना", sub: "हर जोड़े को जोड़ें",
    body: `
      <p class="lede">आवेशों के समूह की ऊर्जा वह कार्य है जो उन्हें अनंत से एक-एक करके लाने में लगता है।</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>अभी वहाँ कुछ नहीं</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>चार +2 nC आवेश, <i>a</i> = ${M.SQ.a * 100} cm। छह युग्म, किसी भी क्रम में।</p>
      <div class="charts">${chart({ ...R.square, xlabel: "समय (s)", ylabel: "समूह की U (μJ)", cursors: [['square']], label: "आवेशों के आने पर समूह की ऊर्जा",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">वर्ग के छह युग्म देखने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "चार आवेश, छह जोड़े",
  },
  {
    kicker: '11.2', title: "विद्युत विभव", sub: "प्रति एकांक आवेश ऊर्जा",
    body: `
      <p class="lede"><b>विभव</b> <i>V</i> प्रति एकांक आवेश स्थितिज ऊर्जा है, इकाई वोल्ट (J/C)। वहाँ रखे आवेश <i>q</i> की <i>U</i> = <i>qV</i> होती है।</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>हर चरण d<b><i>s</i></b> का केवल <b><i>E</i></b> के अनुदिश भाग गिना जाता है। <i>E</i> = ${M.UNI.E} N/C के लिए: A → B, <b><i>E</i></b> के लंबवत है और 0 जोड़ता है; B → C, उसके अनुदिश 0.2 m है, −${M.UNI.E} × 0.2 = <b>−10 V</b>। A → C सीधे जाने पर भी यही मिलता है। <b><i>E</i></b> <b>की दिशा में</b> चलने पर <i>V</i> घटता है। हल्की परतें <b>समविभव पृष्ठ</b> हैं, जो <b><i>E</i></b> के लंबवत हैं। <i>E</i> = 4<i>x</i> के लिए: ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V।</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "E के अनुदिश दूरी (cm)", ylabel: "V (वोल्ट)", cursors: [['uni']], label: "क्षेत्र के अनुदिश दूरी के साथ विभव", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">A → C को चरणों d<b><i>s</i></b> में बाँटने के लिए क्लिक कीजिए। <b><i>E</i></b>: एक वर्ग = 25 N/C।</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; A से C तक 10 V घटता है",
  },
  {
    kicker: '11.3', title: "विभव की पहाड़ी", sub: "V = kq/r, और E = −∇V",
    body: `
      <p class="lede">बिंदु आवेश के चारों ओर हर चरण का केवल अरीय भाग गिना जाता है, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>अनंत से, ${tex.inline(String.raw`V = kq/r`)}, जिसे +1 nC के लिए ऊँचाई के रूप में खींचा गया है। वृत्त हर 30 V पर समविभव रेखाएँ हैं; जहाँ पहाड़ी तीखी है वहाँ वे पास-पास आ जाती हैं। <b><i>E</i></b> सीधे ढलान की ओर इंगित करता है, और उसका परिमाण ढाल के बराबर है: <b><i>E</i></b> = −∇<i>V</i>, अर्थात् <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}।</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "दूरी r (m)", ylabel: "V (वोल्ट)", cursors: [['hill']], label: "दूरी के साथ विभव, परीक्षण बिंदु पर स्पर्श रेखा के साथ",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">पहाड़ी को उसके मानचित्र से ऊपर उठाने के लिए क्लिक कीजिए। ऊँचाई: एक वर्ग = 60 V (150 V से ऊपर पूर्णांकित); <b><i>E</i></b>: एक वर्ग = kN/C।</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "ऊँचाई = विभव; तीर ढलान की ओर चलते हैं",
  },
  {
    kicker: '11.4', title: "द्विध्रुव", sub: "विभव संख्याओं की तरह जुड़ते हैं",
    body: `
      <p class="lede">विभव अदिश है: कई आवेशों के लिए हर ${tex.inline(String.raw`kq/r`)} को उसके चिह्न के साथ जोड़िए। घटक नहीं लेने।</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>±1 nC के लिए यह ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} है, जिनके बीच ${2 * M.DIP.a * 100} cm दूरी है: एक पहाड़ी के पास एक गड्ढा। P पर, ${M.DIP.axisX * 100} cm दूर, <i>V</i> = ${f(dipAxis, 1)} V। लंब समद्विभाजक का हर बिंदु दोनों से बराबर दूरी पर है, इसलिए वहाँ <i>V</i> = <b>0</b> है, भले ही <b><i>E</i></b> शून्य न हो। दो सजातीय आवेशों के लिए समद्विभाजक पर <i>V</i> 0 नहीं होता: वह मध्य बिंदु पर अधिकतम होता है।</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "अक्ष के अनुदिश स्थिति (m)", ylabel: "अक्ष पर V (वोल्ट)", label: "द्विध्रुव अक्ष के अनुदिश विभव",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">P और P′ पर हर आवेश का योगदान देखने के लिए क्लिक कीजिए। ऊँचाई: एक वर्ग = 60 V। नीला: मॉडल से खींची गई क्षेत्र रेखाएँ।</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "एक पहाड़ी, एक गड्ढा, और बीच में V = 0",
  },
  {
    kicker: '11.5', title: "आवेशित छड़", sub: "हर dq को जोड़ें",
    body: `
      <p class="lede">फैले हुए आवेश को टुकड़ों d<i>q</i> में काटिए, हर टुकड़ा ${tex.inline(String.raw`k \,dq/r`)} जोड़ता है, फिर समाकलन कीजिए।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, अक्ष पर: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, समद्विभाजक पर: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>${M.ROD.L * 100} cm पर +3 nC, <i>a</i> = 10 cm पर मान, ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} के साथ, ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)} से। दूर जाने पर छड़ बिंदु आवेश की तरह व्यवहार करती है (बिंदीदार)।</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "सिरे से दूरी a (m)", ylabel: "P पर V (वोल्ट)", cursors: [['rod']], label: "छड़ के अक्ष पर दूरी के साथ विभव",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">छड़ को 12 टुकड़ों d<i>q</i> में काटने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P अक्ष के अनुदिश खिसकता है",
  },
  {
    kicker: '11.6', title: "वलय, चाप और चकती", sub: "जब हर dq समान दूरी पर हो",
    body: `
      <p class="lede">वलय या चाप के केंद्र पर हर d<i>q</i> समान दूरी <i>R</i> पर है, इसलिए ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}।</p>
      <table class="data eqs">
        <tr><td>वलय, अपने अक्ष पर</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>चक्रिका, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>चक्रिका का केंद्र, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>प्रत्येक +2 nC, <i>R</i> = ${M.RING.R * 100} cm। वलय और अर्धवलय के केंद्र: ${f(M.Varc0, 1)} V। चक्रिका का केंद्र: ${f(M.Vdisc(0), 1)} V, दोगुना, क्योंकि वही आवेश अधिक पास है।</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "अक्ष के अनुदिश दूरी z (m)", ylabel: "V (वोल्ट)", cursors: [['ring'], ['disc', BLUE]], label: "वलय और चक्रिका के अक्ष पर विभव",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">वलय, चाप या चक्रिका को टुकड़ों d<i>q</i> में बाँटने के लिए उस पर क्लिक कीजिए।</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "केंद्र पर kQ/R; P अक्ष पर दूर",
  },
  {
    kicker: '11.7', title: "आवेशित गोले", sub: "चालक और विद्युतरोधी",
    body: `
      <p class="lede">गाउस के नियम से हर क्षेत्र में <b><i>E</i></b> ज्ञात कीजिए, फिर अनंत से भीतर चलिए: बाहर ∞ → <i>R</i>, भीतर <i>R</i> → <i>r</i>।</p>
      <p>बाहर दोनों बिंदु आवेश की तरह व्यवहार करते हैं, ${tex.inline(String.raw`V = kQ/r`)}। <b>चालक</b> के भीतर <i>E</i> = 0 है, इसलिए <i>V</i> ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V ही रहता है। <b>विद्युतरोधी</b> के भीतर ${tex.inline(String.raw`E = kQr/R^3`)} जुड़ता रहता है:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>केंद्र पर ${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V (+2 nC, <i>R</i> = ${M.SPH.R * 100} cm)। <i>V</i> कभी अचानक नहीं कूदता।</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (वोल्ट)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "दोनों गोलों के लिए r के विरुद्ध विभव",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">पथ के अनुदिश <b><i>E</i></b> देखने के लिए गोले पर क्लिक कीजिए। छड़ियाँ: एक वर्ग = 150 V; <b><i>E</i></b>: एक वर्ग = 2.5 kN/C।</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "40 cm से अंदर की ओर चलना",
  },
  {
    kicker: '11.8', title: "इलेक्ट्रॉन वोल्ट", sub: "विभवांतर से प्राप्त ऊर्जा",
    body: `      <p class="lede">आवेश को छोड़िए: स्थितिज ऊर्जा गतिज ऊर्जा में बदलती है, और यांत्रिक ऊर्जा संरक्षित रहती है।</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>एक प्रोटॉन <b><i>E</i></b> के अनुदिश 7 V से 1 V तक “ढलान पर” लुढ़कता है; इलेक्ट्रॉन उल्टी दिशा में जाता है। प्रत्येक को ${M.ACC.dV} <b>eV</b> ऊर्जा मिलती है (1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, एक <i>e</i> का 1 V से गुज़रना), पर इलेक्ट्रॉन ${Math.round(M.M_P / M.M_E)} गुना हल्का है:</p>
      <table class="data">
        <tr><th></th><th>प्रोटॉन</th><th>इलेक्ट्रॉन</th></tr>
        <tr><td>अंतिम चाल</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>6 cm पार करने का समय</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "7 V की प्लेट से दूरी (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "प्रोटॉन और इलेक्ट्रॉन के लिए स्थिति के साथ गतिज ऊर्जा",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "प्रोटॉन →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← इलेक्ट्रॉन"] }] })}</div>
      <p class="hintline">प्रत्येक को धीमा किया गया ताकि वह ${M.ACC.run} s में पार करे। बल और स्ट्रोब देखने के लिए क्लिक कीजिए। 1 वर्ग = 1 cm; <b><i>E</i></b>: एक वर्ग = 50 V/m।</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "6 V नीचे और 6 V ऊपर: प्रत्येक 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["पृथक्करण r", `${f(a.r * 100, 1)} cm`], ["सजातीय: +2 nC पर F", `${f(a.F * 1e6)} μN, दूर की ओर`], ["सजातीय: U", `${uJ(a.U)} μJ`], ["सजातीय: अब तक किया गया कार्य", `${uJ(a.W)} μJ`], ["विजातीय: U", `${uJ(b.U)} μJ`], ["विजातीय: अब तक किया गया कार्य", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `छायाएँ 5 cm के चरणों में पथ दिखाती हैं, प्रत्येक पर वहाँ का वैद्युत बल है। बल 1/<i>r</i>² के अनुसार बढ़ता है, इसलिए हर चरण पिछले से अधिक कार्य माँगता है; कुल ${tex.inline(String.raw`-\int F\,dr`)}, <i>U</i> में परिवर्तन है। सजातीय जोड़ी में आप बल के विरुद्ध धक्का देते हैं (धनात्मक कार्य); विजातीय जोड़ी में बल खींचता है और आप रोकते हैं (ऋणात्मक कार्य)।`, facts: pairFacts },
  square: { text: `छह कड़ियाँ छह जोड़ियाँ हैं। प्रत्येक में ${tex.inline(String.raw`kq^2/r`)} संचित है: चार भुजाएँ <i>r</i> = <i>a</i> पर, दो विकर्ण ${tex.inline(String.raw`\sqrt{2}\,a`)} पर। इनका योग समूह की ऊर्जा है।`,
    facts: s => { const st = M.square(s.square.t); return [["अपनी जगह रखे आवेश", `4 में से ${st.n}`], ["अब की U", `${uJ(st.U)} μJ`], ["प्रत्येक भुजा kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["प्रत्येक विकर्ण kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["सभी छह", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C को चार चरणों d<b><i>s</i></b> (काले) में काटा गया है। केवल धूसर भाग d<i>x</i>, जो <b><i>E</i></b> के अनुदिश है, गिना जाता है: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>। 5 cm के चार चरण विभव को 2.5 V घटाते हैं। हर चरण का बगल वाला भाग समविभव के अनुदिश है और कुछ नहीं जोड़ता, इसीलिए पथ मायने नहीं रखता।`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["प्रत्येक चरण: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, चार चरण", "−10.00 V"], ["आवेश यहाँ है", `x = ${f(r.p[0] * 100, 1)} cm`], ["वहाँ V", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `पृष्ठ फ़र्श के मानचित्र से ऊपर उठता है। प्रत्येक कंटूर वलय अपने समविभव वृत्त पर गिरता है: समविभव पहाड़ी के चारों ओर एक समतल पथ है। नीले <b><i>E</i></b> तीर वृत्तों को समकोण पर काटते हैं, ढलान की ओर इशारा करते हैं, और जहाँ वृत्त पास-पास हों वहाँ सबसे लंबे होते हैं।`,
    facts: s => { const r = M.hillProbe(s.clock); return [["r पर परीक्षण बिंदु", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["ढाल −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `हर बिंदु पर लाल रेखा +1 nC का ${tex.inline(String.raw`kq/r`)} है, नीली रेखा −1 nC का, और काली रेखा उनका योग। अक्ष पर पास वाला −q भारी पड़ता है। समद्विभाजक पर P′ पर दोनों ठीक कट जाते हैं: <i>V</i> = 0, और काली रेखा लुप्त हो जाती है।`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: +q से", `${f(v1, 1)} V`], ["P: −q से", `${f(v2, 1)} V`], ["P: कुल", `${f(v1 + v2, 1)} V`], ["P′: प्रत्येक ±q", `±${f(w, 1)} V`], ["P′: कुल", "0 V"]]; } },
  rod: { text: `छड़ को d<i>q</i> = λΔ<i>x</i> = 0.25 nC के ${12} टुकड़ों में बाँटा गया है, प्रत्येक एक बिंदु आवेश है। हर टुकड़ा P और P′ तक ${tex.inline(String.raw`k \,dq/r`)} भेजता है; रेखाएँ वही दूरियाँ <i>r</i> हैं। बारह टुकड़े ही समाकल के काफ़ी पास पहुँच जाते हैं।`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: दूरी a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: 12 टुकड़ों का योग", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: संवृत रूप", `${f(rodB, 1)} V`], ["P′: 12 टुकड़ों का योग", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `0.125 nC के सोलह टुकड़े, प्रत्येक P से समान दूरी ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)} पर, इसलिए योग बस <i>kQ</i> को उस दूरी से भाग देना है।`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z पर P", `${f(z * 100, 1)} cm`], ["प्रत्येक टुकड़ा है", `${f(Math.hypot(M.RING.R, z) * 100, 1)} cm दूर`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["16 टुकड़ों का योग", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `आधा वलय, 0.25 nC के आठ टुकड़े, सभी केंद्र C से ${M.ARC.R * 100} cm पर। चाप का विस्तार मायने नहीं रखता, केवल उसका कुल आवेश: ${tex.inline(String.raw`V_c = kQ/R`)}। (C पर इसका क्षेत्र आकार पर निर्भर करता है; इसका विभव नहीं।)`,
    facts: () => [["प्रत्येक टुकड़ा", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["आठ टुकड़े", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `पाँच वलय, अलग-अलग खिसकाए गए। प्रत्येक आवेश d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> का वलय है, P से ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)} दूरी पर; बाहरी वलयों में अधिक आवेश है पर वे दूर हैं। इन्हें जोड़ना <i>r</i> पर समाकल है।`,
    facts: s => { const z = M.axisProbe(s.clock); return [["z पर P", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["5 वलयों का योग", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `अंदर की यात्रा, दो चरणों में। ∞ से <i>R</i> तक क्षेत्र ${tex.inline(String.raw`kQ/r^2`)} (नीला) है और <i>V</i> बढ़कर ${tex.inline(String.raw`kQ/R`)} हो जाता है। अंदर <i>E</i> = 0: कोई तीर नहीं, जोड़ने को कुछ नहीं, इसलिए <i>V</i> स्थिर रहता है। पूरा चालक एक समविभव है।`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r पर परीक्षण बिंदु", `${f(r * 100, 1)} cm`], ["वहाँ E", `${f(M.Econd(r), 0)} N/C`], ["वहाँ V", `${f(M.Vcond(r), 1)} V`], ["∞ → R जुड़ता है", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 जुड़ता है", "0 V"]]; } },
  insulator: { text: `वही यात्रा। बाहर वही ${tex.inline(String.raw`kQ/r^2`)} क्षेत्र। अंदर क्षेत्र केंद्र की ओर ${tex.inline(String.raw`kQr/R^3`)} के रूप में घटता है (केवल <i>r</i> के भीतर का आवेश गिना जाता है) पर शून्य नहीं है, इसलिए <i>V</i> बढ़ता रहता है, केंद्र तक ${tex.inline(String.raw`kQ/2R`)} और।`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r पर परीक्षण बिंदु", `${f(r * 100, 1)} cm`], ["वहाँ E", `${f(M.Eins(r), 0)} N/C`], ["वहाँ V", `${f(M.Vins(r), 1)} V`], ["∞ → R जुड़ता है", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 जुड़ता है", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `प्रत्येक पर समान बल <i>eE</i>, विपरीत दिशाओं में: धनावेश <b><i>E</i></b> के अनुदिश धकेले जाते हैं, ऋणावेश उसके विपरीत। समान समय अंतराल पर लिए गए स्ट्रोब चित्र फैलते जाते हैं क्योंकि हर आवेश की चाल बढ़ती है। समान दूरियों पर समान बल: समान कार्य, प्रत्येक के लिए 6 eV।`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["प्रत्येक पर बल eE", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["प्रोटॉन: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["प्रोटॉन: v", `${f(p.v / 1000, 1)} km/s`], ["इलेक्ट्रॉन: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["इलेक्ट्रॉन: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
