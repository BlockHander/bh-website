// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कार्य और ऊर्जा", sub: "दूरी पर बल क्या करता है",
    body: `
      <p class="lede">ΣF = <i>ma</i> किसी क्षण पर त्वरण देता है। अक्सर प्रश्न केवल यह होता है कि कुछ कहीं पहुँचने पर कितनी तेज़ होगा: पहाड़ी के नीचे, स्प्रिंग के धक्के के अंत में। पथ के अनुदिश न्यूटन के नियम का समाकलन सीधे यह बता देता है, समय के बिना।</p>
      <p>नियम के स्पर्शीय भाग को ${tex.inline(String.raw`F_t = m v\,dv/ds`)} लिखें और स्थिति 1 से स्थिति 2 तक समाकलन करें:</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>बायाँ पक्ष बलों द्वारा किया गया <b>कार्य</b> है; दायाँ पक्ष <b>गतिज ऊर्जा</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)} में परिवर्तन है। दोनों अदिश हैं, जूल में मापे जाते हैं (1 J = 1 N·m), इसलिए दिशाओं को घटकों में तोड़ना नहीं पड़ता।</p>
      <p>${M.PEN.L} m लंबा ${M.PEN.m} kg का लोलक ${M.PEN.deg}° से छोड़ा जाता है। नीचे आते समय गुरुत्व ${g(M.PEN_E, 2)} J कार्य करता है, इसलिए सबसे नीचे ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}, चाप का आकार चाहे जो हो। फिर ऊपर जाते समय वह वही कार्य लौटा देता है। पट्टियाँ दिखाती हैं कि ऊर्जा गतिज और स्थितिज के बीच आती-जाती है जबकि उनका योग स्थिर रहता है।</p>`,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "T और V का आपस में बदलना",
  },
  {
    kicker: '3.1', title: "बल का कार्य", sub: "बल गुणा दूरी, गति की दिशा में",
    body: `
      <p class="lede">बल <b>F</b> कार्य ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)} करता है जब उसका प्रयोग बिंदु चलता है। बल का केवल गति के अनुदिश भाग गिना जाता है: गति के समकोण पर लगा बल, जैसे किसी सतह पर फिसलते पिंड पर अभिलंब बल, कोई कार्य नहीं करता।</p>
      <ul>
        <li><b>नियत बल</b>, सरल रेखीय गति Δ<i>s</i> से कोण θ पर: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}। ${M.CF.deg}° पर ${M.CF.F} N का खिंचाव ${M.CF.d} m में ${g(M.U_CF, 1)} J कार्य करता है।</li>
        <li><b>भार</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}, ऊपर जाते समय ऋणात्मक, नीचे आते समय धनात्मक, पथ चाहे जो हो।</li>
        <li><b>स्प्रिंग</b>, कठोरता <i>k</i> की, अपनी मुक्त लंबाई से खिंचाव <i>s</i> के साथ: उससे जुड़े पिंड पर ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)}।</li>
        <li><b>गतिज घर्षण</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, सदैव ऋणात्मक, और यह पथ की लंबाई पर निर्भर करता है।</li>
      </ul>
      <p>बल बनाम स्थिति के आलेख पर, कार्य वक्र के नीचे का क्षेत्रफल है। स्प्रिंग का बल <i>ks</i> सरल रेखा है, इसलिए दो खिंचावों के बीच का कार्य एक समलंब है। ${M.SPR.k} N/m के स्प्रिंग के विरुद्ध गुटके को ${M.SPR.s1} m से ${M.SPR.s2} m तक खींचने पर, स्प्रिंग करता है</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>गुटके पर। यह ऋणात्मक है क्योंकि गुटके के बाहर जाते समय स्प्रिंग पीछे खींचता है; उसे वापस आने देने पर स्प्रिंग +${g(-M.U_SPR)} J कार्य करता है। कार्य ½<i>k</i>(Δ<i>s</i>)² नहीं है, जो केवल ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J देता: स्प्रिंग पहले से खिंचा हुआ था।</p>`,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "कार्य F के नीचे का क्षेत्रफल है",
  },
  {
    kicker: '3.2', title: "कार्य-ऊर्जा सिद्धांत", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">किसी कण पर हर बल के कार्य को जोड़ने से उसकी गतिज ऊर्जा में परिवर्तन मिलता है:</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>मुक्त पिंड आरेख खींचें, तय करें कि कौन-से बल कार्य करते हैं, पथ के अनुदिश उनके कार्य जोड़ें, और चाल निकल आती है। जो बल कोई कार्य नहीं करते (यहाँ अभिलंब बल, कीलक की अभिक्रिया) वे कभी समीकरण में नहीं आते।</p>
      <p>अध्याय 2 का आनत तल फिर से: ${M.RAMP.m} kg का क्रेट ${M.RAMP.deg}° की ढलान पर μ<sub>k</sub> = ${M.RAMP.mu} के साथ छोड़ा गया, ${M.RAMP.d} m के बाद।</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>इसलिए ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}, वही उत्तर जो ΣF = <i>ma</i> ने दिया था, त्वरण या समय निकाले बिना। क्रेट के फिसलते समय पट्टियाँ इसका लेखा रखती हैं: भार का कार्य (धनात्मक), घर्षण का (ऋणात्मक, उसके परिमाण के रूप में दिखाया गया) और उनसे बची गतिज ऊर्जा।</p>
      <p>यह सिद्धांत कणों के निकाय पर भी लागू होता है, यदि आंतरिक बलों का कार्य गिना जाए। कसी हुई अविस्तारी डोरी से जुड़े पिंडों के लिए ये आंतरिक कार्य जोड़ों में एक-दूसरे को काट देते हैं।</p>`,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "कार्य का हिसाब",
  },
  {
    kicker: '3.3', title: "शक्ति और दक्षता", sub: "कार्य कितनी तेज़ी से होता है",
    body: `
      <p class="lede"><b>शक्ति</b> कार्य करने की दर है। गतिमान कण पर लगे बल के लिए,</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>वाट में मापी जाती है (1 W = 1 J/s)। मशीन को उसके कार्य से नहीं, उसके दे सकने वाली शक्ति से आँका जाता है: वही उठान धीरे करने पर छोटी मोटर चाहिए।</p>
      <p>एक उत्तोलक ${M.HOIST.m} kg को ${M.HOIST.v} m/s की नियत चाल से उठाता है। नियत चाल पर केबल का तनाव भार के बराबर होता है, इसलिए भार को दी गई शक्ति है</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>कोई मशीन जितना लेती है उतना सब नहीं देती; घर्षण और विद्युत हानियाँ कुछ भाग को ऊष्मा बना देती हैं। <b>दक्षता</b> ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)} है। ${g(M.HOIST.eff * 100)}% दक्षता वाली मोटर के लिए, ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}, और ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW नष्ट होता है।</p>
      <p>यही सूत्र कार के इंजन का आकार तय करता है: ${M.CAR.F} N के अपकर्ष और लोटन प्रतिरोध के विरुद्ध ${M.CAR.v} m/s पर, पहियों पर चलाने के लिए ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)} चाहिए, लगभग 20 अश्वशक्ति। चूँकि अपकर्ष <i>v</i>² की तरह बढ़ता है, चलाने की शक्ति <i>v</i>³ की तरह बढ़ती है।</p>`,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "शक्ति निवेश, शक्ति निर्गम",
  },
  {
    kicker: '3.4', title: "संरक्षी बल", sub: "कार्य जो केवल सिरों पर निर्भर है",
    body: `
      <p class="lede">दो बिंदुओं के बीच गुरुत्व का कार्य −<i>W</i>Δ<i>y</i> है, पथ चाहे जो हो; स्प्रिंग का कार्य भी ऐसा ही है, −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²)। ऐसे बल <b>संरक्षी</b> हैं, और हर एक की एक <b>स्थितिज ऊर्जा</b> <i>V</i> होती है, ताकि उसका कार्य ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)} हो:</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>बल स्थितिज की ढाल है, ढलान के नीचे की ओर: ${tex.inline(String.raw`\mathbf F = -\nabla V`)}। घर्षण और अपकर्ष संरक्षी नहीं हैं: उनका कार्य इस पर निर्भर है कि पिंड कितनी दूर जाता है, और वे हमेशा ऊर्जा निकाल लेते हैं।</p>
      <p>दो घर्षणरहित ट्रैक ${M.DROP.h} m ऊँचे A को नीचे ${M.DROP.w} m दूर B से जोड़ते हैं। गुरुत्व दोनों पर समान कार्य करता है, इसलिए गेंद B पर दोनों तरह से समान चाल से पहुँचती है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>पर एक ही समय में नहीं। सीधा ट्रैक ${g(M.LINE.T, 2)} s लेता है; वक्र ट्रैक, जो पहले तीखा गिरता है और जल्दी चाल पकड़ता है, ${g(M.CYC.T, 2)} s लेता है। इसका आकार चक्रज है, दो बिंदुओं के बीच सबसे तेज़ पथ (ब्रैकिस्टोक्रोन)। ऊर्जा चाल देती है; समय केवल गति के समीकरण देते हैं।</p>`,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "समान गिरावट, समान चाल, अलग समय",
  },
  {
    kicker: '3.5', title: "ऊर्जा संरक्षण", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">जब कार्य करने वाला हर बल संरक्षी हो, तो उसके कार्य को स्थितिज ऊर्जा के रूप में दूसरी ओर ले जाया जा सकता है, और जो बचता है वह एक संरक्षण नियम है:</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p>एक प्रक्षेपक स्प्रिंग, <i>k</i> = ${M.LAU.k} N/m, ${M.LAU.m} kg के गुटके के विरुद्ध ${M.LAU.x} m दबाया जाता है और ऊपर की ओर मुड़ते चिकने ट्रैक पर छोड़ा जाता है। सब कुछ स्प्रिंग ऊर्जा के रूप में शुरू होता है:</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>यह स्प्रिंग से ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)} पर निकलता है। ट्रैक पर ${M.LAU_Y} m ऊपर, ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J गुरुत्वीय है, इसलिए</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>यह तब तक चढ़ता है जब तक पूरी ${g(M.LAU_E)} J गुरुत्वीय न हो जाए, ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)} पर, फिर वापस फिसलता है और स्प्रिंग को उतना ही दबाता है जितना शुरू में था। ट्रैक का आकार यात्रा का समय बदलता है, पर गुटका कितना ऊँचा जाता है यह नहीं।</p>
      <p>घर्षण के साथ, इसे ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)} लिखें, जहाँ असंरक्षी कार्य <i>U</i><sub>nc</sub> ऋणात्मक है: वह ऊर्जा जो ऊष्मा बन जाती है।</p>`,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "स्प्रिंग, गुरुत्व, गति: एक कुल",
  },
  {
    kicker: '3.6', title: "ऊर्जा और बल साथ-साथ: लूप", sub: "कितनी ऊँचाई से शुरू करें",
    body: `
      <p class="lede">ऊर्जा हर बिंदु पर चाल देती है; फिर अभिलंब दिशा का समीकरण वह बल देता है जो ट्रैक को देना होगा। साथ मिलकर वे एक उत्कृष्ट प्रश्न का उत्तर देते हैं: लूप पार करने के लिए गेंद को किस ऊँचाई से शुरू करना होगा?</p>
      <p><i>R</i> त्रिज्या के लूप के शीर्ष पर, ट्रैक <i>N</i> से नीचे धकेलता है और गुरुत्व <i>mg</i> से नीचे खींचता है; साथ मिलकर उन्हें <i>mv</i>²/<i>R</i> देना होगा। ट्रैक केवल धकेल सकता है, इसलिए <i>N</i> ≥ 0, और गेंद की सबसे धीमी संभव चाल है</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p><i>R</i> = ${M.LOOP.R} m के लिए। छोड़ने (विराम, ऊँचाई <i>h</i>) से शीर्ष (ऊँचाई 2<i>R</i>) तक ऊर्जा:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>इससे कम होने पर गेंद शीर्ष से पहले ट्रैक छोड़ देती है। सबसे नीचे वह ${g(M.V_BOT, 2)} m/s पर है, और ट्रैक को ऊपर की ओर धकेलना होगा</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>गेंद के भार का छह गुना, किसी भी लूप और किसी भी गेंद के लिए। (असली गेंद लोटती भी है, और उसकी कुछ ऊर्जा घूर्णन में जाती है; अध्याय 6 उसे वापस जोड़ता है।)</p>`,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "लूप को बस पार करना",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `${M.PEN.L} m की डोरी पर ${M.PEN.m} kg का गोलक, ${M.PEN.deg}° से झूलता हुआ।`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "गोलक का वेग, उसकी चाप के अनुदिश।", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "गतिज ऊर्जा T, स्थितिज ऊर्जा V (सबसे नीचे शून्य), और उनका योग।", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `${M.SPR.k} N/m कठोरता का स्प्रिंग। इसका बल ks है, मुक्त लंबाई की ओर वापस।`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "गुटका, चिकने फर्श पर बाहर खींचा और वापस छोड़ा गया।", facts: () => [] },
  wLine: { text: "बल बनाम खिंचाव: F = ks।", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "s₁ से वर्तमान खिंचाव तक रेखा के नीचे का क्षेत्रफल: अब तक स्प्रिंग के विरुद्ध किया गया कार्य।", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "क्रेट, उसका भार, अभिलंब बल (कोई कार्य नहीं) और घर्षण।", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "भार का कार्य (+), घर्षण का कार्य (−, परिमाण के रूप में दिखाया गया), और उनसे बची गतिज ऊर्जा।", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "मोटर एक ड्रम घुमाती है जो केबल को लपेटता है।", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg नियत चाल से ऊपर उठता हुआ: तनाव भार के बराबर है।`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "निवेश शक्ति, भार को दी गई शक्ति, और ऊष्मा के रूप में नष्ट अंतर।", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "A से B तक सीधा घर्षणरहित ट्रैक।", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "A से B तक चक्रज: पहले तीखा, इसलिए जल्दी चाल पकड़ता है।", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `किसी भी घर्षणरहित ट्रैक पर ${M.DROP.h} m की गिरावट सबसे नीचे √(2gh) देती है।`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "चिकना ट्रैक: सपाट, फिर y = (x − 2.5)²/2.5 के रूप में ऊपर मुड़ता हुआ।", facts: () => [["शीर्ष तक पहुँचा", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `${M.LAU.k} N/m का स्प्रिंग, ${M.LAU.x} m दबाया हुआ।`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `${M.LAU.m} kg का गुटका।`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "स्प्रिंग ऊर्जा, गुरुत्वीय ऊर्जा और गतिज ऊर्जा। वे हमेशा जुड़कर उसी 40 J के बराबर होती हैं।", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `${M.LOOP.R} m त्रिज्या के लूप में जाता आनत तल।`, facts: () => [["न्यूनतम आरंभिक ऊँचाई", `${M.H_MIN} m`]] },
  pBall: { text: "ठीक 2.5R से विरामावस्था से छोड़ी गई गेंद।", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "लूप पर: ट्रैक का धक्का और भार। शीर्ष पर धक्का शून्य है; सबसे नीचे यह 6mg है।", facts: () => [["शीर्ष पर v", `${g(M.V_TOP, 2)} m/s`], ["सबसे नीचे N", `${g(M.N_BOT, 1)} N (1 kg के लिए)`]] },
  pBars: { text: "रास्ते में गुरुत्वीय और गतिज ऊर्जा।", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
