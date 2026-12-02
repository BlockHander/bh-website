// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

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
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "वृत्तीय गति", sub: "चाल स्थिर, फिर भी त्वरण",
    body: `
      <p class="lede">डोरी पर घुमाई गई गेंद की चाल वही रहती है, फिर भी वह हर समय त्वरित होती रहती है। वृत्त के हर बिंदु पर उसका वेग <b>दिशा</b> बदलता है।</p>
      <p>वेग एक सदिश है: उसका परिमाण <i>या</i> उसकी दिशा बदले तो वह बदलता है। यह गेंद चिकनी मेज़ पर ${f(M.BALL.r)} m की डोरी से ${f(M.V1, 1)} m/s की चाल से घूमती है; हर ⅛ चक्कर पर बनी धुँधली छवियाँ बराबर दूरी पर हैं।</p>
      <table class="data">
        <tr><td><i>v</i> (नीला)</td><td>वृत्त की स्पर्श रेखा के अनुदिश</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (लाल)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², केंद्र की ओर, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>प्रति चक्कर ${f(lapW)} s</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "समय (s)", ylabel: "वेग (m/s)", cursor: 'whirl', label: "चाल स्थिर रहती है जबकि वेग का एक घटक दोलन करता है",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Δv जानने के लिए गेंद पर क्लिक कीजिए। ${cm(V_SCALE)} cm प्रति m/s, ${cm(A_SCALE)} cm प्रति m/s²।</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "डोरी से बँधी गेंद, ऊपर से देखने पर",
  },
  {
    kicker: '3.1', title: "अभिकेंद्र बल", sub: "एक भूमिका, कोई नया बल नहीं",
    body: `
      <p class="lede">केंद्र की ओर त्वरण के लिए केंद्र की ओर एक नेट बल चाहिए: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}। यह कोई नए प्रकार का बल नहीं है, बस वही वास्तविक बल है जो भीतर की ओर लगता है:</p>
      <table class="data">
        <tr><td>डोरी से बँधी गेंद</td><td>तनाव <i>T</i></td></tr>
        <tr><td>घुमाई गई बाल्टी में पानी</td><td>बाल्टी से अभिलंब बल</td></tr>
        <tr><td>सपाट मोड़ पर कार</td><td>स्थैतिक घर्षण <i>f</i><sub>s</sub></td></tr>
        <tr><td>ढालू मोड़ पर कार</td><td>अभिलंब बल का एक भाग</td></tr>
        <tr><td>पृथ्वी के चारों ओर चंद्रमा</td><td>गुरुत्व <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>यहाँ <i>F</i><sub>N</sub> = <i>mg</i> है, और ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N पर ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> पर ${f(M.V2, 1)} m/s। चाल दोगुनी करें, तो तनाव चार गुना; त्रिज्या आधी करें, तो तनाव दोगुना।</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "चाल v (m/s)", ylabel: "तनाव T (N)", label: "तनाव चाल के वर्ग के साथ बढ़ता है",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">गेंद पर क्लिक कीजिए: मुक्त-पिंड आरेख। प्रति N ${cm(F_SCALE)} cm।</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "एक ही डोरी पर 2.0 m/s और 4.0 m/s",
  },
  {
    kicker: '3.2', title: "मोड़ पर कार", sub: "घर्षण मोड़ता है",
    body: `
      <p class="lede">सपाट मोड़ पर कार पर लगने वाला एकमात्र पार्श्व बल सड़क का <b>स्थैतिक घर्षण</b> है, जो केंद्र की ओर लगता है। स्थैतिक इसलिए, क्योंकि टायर बगल में फिसलते नहीं; यह अधिकतम μ<sub>s</sub><i>F</i><sub>N</sub> हो सकता है।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; द्रव्यमान कट जाता है:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>इससे तेज़ चलने पर कार स्पर्श रेखा के अनुदिश फिसल जाती है: सीधी आगे, बाहर की ओर फेंकी नहीं जाती।</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "चाल v (m/s)", ylabel: "आवश्यक घर्षण (kN)", cursor: 'flatcar', label: "चाल के साथ आवश्यक घर्षण, और सड़क जितना अधिकतम दे सकती है",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">मुक्त-पिंड आरेख के लिए कार पर क्लिक कीजिए। पैमाना 1:4; प्रति kN ${cm(ROAD.kN)} cm, प्रति m/s ${cm(ROAD.v)} cm।</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `${M.CAR.r} m का मोड़, ${f(M.CAR.v, 1)} m/s पर`,
  },
  {
    kicker: '3.3', title: "शंकु में घुमाना", sub: "डोरी झुक जाती है",
    body: `
      <p class="lede">डोरी पर गेंद घुमाइए, तो डोरी क्षैतिज नहीं रह सकती: गुरुत्व के विरुद्ध गेंद को कुछ थामना होगा। डोरी नीचे की ओर झुक जाती है, जब तक उसका खिंचाव दोनों काम न कर दे।</p>
      <p>θ को ऊर्ध्वाधर से मापिए। तब क्षैतिज भाग में sin θ और ऊर्ध्वाधर भाग में cos θ आता है:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, इसलिए ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>एक को दूसरे से भाग दीजिए, तो तनाव कट जाता है:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>यहाँ ${f(M.CONE.L, 1)} m की डोरी θ = ${M.CONE.thetaDeg}° पर <i>r</i> = ${f(M.CONE.r)} m का वृत्त बनाती है, इसलिए गेंद की चाल ${f(M.CONE.v)} m/s होनी चाहिए, और हर ${f(M.period(M.CONE.v, M.CONE.r))} s में एक चक्कर। बिल्कुल क्षैतिज डोरी असंभव है: <i>mg</i> को कुछ संतुलित नहीं करेगा।</p>
      <p class="hintline">तनाव को घटकों में बाँटने के लिए गेंद पर क्लिक कीजिए। बल: प्रति न्यूटन ${cm(F_SCALE)} cm।</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `ऊर्ध्वाधर से ${M.CONE.thetaDeg}° पर ${f(M.CONE.L, 1)} m की डोरी`,
  },
  {
    kicker: '3.4', title: "ऊर्ध्वाधर वृत्त", sub: "लूप का शीर्ष और तल",
    body: `
      <p class="lede">ऊर्ध्वाधर लूप में गुरुत्व भी शामिल हो जाता है। सबसे नीचे और सबसे ऊपर केंद्र सीधा ऊपर या नीचे होता है, इसलिए वहाँ नेट बल ऊर्ध्वाधर होता है: ${tex.inline(String.raw`\frac{mv^2}{r}`)}।</p>
      <table class="data eqs">
        <tr><td>नीचे: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>ऊपर: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>सिर के ऊपर घुमाई गई पानी की बाल्टी के लिए भी यही है। यह ${M.LOOP.m} kg की गाड़ी लूप के शीर्ष पर ${f(M.LOOP.vTop, 1)} m/s से गुज़रती है और नीचे ${f(vb, 1)} m/s पर पहुँचती है; बीच में नेट बल का एक भाग उसे तेज़ या धीमा करता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "लूप में नीचे से मापा गया कोण (°)", ylabel: "अभिलंब बल (kN)", cursor: 'loop', label: "लूप में अभिलंब बल",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">मुक्त-पिंड आरेखों के लिए गाड़ी पर क्लिक कीजिए। पैमाना 1:5, बल प्रति kN ${cm(COASTER.kN)} cm।</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.r, 0)} m का लूप, शीर्ष पर ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "ढालू मोड़", sub: "सड़क को झुकाएँ",
    body: `
      <p class="lede">सड़क को झुकाइए, तो अभिलंब बल भी झुक जाता है, ढाल कोण θ से। उसका क्षैतिज भाग कार को मोड़ता है, घर्षण की ज़रूरत बिल्कुल नहीं।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>हर ढाल की एक उचित चाल होती है, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: यहाँ ${f(M.BANK.v)} m/s। इससे तेज़ चलने पर कार ढाल पर ऊपर की ओर खिसकती है; धीमी हो तो नीचे फिसलती है।</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "ढाल कोण θ (°)", ylabel: "उपयुक्त चाल (m/s)", label: "10 m के मोड़ के लिए ढाल कोण के साथ उचित चाल",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">अभिलंब बल को घटकों में बाँटने के लिए कार पर क्लिक कीजिए। पैमाना 1:4, बल प्रति kN ${cm(ROAD.kN)} cm।</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `${M.BANK.thetaDeg}° पर ढालू, बिना घर्षण`,
  },
  {
    kicker: '3.6', title: "कोणीय वेग", sub: "v = rω",
    body: `
      <p class="lede">घूमती चकती का हर बिंदु एक ही समय में एक ही कोण से घूमता है: एक ही <b>कोणीय वेग</b> ω। बाहर के बिंदु अधिक दूरी तय करते हैं, इसलिए वे तेज़ चलते हैं।</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (या rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>चाप की लंबाई; ${tex.inline(String.raw`s = r`)} होने पर 1 rad</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>स्पर्शरेखीय चाल; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} rpm; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}) पर ${f(M.DISC.r1)} m वाला गुटका ${f(M.DISC.v1)} m/s से चलता है, और दोगुनी दूरी वाला ${f(M.DISC.v2)} m/s से। दोनों एक चक्कर में ${f(M.DISC.T)} s लेते हैं; द्रव्यमान से फ़र्क नहीं पड़ता।</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "केंद्र से दूरी r (m)", ylabel: "चाल v (m/s)", label: "चाल त्रिज्या के अनुपात में बढ़ती है",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "ढाल = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">एक रेडियन का कोण देखने के लिए चकती पर क्लिक कीजिए।</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "गुरुत्वाकर्षण", sub: "हर द्रव्यमान हर दूसरे को खींचता है",
    body: `
      <p class="lede">हर द्रव्यमान दूसरे हर द्रव्यमान को ऐसे बल से आकर्षित करता है जो दोनों द्रव्यमानों के समानुपाती और उनके केंद्रों के बीच की दूरी के वर्ग के व्युत्क्रमानुपाती होता है।</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg²। ये गोले ${f(M.SPHERES.rMin, 1)} m पर ${f(F1 * 1e6, 0)} μN के बल से खींचते हैं (चावल के आधे दाने का भार); तीन गुना दूर, नौवाँ भाग: ${f(F3 * 1e6, 1)} μN। पृथ्वी ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)} देती है: ${M.PERSON} kg के व्यक्ति पर ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N, यानी ठीक <i>mg</i>।</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "केंद्रों के बीच की दूरी r (m)", ylabel: "बल (μN)", cursor: 'gravity', label: "दूरी के साथ गुरुत्वाकर्षण बल: व्युत्क्रम वर्ग",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">त्वरणों की तुलना के लिए क्लिक कीजिए। प्रति μN ${f(SPACE.uN * 1000, 0)} mm।</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `लोहे के ${M.SPHERES.m1} kg और ${M.SPHERES.m2} kg`,
  },
  {
    kicker: '3.8', title: "कक्षाएँ", sub: "डोरी पर गुरुत्व",
    body: `
      <p class="lede">वृत्तीय कक्षा में उपग्रह डोरी पर बँधी गेंद जैसा है, जिसमें गुरुत्व डोरी का काम करता है। अंतरिक्ष की किसी भी समस्या में <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub> से शुरू कीजिए:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>उपग्रह का अपना द्रव्यमान कट जाता है। ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} रखिए, तो केप्लर का तीसरा नियम मिलता है, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>कक्षा की त्रिज्या</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>ऊँची कक्षा: आवर्तकाल अधिक, चाल <b>कम</b>। यह चकती के ठीक उलट है, जहाँ हर बिंदु का ω एक ही होता है और बाहरी बिंदु सबसे तेज़ चलता है। वास्तविक कक्षाएँ दीर्घवृत्त होती हैं जिनकी एक नाभि पर ग्रह होता है (केप्लर का पहला नियम), और वे बराबर समय में बराबर क्षेत्रफल तय करती हैं (उनका दूसरा नियम)। अगला पृष्ठ एक कक्षा बनाता है।</p>
      <p class="hintline">3600× तेज़ दिखाया गया: यहाँ एक सेकंड एक घंटा है। 1 m प्रति ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; प्रति km/s ${cm(ORBIT.v)} cm, प्रति m/s² ${cm(ORBIT.a)} cm।</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "पृथ्वी की त्रिज्या के 2 और 4 गुना पर कक्षाएँ",
  },
  {
    kicker: '3.9', title: "दीर्घवृत्তीय कक्षाएँ", sub: "समान समय में समान क्षेत्रफल",
    body: `
      <p class="lede">अधिकांश कक्षाएँ दीर्घवृत्त होती हैं, जिनकी एक नाभि पर पृथ्वी होती है (केप्लर का पहला नियम)। पृथ्वी के केंद्र के परितः गुरुत्व का कोई बलाघूर्ण नहीं होता, इसलिए कोणीय संवेग <i>mvr</i><sub>⊥</sub> संरक्षित रहता है। उपभू और अपभू पर <i>v</i> ⟂ <i>r</i> होता है:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>उपभू, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>अपभू, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>तीन गुना दूर, एक तिहाई चाल। त्रिज्या बराबर समय में बराबर क्षेत्रफल तय करती है (केप्लर का दूसरा नियम); उसका तीसरा नियम <i>r</i> की जगह अर्ध-दीर्घ अक्ष <i>a</i> के साथ लागू होता है।</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "उपभू से कोण (°)", ylabel: "चाल (km/s)", cursor: 'kepler', label: "दीर्घवृत्त पर चाल: उपभू पर सबसे अधिक, अपभू पर सबसे कम",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">उपभू और अपभू के लिए क्लिक कीजिए। फाँकें: प्रत्येक एक घंटे की (नीली: आख़िरी)। 3600×; प्रति km/s ${cm(ORBIT.v)} cm।</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "उपभू 2, अपभू 6 पृथ्वी त्रिज्या",
  },
  {
    kicker: '3.10', title: "कक्षा में ऊर्जा", sub: "गतिज और स्थितिज ऊर्जा का आदान-प्रदान",
    body: `
      <p class="lede">केवल गुरुत्व लगता है, और गुरुत्व संरक्षी है, इसलिए उपग्रह–पृथ्वी निकाय की यांत्रिक ऊर्जा संरक्षित रहती है:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>उपभू की ओर गिरते समय गुरुत्व का एक भाग <i>v</i> के अनुदिश होता है। वह धनात्मक कार्य करता है: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} घटती है और <i>K</i> उतना ही बढ़ती है। ऊपर चढ़ते समय वही भाग उसे धीमा करता है।</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>उपभू</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>अपभू</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "उपभू से कोण (°)", ylabel: "ऊर्जा (GJ)", label: "दीर्घवृत्त पर गतिज, स्थितिज और कुल ऊर्जा",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">गुरुत्व को <i>v</i> के अनुदिश और लंबवत बाँटने के लिए उपग्रह पर क्लिक कीजिए। प्रति kN ${f(ORBIT.kN * 100, 0)} cm; पट्टियाँ प्रति GJ ${f(ORBIT.GJ * 100, 0)} cm।</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `${M.SAT_M} kg का उपग्रह, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "स्थितिज ऊर्जा", sub: "U = −GMm/r, अनंत पर शून्य",
    body: `
      <p class="lede">ज़मीन से दूर <i>g</i> बदल जाता है और <i>mgh</i> विफल हो जाता है। अनंत पर <i>U</i> = 0 रखिए; ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)} का समाकलन कीजिए:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>ऋणात्मक, क्योंकि <i>m</i> को अनंत से भीतर खींचने में गुरुत्व धनात्मक कार्य करता है। केवल अंतर मायने रखते हैं, और ${tex.inline(String.raw`-\frac{dU}{dr}`)} से <i>F</i><sub>r</sub> वापस मिल जाता है। ज़मीन के पास <i>r</i> = <i>R</i> + <i>h</i>, जहाँ <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "ऊँचाई h (पृथ्वी त्रिज्या)", ylabel: "धरातल से ΔU (GJ)", label: "mgh बनाम स्थितिज ऊर्जा में सटीक परिवर्तन, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">100 km पर <i>mgh</i> ${f(100e3 / M.EARTH.R * 100, 1)}% अधिक है; वक्र पर क्लिक कीजिए। आड़े में 1 m प्रति ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km, नीचे ${cm(WELLS.GJ)} cm प्रति GJ, ${cm(WELLS.kN)} cm प्रति kN।</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `${M.SAT_M} kg के उपग्रह के लिए U(r)`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "शून्य से नीचे बद्ध",
    body: `
      <p class="lede">वृत्ताकार कक्षा में ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, इसलिए ${tex.inline(String.raw`K = -\frac{U}{2}`)} और</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>${M.SAT_M} kg को 2 से 4 <i>R</i><sub>E</sub> तक उठाने में ${f(dE / 1e9, 1)} GJ लगता है, फिर भी वह धीमा हो जाता है: <i>U</i> में ${f(dU / 1e9, 1)} GJ की वृद्धि होती है, <i>K</i> में ${f(dE / 1e9, 1)} की कमी। <i>r</i> → ∞ तक पहुँचने के लिए <i>E</i> ≥ 0 चाहिए:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>ज़मीन से किसी भी दिशा में ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s; 2 <i>R</i><sub>E</sub> से ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)}। इससे कम पर दीर्घवृत्त; इसी पर परवलय; इससे अधिक पर अतिपरवलय।</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "वृत्तीय कक्षा की त्रिज्या (पृथ्वी त्रिज्या)", ylabel: "ऊर्जा (GJ)", label: "पृथ्वी की त्रिज्या के 2 और 4 गुना पर वृत्ताकार कक्षाओं की कुल ऊर्जा और गतिज ऊर्जा के साथ U(r)",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "पलायन: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">चालों की तुलना के लिए किसी प्रक्षेपण पर क्लिक कीजिए। ${M.ESC_TIME}× दिखाया गया; ${cm(ORBIT.v)} cm प्रति km/s।</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "पृथ्वी की त्रिज्या के 2 गुना दूरी से बगल की ओर प्रक्षेपित",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `दो क्षणों पर वेग लीजिए, जो वृत्त पर ${f(deg(M.DPHI), 0)}° की दूरी पर हैं, और दोनों को एक ही बिंदु से खींचिए। परिवर्तन Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (लाल) वृत्त के केंद्र की ओर होता है। इनके बीच का समय घटाइए तो Δ<i>v</i>/Δ<i>t</i> ठीक <i>v</i>²/<i>r</i> हो जाता है, जो सदैव केंद्र की ओर रहता है।`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `प्रत्येक गेंद एक बिंदु बन जाती है: उसका मुक्त-पिंड आरेख। ऊपर-नीचे, मेज़ का धक्का भार को संतुलित करता है। एकमात्र क्षैतिज बल डोरी का है, इसलिए तनाव <i>ही</i> नेट बल (लाल) है, जो कील की ओर है।`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, दोनों`], [`${f(M.V1, 1)} m/s पर T`, `${f(M.tension(M.V1))} N`], [`${f(M.V2, 1)} m/s पर T`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `कार एक बिंदु बन जाती है: भार और अभिलंब बल संतुलित हैं; केंद्र की ओर स्थैतिक घर्षण ही नेट बल है। बिंदुदार रेखा वह पथ है जिस पर कार बर्फ़ पर, घर्षण न रहने पर जाती: स्पर्श रेखा के अनुदिश सीधी।`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (सीमा)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `तनाव एक ऊर्ध्वाधर भाग में बँटता है, जो गेंद को <i>mg</i> के विरुद्ध थामे रखता है, और एक क्षैतिज भाग में, जो वृत्त के केंद्र की ओर है। क्षैतिज भाग ही पूरा नेट बल (लाल) है।`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `सबसे ऊपर और सबसे नीचे के मुक्त-पिंड आरेख। नीचे पटरी ऊपर की ओर धक्का देती है और उसे गुरुत्व को भी हराना होता है: भार का ${f(Nb / M.LOOP.W, 1)} गुना। ऊपर पटरी और गुरुत्व दोनों नीचे, केंद्र की ओर, धक्का देते हैं; दोनों मिलकर <i>mv</i>²/<i>r</i> बनाते हैं।`,
    facts: () => [["नीचे: F<sub>N</sub>", `${f(vb)} m/s पर ${f(Nb / 1000)} kN`], ["ऊपर: F<sub>N</sub>", `${f(M.LOOP.vTop)} m/s पर ${f(Nt / 1000)} kN`], ["भार mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `अभिलंब बल एक ऊर्ध्वाधर भाग में बँटता है, जो भार को ठीक संतुलित करता है, और एक क्षैतिज भाग में, जो केंद्र की ओर है। वह क्षैतिज भाग नेट बल (लाल) है। उचित चाल पर घर्षण की आवश्यकता नहीं होती।`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["उचित चाल", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `उसी क्षण दोनों गुटके एक रेडियन घूमते हैं। बाहरी चाप दोगुना लंबा है, क्योंकि <i>s</i> = <i>r</i>θ। समय वही, दूरी दोगुनी: चाल दोगुनी।`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["1 rad के लिए समय", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `दोनों खिंचाव तीसरे नियम का युग्म हैं: परिमाण में बराबर, दिशा में विपरीत, भले ही एक गोले का द्रव्यमान दोगुना हो। उनके त्वरण (लाल, <i>a</i> = <i>F</i>/<i>m</i>) बराबर नहीं हैं: हल्के गोले का त्वरण दोगुना है।`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `चाप दिखाते हैं कि प्रत्येक उपग्रह उसी एक घंटे में कितनी दूरी तय करता है। भीतरी वाला ${f(deg(3600 * M.orbitV(r1) / r1), 0)}° घूमता है; बाहरी केवल ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°। चकती के बिंदुओं के विपरीत, कक्षाओं का कोणीय वेग समान नहीं होता: जितना दूर, हर तरह से उतना धीमा।`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, दोनों`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `उपग्रह उपभू और अपभू पर। दोनों पर <i>v</i>, <i>r</i> के ⟂ है, इसलिए <i>L</i> = <i>mvr</i>। तीन गुना दूर होने पर वह एक तिहाई चाल से चलता है। एक घंटे वाले क्षेत्र समान क्षेत्रफल के हैं: पृथ्वी के पास छोटा और चौड़ा, दूर लंबा और पतला।`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["प्रति घंटा क्षेत्रफल (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `गुरुत्व (लाल) वेग के अनुदिश एक भाग और उसके आर-पार एक भाग में बँटता है। केवल <i>v</i> के अनुदिश वाला भाग कार्य करता है: भीतर आते समय उपग्रह को तेज़ और बाहर जाते समय धीमा करता है। उपभू और अपभू पर यह शून्य हो जाता है, और चाल अपने चरम मानों पर होती है।`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `लाल रेखा <i>U</i>(<i>R</i>) + <i>mgh</i> है, जो ज़मीन पर वक्र की स्पर्श रेखा है और जिसकी ढाल <i>mg</i> है। यह छोटे <i>h</i> के लिए सही है; ऊपर जाने पर असली वक्र चपटा होता जाता है क्योंकि <i>g</i> घटता है, और वह कभी शून्य नहीं होता, जबकि रेखा पृथ्वी की एक त्रिज्या ऊपर शून्य को पार करती है।`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `चारों प्रक्षेपण चालें साथ-साथ, सभी एक ही बिंदु से बगल की ओर। <i>E</i> का चिह्न निर्णय करता है: शून्य से कम हो तो गेंद बद्ध है और घूमकर लौट आती है; शून्य हो तो बस बच निकलती है, दूर जाकर उसकी चाल शून्य की ओर जाती है; शून्य से अधिक हो तो वह बची हुई चाल के साथ चली जाती है।`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
