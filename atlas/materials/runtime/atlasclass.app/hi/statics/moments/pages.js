// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "आघूर्ण", sub: "बल का घुमाने वाला प्रभाव",
    body: `
      <p class="lede">बल किसी पिंड को आगे धकेल सकता है, और उसे घुमा भी सकता है। किसी बिंदु O के परितः पिंड को घुमाने की उसकी प्रवृत्ति O के परितः उसका <b>आघूर्ण</b> है।</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> <b>आघूर्ण भुजा</b> है: O से बल की <i>क्रिया रेखा</i> तक की लंबवत दूरी, न कि उस बिंदु तक की दूरी जहाँ बल लगाया गया है। आघूर्ण N·m में होते हैं, और स्थैतिकी में वामावर्त को धनात्मक गिना जाता है।</p>
      <p>बोल्ट से ${M.WR.r} m दूर रिंच पर ${M.WR.F} N का खिंचाव, जब वह हैंडल से समकोण पर हो, ${f(M.WR.M90, 0)} N·m देता है। हैंडल से 30° पर घुमाने पर उसकी क्रिया रेखा बोल्ट के और पास से गुज़रती है: <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m और <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m।</p>
      <p>जिस बल की रेखा O से गुज़रती है, उसका O के परितः कोई आघूर्ण नहीं होता, वह चाहे जितना बड़ा हो।</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "रिंच पर एक बल और उसकी आघूर्ण भुजा",
  },
  {
    kicker: '3.1', title: "वैरिग्नन का प्रमेय", sub: "घटकों से आघूर्ण",
    body: `
      <p class="lede">किसी बिंदु के परितः बल का आघूर्ण उस बिंदु के परितः उसके घटकों के आघूर्णों के योग के बराबर होता है। <i>d</i> निकालना अक्सर कठिन होता है; घटक निकालना शायद ही कभी।</p>
      <p>एक ब्रैकेट पर A पर ${VR.F} N का बल लगता है, जो पिन O से ${VR.x} m दाईं ओर और ${VR.y} m ऊपर है, 3-4-5 की ढलान के अनुदिश: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N।</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N ऊपर", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N दाईं ओर", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>कुल</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>ऊपर की ओर का भाग ब्रैकेट को वामावर्त घुमाता है, दाईं ओर का भाग दक्षिणावर्त। कुल ${f(VR.M, 0)} N·m वामावर्त है, इसलिए बल की अपनी आघूर्ण भुजा ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m होनी चाहिए।</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "ब्रैकेट पर एक बल और उसके दो घटक",
  },
  {
    kicker: '3.2', title: "सदिश गुणनफल", sub: "तीन आयामों में M = r × F",
    body: `
      <p class="lede">3D में आघूर्ण एक सदिश है: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, जहाँ <b>r</b> O से बल की रेखा के किसी भी बिंदु तक जाता है। वह दक्षिण-हस्त नियम से उस अक्ष के अनुदिश होता है जिसके परितः बल पिंड को घुमाना चाहता है।</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>एक बल <b>F</b> = ${vec(CR.F)} N मुड़े पाइप के सिरे पर लगता है, दीवार पर O से <b>r</b> = (${CR.r.join(', ')}) m की दूरी पर:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>अतः <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, जिसका परिमाण ${f(CR.Mm)} N·m है। दीवार को उस आघूर्ण का प्रतिरोध करना होगा: वह पाइप को <i>x</i> के परितः ऐंठता है और <i>y</i> तथा <i>z</i> के परितः मोड़ता है। क्रम मायने रखता है: <b>F</b> × <b>r</b> विपरीत सदिश देता है।</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "मुड़े पाइप पर एक बल और उसका आघूर्ण r × F",
  },
  {
    kicker: '3.3', title: "अक्ष के परितः आघूर्ण", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">दरवाज़ा केवल अपने कब्ज़े की रेखा के परितः घूम सकता है। मायने यह नहीं रखता कि किसी बिंदु के परितः पूरा आघूर्ण कितना है, बल्कि उसका उस अक्ष के अनुदिश भाग कितना है।</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>एक धक्का <b>F</b> = ${vec(AX.F)} N हैंडल पर लगता है, जो निचले कब्ज़े से <b>r</b> = (${AX.r.join(', ')}) m पर है; कब्ज़े की रेखा <i>z</i> अक्ष है, <b>u</b> = <b>k</b>। कब्ज़े के बिंदु के परितः पूरा आघूर्ण <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m है, पर दरवाज़े को केवल उसका <i>z</i> भाग घुमाता है:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>यह धक्के का <i>F</i><sub>y</sub> भाग है, जो दरवाज़े के आर-पार है, गुणा कब्ज़ों से हैंडल की दूरी 0.9 m। <i>F</i><sub>x</sub> सीधे कब्ज़े की रेखा की ओर है और <i>F</i><sub>z</sub> उसके समांतर है: कोई भी दरवाज़े को नहीं घुमा सकता। <b>r</b> × <b>F</b> के बाकी दो भाग केवल कब्ज़ों पर भार डालते हैं।</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "दरवाज़े पर धक्का और कब्ज़ों के परितः उसका आघूर्ण",
  },
  {
    kicker: '3.4', title: "बलयुग्म", sub: "शुद्ध घुमाने वाला प्रभाव",
    body: `
      <p class="lede"><b>बलयुग्म</b> समान परिमाण, विपरीत दिशा और समांतर रेखाओं वाले दो बल हैं, जो <i>d</i> दूरी पर हैं। वे जुड़कर शून्य बल देते हैं, इसलिए बलयुग्म पिंड को आगे नहीं धकेल सकता; वह केवल उसे घुमा सकता है।</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>दो हाथ ${M.CPL.D} m चौड़े स्टीयरिंग व्हील पर प्रत्येक ${M.CPL.F} N से, विपरीत दिशाओं में धकेलते हैं: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m।</p>
      <p>किसी भी बिंदु के परितः आघूर्ण लें और उत्तर वही रहता है: बलयुग्म का आघूर्ण इस पर निर्भर नहीं करता कि आप उसे कहाँ नापते हैं। यह एक <b>मुक्त सदिश</b> है। आकृति में हाथ पूरे घेरे में घूम जाते हैं, और आघूर्ण कभी नहीं बदलता।</p>
      <p>इसीलिए बलयुग्म को पिंड पर कहीं भी ले जाया जा सकता है बिना उसका प्रभाव बदले, जिसका अगला पृष्ठ उपयोग करता है।</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "स्टीयरिंग व्हील पर दो हाथ: एक बलयुग्म",
  },
  {
    kicker: '3.5', title: "तुल्य निकाय", sub: "कई बल, एक परिणामी",
    body: `
      <p class="lede">किसी पिंड पर लगे बलों का कोई भी समूह एक बिंदु O पर एक बल <b>F</b><sub>R</sub> और एक बलयुग्म <b>M</b><sub>O</sub> से बदला जा सकता है, बिना उस प्रभाव को बदले जो पिंड महसूस करता है:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "O के परितः आघूर्ण"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>योग</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>अतः <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN नीचे की ओर) और <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (दक्षिणावर्त)।</p>
      <p>समांतर बलों के लिए बलयुग्म हटाया जा सकता है: <b>F</b><sub>R</sub> को बीम के अनुदिश तब तक खिसकाएँ जब तक O के परितः उसका अपना आघूर्ण <i>M</i><sub>O</sub> के बराबर न हो जाए। यह O से <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m पर होता है। वहाँ ${f(-EQ.FR, 0)} kN का एक बल ठीक वही करता है जो तीनों भार करते हैं।</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "तीन भार जो एक बल में समेटे गए",
  },
  {
    kicker: '3.6', title: "वितरित भार", sub: "क्षेत्रफल और केंद्रक",
    body: `
      <p class="lede">छत पर बर्फ, बाँध पर पानी, फर्श का अपना भार: बीम के अनुदिश फैले भार, जिन्हें kN/m में तीव्रता <i>w</i>(<i>x</i>) से बताया जाता है।</p>
      <p>उनका परिणामी कुल भार है, भार वक्र के नीचे का <b>क्षेत्रफल</b>, और वह उस क्षेत्रफल के <b>केंद्रक</b> से होकर लगता है:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>यह भार ${DL.L} m की बीम पर शून्य से <i>w</i><sub>0</sub> = ${DL.w0} kN/m तक बढ़ता है: एक त्रिभुज। उसका क्षेत्रफल ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN है, और त्रिभुज का केंद्रक उसके ऊँचे सिरे की ओर दो-तिहाई दूरी पर, ${f(DL.xbar, 0)} m पर होता है।</p>
      <p>आधार प्रतिक्रियाएँ निकालने के लिए बस वही एक ${f(DL.F)} kN का बल चाहिए। (बीम के भीतर क्या होता है, इसके लिए अध्याय 6 भार को फैला हुआ ही रखता है।)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "त्रिकोणीय भार और उसका परिणामी",
  },
];

export const PLATES = {
  wrench: { text: "आघूर्ण भुजा बल की क्रिया रेखा से समकोण पर नापी जाती है। बल के हैंडल की ओर घूमने पर भुजा और आघूर्ण घटते हैं।",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["हैंडल से कोण", `${f(w.th, 0)}°`], ["भुजा <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "बल और उसके दो घटक। हर घटक की आघूर्ण भुजा A का एक सीधा-सादा निर्देशांक है।",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "आघूर्ण सदिश r और F दोनों से समकोण पर है, उस अक्ष के अनुदिश जिसके परितः बल पाइप को घुमाता।",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "धक्के का केवल वही भाग, जो दरवाज़े के आर-पार है और कब्ज़े की रेखा से दूरी पर है, दरवाज़े को घुमाता है।",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["कब्ज़े की रेखा के परितः", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "समान और विपरीत बल, समांतर रेखाओं पर। हाथ कहीं भी हों, आघूर्ण F गुणा उनके बीच की दूरी है।",
    facts: () => [["प्रत्येक हाथ", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "तीन भार, एक परिणामी: वही कुल बल और O के परितः वही आघूर्ण।",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN नीचे की ओर`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["पर लगता है", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "बीम के अनुदिश फैला भार। उसका परिणामी उसके नीचे का क्षेत्रफल है, जो क्षेत्रफल के केंद्रक से होकर लगता है।",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
