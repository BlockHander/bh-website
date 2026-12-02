// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const [SP, DI, HO] = M.SHAPES;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "दृढ़ पिंड की समतलीय बलगतिकी", sub: "बल, आघूर्ण और उनसे उत्पन्न गति",
    body: `
      <p class="lede">एक ठोस गोले, एक ठोस चकती और एक छल्ले को ढलान की चोटी से साथ-साथ छोड़ें। उनके द्रव्यमान और आकार जो भी हों, वे हर बार नीचे एक ही क्रम में पहुँचते हैं: पहले गोला, फिर चकती, फिर छल्ला।</p>
      <p>अध्याय 2 कहता कि तीनों <i>g</i> sin θ से त्वरित होते हैं। यह बिना घर्षण के फिसलते गुटके के लिए सही है, पर लोटते पिंड को घुमाना भी पड़ता है, और यह कितना कठिन है यह इस पर निर्भर है कि उसका द्रव्यमान कहाँ है। <b>द्रव्यमान जड़त्व आघूर्ण</b> <i>I</i> इसे मापता है: छल्ले का सारा द्रव्यमान किनारे पर है, इसलिए समान द्रव्यमान और त्रिज्या के लिए उसे घुमाना सबसे कठिन है।</p>
      <p>यह अध्याय ΣF = <i>ma</i> में एक आघूर्ण समीकरण जोड़ता है। ${M.RACE.deg}° और ${M.RACE.L} m की ढलान के लिए, ${tex.inline(String.raw`I = k\,mr^2`)} वाला पिंड ${tex.inline(String.raw`a = \dfrac{g\sin\theta}{1 + k}`)} के साथ नीचे लोटता है (पृष्ठ 6.4 बताता है क्यों)। त्वरण और नीचे पहुँचने के समय:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{sphere, } k = \tfrac25&: \ ${n(SP.a, 2)}\text{ m/s}^2,\ ${n(SP.t, 2)}\text{ s} \\ \text{disk, } k = \tfrac12&: \ ${n(DI.a, 2)}\text{ m/s}^2,\ ${n(DI.t, 2)}\text{ s} \\ \text{hoop, } k = 1&: \ ${n(HO.a, 2)}\text{ m/s}^2,\ ${n(HO.t, 2)}\text{ s} \end{aligned}`)}</div>
      <p>द्रव्यमान और त्रिज्या कट जाते हैं; केवल आकार मायने रखता है। बिना घर्षण के फिसलता गुटका तीनों को हरा देता, ${n(M.T_SLIDE, 2)} s में।</p>`,
    cam: cam('open', 21, { az: -3, el: 4 }), lit: 'oHoop', look: {}, scene: 'open',
    fig: "छल्ला हमेशा हारता है",
  },
  {
    kicker: '6.1', title: "द्रव्यमान जड़त्व आघूर्ण", sub: "द्रव्यमान घूमने का कितना विरोध करता है",
    body: `
      <p class="lede">घूर्णन के लिए, जड़त्व आघूर्ण वही भूमिका निभाता है जो रेखा में गति के लिए द्रव्यमान निभाता है। द्रव्यमान का हर छोटा टुकड़ा अक्ष से अपनी दूरी के वर्ग से गिना जाता है:</p>
      <div class="eq">${tex(String.raw`I = \int r^2\,dm`)}</div>
      <p>जिसे kg·m² में मापा जाता है। कुछ जो बार-बार आते हैं, हर एक द्रव्यमान केंद्र G से गुज़रने वाले अक्ष के परितः: पतली छड़, ${tex.inline(String.raw`\tfrac1{12}mL^2`)}; ठोस चकती या बेलन, ${tex.inline(String.raw`\tfrac12 mr^2`)}; छल्ला या पतला वलय, ${tex.inline(String.raw`mr^2`)}; ठोस गोला, ${tex.inline(String.raw`\tfrac25 mr^2`)}।</p>
      <p>G से <i>d</i> दूरी पर किसी भी समांतर अक्ष के परितः, <b>समांतर-अक्ष प्रमेय</b> देता है</p>
      <div class="eq">${tex(String.raw`I = I_G + md^2`)}</div>
      <p>${M.ROD.m} kg की, ${M.ROD.L} m लंबी छड़ का मान ${tex.inline(String.raw`I_G = \tfrac1{12}(${M.ROD.m})(${M.ROD.L})^2 = ${n(M.I_G, 2)}\text{ kg}\cdot\text{m}^2`)} है। उसके सिरे के परितः, ${tex.inline(String.raw`I_O = ${n(M.I_G, 2)} + ${M.ROD.m}(${M.ROD.L / 2})^2 = ${n(M.I_END, 2)}\text{ kg}\cdot\text{m}^2`)}, चार गुना। वही ${M.TORQUE} N·m का आघूर्ण पहली को ${g(M.AL_G)} rad/s² से और दूसरी को केवल ${g(M.AL_END)} rad/s² से घुमाता है: आकृति में, मध्य के परितः घूमती छड़ चार चक्कर लगाती है जबकि दूसरी एक।</p>`,
    cam: cam('inertia', 20, { el: 4 }), lit: 'iMoment', look: {}, scene: 'inertia',
    fig: "वही आघूर्ण, एक चौथाई घूर्णन",
  },
  {
    kicker: '6.2', title: "स्थानांतरण", sub: "बिना घूमे चलना",
    body: `
      <p class="lede">समतलीय गति में दृढ़ पिंड तीन समीकरणों का पालन करता है: दो उसके द्रव्यमान केंद्र के लिए और एक उसके घूर्णन के लिए,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_x = m(a_G)_x \\ \sum F_y = m(a_G)_y \\ \sum M_G = I_G\,\alpha \end{gathered}`)}</div>
      <p>जब वह केवल स्थानांतरित होता है, α = 0, इसलिए G के परितः आघूर्ण संतुलित होने चाहिए। वही एक शर्त तय करती है कि भार आधारों के बीच कैसे बँटता है।</p>
      <p>${M.CAB.m} kg की अलमारी, ${M.CAB.w} m चौड़ी और ${M.CAB.h} m ऊँची, जिसका G बीच में है, एक ट्रक पर सवार है जो ${M.CAB.a} m/s² से तेज़ हो रहा है। पायों पर घर्षण को उसे फर्श के स्तर पर, G से ${M.CAB.h / 2} m नीचे, आगे की ओर ${tex.inline(String.raw`ma = ${M.F_CAB}\text{ N}`)} देना होगा। ${tex.inline(String.raw`N_r + N_f = mg`)} और G के परितः आघूर्णों के साथ,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (N_r - N_f)\,\tfrac{${M.CAB.w}}{2} = ${M.F_CAB}\,(${M.CAB.h / 2}) \\ N_r = ${n(M.N_REAR, 2)}\text{ N}, \quad N_f = ${n(M.N_FRONT, 2)}\text{ N} \end{gathered}`)}</div>
      <p>पिछला पाया अगले से लगभग चार गुना भार उठाता है। ${tex.inline(String.raw`a = g\,w/h = ${n(M.A_TIP, 2)}\text{ m/s}^2`)} पर अगले पाये का धक्का शून्य हो जाता है और अलमारी पीछे की ओर गिर जाती है, बशर्ते घर्षण (2 m/s² पर μ, ${n(M.MU_MIN, 3)} से ऊपर) उसे पहले फिसलने से रोके रखे।</p>`,
    cam: cam('tip', 20, { az: 2, el: 4 }), lit: 'tFeet', look: {}, scene: 'tip',
    fig: "पिछला पाया भार उठाता है",
  },
  {
    kicker: '6.3', title: "स्थिर अक्ष के परितः घूर्णन", sub: "कीलक के परितः घूमना",
    body: `
      <p class="lede">स्थिर कीलक O के परितः घूमते पिंड का द्रव्यमान केंद्र एक वृत्त पर होता है, इसलिए ${tex.inline(String.raw`(a_G)_t = \alpha r_G`)} और ${tex.inline(String.raw`(a_G)_n = \omega^2 r_G`)}। कीलक के परितः आघूर्ण लेने से उसका अज्ञात धक्का समीकरण से बाहर रहता है:</p>
      <div class="eq">${tex(String.raw`\sum M_O = I_O\,\alpha`)}</div>
      <p>पृष्ठ 6.1 की छड़ एक सिरे पर कीलित है और क्षैतिज स्थिति से छोड़ी जाती है। छोड़ने के क्षण ω = 0 है, और उसका भार कीलक से ${M.ROD.L / 2} m पर लगता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac13 mL^2\,\alpha \\ \alpha = \frac{3g}{2L} = ${n(M.AL0, 2)}\text{ rad/s}^2 \end{gathered}`)}</div>
      <p>तो G ${tex.inline(String.raw`\alpha L/2 = ${n(M.AG0, 2)}\text{ m/s}^2`)} से नीचे चलना शुरू करता है, जो <i>g</i> से कम है: कीलक अब भी छड़ को ऊपर थामे है, ${tex.inline(String.raw`mg - ma_G = ${n(M.A_T0, 2)}\text{ N}`)} के साथ, जो उसके भार का एक चौथाई है। (मुक्त सिरा 1.5<i>g</i> से नीचे चलना शुरू करता है, गिराई गई गेंद से तेज़।)</p>
      <p>झूलते समय, वही दो समीकरण क्षैतिज के नीचे हर कोण θ पर कीलक का धक्का देते हैं: छड़ के लंबवत ${tex.inline(String.raw`\tfrac14 mg\cos\theta`)} और उसके अनुदिश, कीलक की ओर, ${tex.inline(String.raw`\tfrac52 mg\sin\theta`)}।</p>`,
    cam: cam('pinned', 17, { dx: -1.4, el: 4 }), lit: 'pPin', look: {}, scene: 'pinned',
    fig: "कीलक एक चौथाई भार थामता है",
  },
  {
    kicker: '6.4', title: "सामान्य समतलीय गति", sub: "लोटनी, और जब यह फिसलती है",
    body: `
      <p class="lede">जो पिंड एक साथ चलता और घूमता है उसे तीनों समीकरण चाहिए, साथ में a<sub>G</sub> और α के बीच एक शुद्धगतिकीय संबंध। बिना फिसले लोटने के लिए वह संबंध ${tex.inline(String.raw`a_G = \alpha r`)} है।</p>
      <p>${M.DK.r} m त्रिज्या की ${M.DK.m} kg की चकती ${M.DK.deg}° की ढलान पर विरामावस्था से लोटती है। ढलान के अनुदिश, और G के परितः आघूर्ण (केवल घर्षण <i>F</i> का आघूर्ण है):</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\sin\theta - F = m a_G \\ F r = \tfrac12 m r^2\,\alpha \\ a_G = \tfrac23 g\sin\theta = ${n(M.A_DK, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>α = ${n(M.AL_DK, 1)} rad/s² के साथ, घर्षण ढलान के ऊपर ${tex.inline(String.raw`F = \tfrac13 mg\sin\theta = ${n(M.F_DK, 2)}\text{ N}`)} और ${tex.inline(String.raw`N = mg\cos\theta = ${n(M.N_DK, 2)}\text{ N}`)}। यहाँ घर्षण कोई कार्य नहीं करता (संपर्क बिंदु फिसलता नहीं), पर उसके बिना चकती बिल्कुल घूम ही नहीं सकती।</p>
      <p>उत्तर तभी सही है जब फर्श वह घर्षण दे सके: ${tex.inline(String.raw`F \le \mu_s N`)}, इसलिए μ<sub>s</sub> कम से कम ${tex.inline(String.raw`\tfrac13\tan\theta = ${n(M.MU_DK, 3)}`)} होना चाहिए। अधिक चिकनी ढलान पर वह घूमते हुए फिसलती है। तब <i>F</i> = μ<sub>k</sub><i>N</i> और लोटन वाला संबंध लागू नहीं रहता: μ<sub>k</sub> = ${M.MU_SL} के साथ, ${tex.inline(String.raw`a_G = ${n(M.A_SL, 2)}\text{ m/s}^2`)} पर α केवल ${n(M.AL_SL, 2)} rad/s² है।</p>`,
    cam: cam('incline', 19, { az: -2, el: 4 }), lit: 'dFric', look: {}, scene: 'incline',
    fig: "घर्षण इसे घुमाता है",
  },
  {
    kicker: '6.5', title: "कार्य और ऊर्जा", sub: "गति और घूर्णन में ऊर्जा",
    body: `
      <p class="lede">दृढ़ पिंड की गतिज ऊर्जा का एक भाग उसके केंद्र की गति से और एक भाग उसके घूर्णन से होता है:</p>
      <div class="eq">${tex(String.raw`T = \tfrac12 m v_G^2 + \tfrac12 I_G\,\omega^2`)}</div>
      <p>स्थिर कीलक O के परितः घूर्णन के लिए, दोनों मिलकर ${tex.inline(String.raw`T = \tfrac12 I_O\,\omega^2`)} बन जाते हैं। इसके साथ, अध्याय 3 का ${tex.inline(String.raw`T_1 + V_1 = T_2 + V_2`)} पिंडों के लिए वैसे ही काम करता है जैसे कणों के लिए करता था, और चाल निकालने का यह आमतौर पर सबसे तेज़ तरीका है।</p>
      <p>फिर से कीलित छड़, क्षैतिज से ऊर्ध्वाधर तक नीचे झूलती हुई। G ${M.ROD.L / 2} m नीचे गिरता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg\,\tfrac{L}{2} = \tfrac12\left(\tfrac13 mL^2\right)\omega^2 \\ \omega = \sqrt{\frac{3g}{L}} = ${n(M.W_BOT, 2)}\text{ rad/s} \end{gathered}`)}</div>
      <p>सबसे नीचे की ${n(M.T_BOT, 2)} J गतिज ऊर्जा छोड़ी गई पूरी स्थितिज ऊर्जा है। अब कीलक का धक्का ΣF = <i>ma</i><sub>G</sub> से निकल सकता है: G कीलक की ओर ${tex.inline(String.raw`\omega^2 L/2`)} के साथ वृत्त पर चलता है, इसलिए कीलक ${tex.inline(String.raw`mg + m\omega^2 L/2 = ${n(M.A_BOT, 2)}\text{ N}`)} से ऊपर खींचती है, भार का ढाई गुना। कीलक पर घर्षण न होने पर, छड़ दूसरी क्षैतिज स्थिति तक पूरी झूलती है और वापस आती है, हमेशा के लिए।</p>`,
    cam: cam('pinned', 21, { dx: 0.6, el: 4 }), lit: 'pBars', look: {}, scene: 'pinned',
    fig: "T और V आपस में बदलते हैं, कुल स्थिर रहता है",
  },
  {
    kicker: '6.6', title: "आवेग और संवेग", sub: "कीलक के परितः कोणीय संवेग",
    body: `
      <p class="lede">दृढ़ पिंड के लिए, रैखिक संवेग ${tex.inline(String.raw`m\mathbf v_G`)} है और G के परितः कोणीय संवेग ${tex.inline(String.raw`I_G\,\omega`)} है। स्थिर कीलक O के परितः यह ${tex.inline(String.raw`I_O\,\omega`)} है। आवेग इन्हें वैसे ही बदलते हैं जैसे अध्याय 4 में:</p>
      <div class="eq">${tex(String.raw`I_O\,\omega_1 + \sum\int M_O\,dt = I_O\,\omega_2`)}</div>
      <p>अचानक चोट में कीलक का आवेग अज्ञात होता है, पर उसका कीलक के परितः कोई आघूर्ण नहीं होता। इसलिए संघट्ट के दौरान कीलक के परितः कोणीय संवेग संरक्षित रहता है, भले ही रैखिक संवेग नहीं।</p>
      <p>${M.HIT.v} m/s से चलती ${M.HIT.m} kg की गेंद लटकी हुई छड़ के सिरे से टकराकर चिपक जाती है। कीलक के परितः:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.HIT.m}(${M.HIT.v})(${M.ROD.L}) = \left(${n(M.I_END, 2)} + ${M.HIT.m}(${M.ROD.L})^2\right)\omega \\ \omega = \frac{${n(M.H_HIT, 2)}}{${n(M.I_HIT, 3)}} = ${n(M.W_HIT, 3)}\text{ rad/s} \end{gathered}`)}</div>
      <p>बाद की ऊर्जा इसे ${n(M.PHI_HIT * 180 / Math.PI, 1)}° तक ऊपर ले जाती है। चोट के दौरान कीलक ने प्रहार के अनुदिश ${n(M.J_PIN, 2)} N·s का आवेग दिया। इसके बजाय कीलक से ${tex.inline(String.raw`\tfrac23 L = ${M.X_PERC}\text{ m}`)} नीचे प्रहार करें, <b>आघात केंद्र</b> पर, तो कीलक को कुछ महसूस नहीं होता: बल्ले या हथौड़े के हत्थे का सर्वोत्तम बिंदु।</p>`,
    cam: cam('strike', 19, { el: 4 }), lit: 'sSwing', look: {}, scene: 'strike',
    fig: "कीलक के परितः संरक्षित",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pin = s => M.pinTh(P('pinned', s));

export const PLATES = {
  oSphere: { text: "ठोस गोला: इसका द्रव्यमान केंद्र से दूर सबसे कम है।", facts: () => [['a', `${g(SP.a, 3)} m/s²`], ['time', `${g(SP.t, 2)} s`]] },
  oDisk: { text: "एक ठोस चकती।", facts: () => [['a', `${g(DI.a, 3)} m/s²`], ['time', `${g(DI.t, 2)} s`]] },
  oHoop: { text: "छल्ला: इसका पूरा द्रव्यमान किनारे पर है, इसलिए इसकी सबसे अधिक ऊर्जा घूर्णन में जाती है।", facts: () => [['a', `${g(HO.a, 3)} m/s²`], ['time', `${g(HO.t, 2)} s`]] },
  oFinish: { text: `${M.RACE.deg}° की ढलान पर ${M.RACE.L} m नीचे।`, facts: s => [['t', `${g(M.raceT(P('open', s)), 2)} s`]] },
  iMid: { text: "अपने मध्य के परितः घूमती छड़।", facts: s => [['α', `${g(M.AL_G)} rad/s²`], ['ω', `${g(M.inW(M.AL_G, P('inertia', s)), 2)} rad/s`]] },
  iEnd: { text: "वही छड़ अपने सिरे के परितः घूमती हुई: I = I_G + m(L/2)²।", facts: s => [['α', `${g(M.AL_END)} rad/s²`], ['ω', `${g(M.inW(M.AL_END, P('inertia', s)), 2)} rad/s`]] },
  iMoment: { text: "हर छड़ पर वही आघूर्ण, फिर दोनों को विराम में लाने के लिए उलटा।", facts: () => [['M', `${M.TORQUE} N·m`]] },
  tTruck: { text: "ट्रक का फर्श, तेज़ होता हुआ। सड़क पीछे की ओर और तेज़, और तेज़ सरकती है।", facts: s => [['a', `${M.tipOn(P('tip', s)) ? M.CAB.a : 0} m/s²`]] },
  tCab: { text: "अलमारी, बिना फिसले या गिरे साथ ढोई जाती हुई।", facts: () => [["सिरे पर", `${g(M.A_TIP, 2)} m/s²`]] },
  tFeet: { text: "हर पाये पर फर्श का धक्का और घर्षण। केवल घर्षण का कुल मान तय है (ma), यह नहीं कि वह कैसे बँटता है।", facts: s => { const a = M.tipOn(P('tip', s)) ? M.CAB.a : 0, nr = M.CAB.m * M.G / 2 + M.CAB.m * a * M.CAB.h / (2 * M.CAB.w); return [["N पिछला", `${g(nr, 1)} N`], ["N अगला", `${g(M.CAB.m * M.G - nr, 1)} N`]]; } },
  tKin: { text: "G पर भार, और ma: बलों का परिणामी।", facts: () => [['W', `${g(M.CAB.m * M.G, 1)} N`], ['ma', `${M.F_CAB} N`]] },
  pRod: { text: `घर्षणरहित कीलक पर झूलती ${M.ROD.m} kg की, ${M.ROD.L} m की छड़।`, facts: s => { const th = pin(s); return [["क्षैतिज से नीचे θ", `${g(th * 180 / Math.PI, 1)}°`], ['ω', `${g(M.pinW(th), 2)} rad/s`], ['α', `${g(M.pinAl(th), 2)} rad/s²`]]; } },
  pPin: { text: "छड़ पर कीलक का धक्का: उसके लंबवत ¼mg cos θ, उसके अनुदिश 2.5mg sin θ।", facts: s => { const th = pin(s); return [['across', `${g(M.pinAt(th), 2)} N`], ['along', `${g(M.pinAn(th), 2)} N`]]; } },
  pBars: { text: "गतिज ऊर्जा ½I_Oω², G के निम्नतम बिंदु से स्थितिज ऊर्जा, और उनका योग।", facts: s => { const T = 0.5 * M.I_END * M.pinW(pin(s)) ** 2; return [['T', `${g(T, 2)} J`], ['V', `${g(M.T_BOT - T, 2)} J`]]; } },
  dDisk: { text: `बिना फिसले लोटती ${M.DK.m} kg की, ${M.DK.r} m त्रिज्या की चकती।`, facts: s => { const t = M.dkT(P('incline', s)); return [['v_G', `${g(M.A_DK * t, 2)} m/s`], ['ω', `${g(M.A_DK * t / M.DK.r, 2)} rad/s`]]; } },
  dForces: { text: "G पर भार, और G से गुज़रता अभिलंब बल, ढलान के लंबवत।", facts: () => [['W', `${g(M.DK.m * M.G, 1)} N`], ['N', `${g(M.N_DK, 2)} N`]] },
  dFric: { text: "संपर्क पर घर्षण, ढलान के ऊपर (तीन गुना लंबा खींचा गया)। केवल यही चकती को घुमाता है।", facts: () => [['F', `${g(M.F_DK, 2)} N`], ["आवश्यक μ ≥", `${g(M.MU_DK, 3)}`]] },
  dAcc: { text: "केंद्र का त्वरण, ढलान के नीचे।", facts: () => [['a_G', `${g(M.A_DK, 2)} m/s²`], ['α', `${g(M.AL_DK, 1)} rad/s²`]] },
  sRod: { text: `कीलक से लटकी ${M.ROD.m} kg की छड़।`, facts: () => [['I_O', `${g(M.I_END, 2)} kg·m²`]] },
  sBall: { text: `${M.HIT.v} m/s से चलती ${M.HIT.m} kg की गेंद। कीलक के परितः उसका कोणीय संवेग mvd है।`, facts: () => [['H_O', `${g(M.H_HIT, 2)} kg·m²/s`]] },
  sSwing: { text: "चोट के बाद छड़ और गेंद, और वे कितनी ऊँचाई तक झूलती हैं।", facts: () => [["ठीक बाद ω", `${g(M.W_HIT, 3)} rad/s`], ["तक झूलता है", `${g(M.PHI_HIT * 180 / Math.PI, 1)}°`]] },
  sPerc: { text: "आघात केंद्र, नीचे की ओर दो-तिहाई दूरी पर। यहाँ चोट से कीलक पर कोई भार नहीं पड़ता।", facts: () => [["कीलक के नीचे", `${M.X_PERC} m`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidforces.mjs
