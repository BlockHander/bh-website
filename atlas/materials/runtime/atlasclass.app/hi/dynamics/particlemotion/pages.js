// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "कण की शुद्धगतिकी", sub: "यह कहाँ है, कितनी तेज़, किस ओर",
    body: `
      <p class="lede">डायनामिक्स यांत्रिकी का वह भाग है जो त्वरित होते पिंडों के बारे में है। इसके दो भाग हैं: <b>शुद्धगतिकी</b>, गति की ज्यामिति (स्थिति, वेग, त्वरण, इस प्रश्न के बिना कि इन्हें क्या उत्पन्न करता है), और <b>बलगतिकी</b>, जो उस गति को उसे उत्पन्न करने वाले बलों से जोड़ती है। यह अध्याय एक <b>कण</b> की शुद्धगतिकी है: ऐसा पिंड जिसका आकार और घूर्णन पूछे गए प्रश्न के लिए मायने नहीं रखते।</p>
      <p>कण का स्थान उसका स्थिति सदिश <b>r</b>(<i>t</i>) है। उसका वेग यह है कि वह कितनी तेज़ी से बदलता है, और उसका त्वरण यह है कि वेग कितनी तेज़ी से बदलता है:</p>
      <div class="eq">${tex(String.raw`\mathbf v = \frac{d\mathbf r}{dt} \qquad \mathbf a = \frac{d\mathbf v}{dt} = \frac{d^2\mathbf r}{dt^2}`)}</div>
      <p>आकृति में कण एक अंडाकार पथ पर घूमता है। उसका वेग (नीला) हमेशा पथ के अनुदिश रहता है। उसका त्वरण (लाल) ऐसा नहीं होता: यहाँ वह पूरे चक्कर में अंडाकार के मध्य की ओर रहता है, इसलिए वह चक्कर के दो चौथाई भागों में कण की चाल बढ़ाता है और दो में घटाता है, साथ ही उसे मोड़ता भी है।</p>
      <p>अध्याय उस गति को उन निर्देशांकों में बताता है जो समस्या के अनुकूल हों: एक रेखा के अनुदिश, <i>x</i> और <i>y</i> में, पथ के अनुदिश और लंबवत, या घूमते केंद्र से बाहर की ओर। फिर वह कणों को डोरी से जोड़ता है और दो गतिशील प्रेक्षकों की तुलना करता है।</p>`,
    cam: cam('open', 16.5, { az: -8, el: 6 }), lit: 'oAcc', look: {}, scene: 'open',
    fig: "वेग पथ के अनुदिश, त्वरण नहीं",
  },
  {
    kicker: '1.1', title: "सरल रेखीय गति", sub: "रेखा पर स्थिति, वेग और त्वरण",
    body: `
      <p class="lede">सरल रेखा पर स्थिति एक संख्या <i>s</i> है, जो स्थिर मूलबिंदु O से मापी जाती है, और वेग तथा त्वरण भी। उनके चिह्न उनकी दिशाएँ बताते हैं।</p>
      <div class="eq">${tex(String.raw`v = \frac{ds}{dt} \qquad a = \frac{dv}{dt} \qquad a\,ds = v\,dv`)}</div>
      <p>तीसरा संबंध पहले दो में से <i>dt</i> को विलुप्त करने से आता है; जब <i>a</i> स्थिति के फलन के रूप में ज्ञात हो तब यही प्रयोग करें।</p>
      <p>यहाँ कण ${tex.inline(String.raw`0 \le t \le ${M.T1}`)} के लिए ${tex.inline(String.raw`s = t^3 - 9t^2 + 15t`)} (m में, <i>t</i> s में) के अनुसार चलता है। अवकलन करने पर,</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 18t + 15 = 3(t-1)(t-5) \qquad a = 6t - 18`)}</div>
      ${rows(["<i>t</i> (s)", '0', '1', '3', '5', '6'], [["<i>s</i> (m)", ...[0, 1, 3, 5, 6].map(t => g(M.s1(t)))], ["<i>v</i> (m/s)", ...[0, 1, 3, 5, 6].map(t => g(M.v1(t)))], ["<i>a</i> (m/s²)", ...[0, 1, 3, 5, 6].map(t => g(M.a1(t)))]])}
      <p>वेग <i>t</i> = ${M.STOPS1[0]} s और ${M.STOPS1[1]} s पर शून्य है: कण रुकता है और पीछे मुड़ता है। इसलिए 6 s में <b>विस्थापन</b>, ${tex.inline(String.raw`s(6) - s(0) = ${n(M.DISP1)}\text{ m}`)}, <b>तय की गई दूरी</b> नहीं है, जो हर चरण को बिना चिह्न के जोड़ती है:</p>
      <div class="eq">${tex(String.raw`|${n(M.s1(1))} - 0| + |${n(M.s1(5))} - ${n(M.s1(1))}| + |${n(M.s1(6))} - (${n(M.s1(5))})| = ${n(M.DIST1)}\text{ m}`)}</div>
      <p>वेग और त्वरण के चिह्न एक-से होना ज़रूरी नहीं। 1 &lt; <i>t</i> &lt; 3 s के लिए, <i>v</i> &lt; 0 और <i>a</i> &lt; 0: कण −<i>s</i> दिशा में चलता है और तेज़ होता है। 3 &lt; <i>t</i> &lt; 5 s के लिए, <i>a</i> &gt; 0 जबकि <i>v</i> &lt; 0, इसलिए वह धीमा होता है।</p>`,
    cam: cam('rect', 22, { az: -4, dy: 0.6 }), lit: 'rV', look: {}, scene: 'rect',
    fig: "एक कण के लिए s, v और a",
  },
  {
    kicker: '1.2', title: "नियत त्वरण", sub: "तीन समीकरण, एक रोधन दूरी",
    body: `
      <p class="lede">जब <i>a</i> एक अचर <i>a</i><sub>c</sub> हो, तो तीनों संबंध <i>t</i> = 0 पर <i>s</i> = <i>s</i>₀ और <i>v</i> = <i>v</i>₀ से बंद रूप में समाकलित हो जाते हैं:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = v_0 + a_c t \\ s = s_0 + v_0 t + \tfrac12 a_c t^2 \\ v^2 = v_0^2 + 2a_c(s - s_0) \end{gathered}`)}</div>
      <p>तीसरा ${tex.inline(String.raw`v\,dv = a_c\,ds`)} से आता है और उसमें समय की बिल्कुल ज़रूरत नहीं। ये केवल तभी लागू हैं जब <i>a</i> अचर हो: भूमि के निकट गुरुत्व, नियत ब्रेक। स्प्रिंग, अपकर्ष बल या रॉकेट के लिए ये गलत हैं।</p>
      <p>${M.BRAKE.v0} m/s पर चलती कार ${-M.BRAKE.a} m/s² के नियत मंदन से ब्रेक लगाती है। <i>v</i> = 0 रखने पर,</p>
      <div class="eq">${tex(String.raw`t = \frac{v_0}{|a_c|} = \frac{${M.BRAKE.v0}}{${-M.BRAKE.a}} = ${n(M.T_STOP)}\text{ s} \qquad s - s_0 = \frac{v_0^2}{2|a_c|} = \frac{${M.BRAKE.v0 ** 2}}{${-2 * M.BRAKE.a}} = ${n(M.S_STOP)}\text{ m}`)}</div>
      <p><i>v</i> बनाम <i>s</i> का आलेख बगल में लेटा परवलय है। कार अपनी आधी चाल केवल ${g(M.S_HALF, 1)} m के बाद खोती है, तीन-चौथाई रास्ते पर: गतिज ऊर्जा <i>v</i>² की तरह चलती है, इसलिए चाल के पहले आधे भाग में रोधन दूरी का तीन-चौथाई लग जाता है। चाल दुगनी करें तो रोधन दूरी चार गुना हो जाती है।</p>`,
    cam: cam('brake', 21.5, { az: 6 }), lit: 'bCurve', look: {}, scene: 'brake',
    fig: "ब्रेक लगाना: v बनाम s",
  },
  {
    kicker: '1.3', title: "आलेखों से गति", sub: "ढाल और क्षेत्रफल",
    body: `
      <p class="lede">जब गति चरणों में बदलती है (तेज़ होना, एक-सी चाल से चलना, ब्रेक लगाना), तो कोई एक सूत्र उसे नहीं बताता। आलेख बताते हैं। दो तथ्य उन्हें पढ़ते हैं:</p>
      <ul>
        <li><i>s</i>–<i>t</i> आलेख की <b>ढाल</b> <i>v</i> है, और <i>v</i>–<i>t</i> आलेख की ढाल <i>a</i> है;</li>
        <li><i>a</i>–<i>t</i> आलेख के नीचे का <b>क्षेत्रफल</b> <i>v</i> में परिवर्तन है, और <i>v</i>–<i>t</i> आलेख के नीचे का क्षेत्रफल <i>s</i> में परिवर्तन है।</li>
      </ul>
      <p>यहाँ रेलगाड़ी 10 s में 20 m/s तक पहुँचती है, उसे 20 s तक बनाए रखती है, फिर 5 s में रुक जाती है। उसके त्वरण तीन ढालें हैं, 2, 0 और −4 m/s²। उसकी दूरी <i>v</i> के नीचे का क्षेत्रफल है, एक त्रिभुज, एक आयत और एक त्रिभुज:</p>
      <div class="eq">${tex(String.raw`\Delta s = \tfrac12(10)(20) + (20)(20) + \tfrac12(5)(20) = 100 + 400 + 50 = ${n(M.S_ER)}\text{ m}`)}</div>
      <p>नीचे, क्षेत्रफल को वैसे ही खींचा गया है जैसे वह <i>s</i>(<i>t</i>) में बनता जाता है। जहाँ <i>v</i> बढ़ता है, <i>s</i> ऊपर की ओर मुड़ता है (परवलय); जहाँ <i>v</i> अचर है, <i>s</i> सरल रेखा है; ब्रेक लगने पर वह झुककर ${g(M.S_ER)} m पर समतल हो जाता है, जहाँ ढाल, यानी चाल, शून्य हो जाती है।</p>
      <p>वही पठन दूसरी तरह भी काम करता है। <i>a</i>–<i>s</i> आलेख ${tex.inline(String.raw`\tfrac12(v_2^2 - v_1^2) = \int a\,ds`)} के माध्यम से <i>v</i> देता है: उसके नीचे का क्षेत्रफल <i>v</i>² में परिवर्तन का आधा है।</p>`,
    cam: cam('erratic', 20, { az: 0, dy: 0 }), lit: 'eArea', look: {}, scene: 'erratic',
    fig: "v के नीचे का क्षेत्रफल s है",
  },
  {
    kicker: '1.4', title: "वक्ररेखीय गति: x और y", sub: "एक साथ दो सरल रेखीय समस्याएँ",
    body: `
      <p class="lede">समतल में, ${tex.inline(String.raw`\mathbf r = x\,\mathbf i + y\,\mathbf j`)}, और चूँकि <b>i</b> और <b>j</b> कभी नहीं बदलते, हर घटक का अलग-अलग अवकलन होता है: ${tex.inline(String.raw`v_x = \dot x,\ a_x = \ddot x`)} और <i>y</i> के लिए भी वही। एक वक्र गति दो सरल रेखीय गतियाँ बन जाती है जो एक ही घड़ी साझा करती हैं।</p>
      <p>प्रक्षेप्य इसका उत्कृष्ट उदाहरण है। वायु को अनदेखा करने पर, ${tex.inline(String.raw`a_x = 0`)} और ${tex.inline(String.raw`a_y = -g`)}। एक गेंद समतल भूमि से क्षैतिज के ऊपर ${M.PROJ.deg}° पर ${M.PROJ.v0} m/s से निकलती है:</p>
      <div class="eq">${tex(String.raw`v_{x} = ${M.PROJ.v0}\cos ${M.PROJ.deg}^\circ = ${n(M.VX0, 2)}\text{ m/s} \qquad v_{y0} = ${M.PROJ.v0}\sin ${M.PROJ.deg}^\circ = ${n(M.VY0, 2)}\text{ m/s}`)}</div>
      <p>ऊर्ध्वाधर दिशा में यह नियत त्वरण की समस्या है। वह तब तक हवा में रहती है जब तक <i>y</i> फिर से 0 न हो जाए, ${tex.inline(String.raw`t = 2v_{y0}/g = ${n(M.T_FLIGHT, 3)}\text{ s}`)}, और ${tex.inline(String.raw`h = v_{y0}^2/2g = ${n(M.H_MAX, 2)}\text{ m}`)} तक ऊपर उठती है। क्षैतिज दिशा में वेग नियत है, इसलिए वह</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${n(M.VX0, 2)}(${n(M.T_FLIGHT, 3)}) = ${n(M.RANGE, 1)}\text{ m}`)}</div>
      <p>की दूरी पर गिरती है। <i>t</i> को विलुप्त करने पर पथ मिलता है, ${tex.inline(String.raw`y = x\tan\theta_0 - \dfrac{g x^2}{2 v_0^2\cos^2\theta_0}`)}: एक परवलय। शीर्ष पर <i>v<sub>y</sub></i> = 0 है पर चाल नहीं: वह <i>v<sub>x</sub></i> है, ${g(M.VX0, 2)} m/s, और त्वरण अब भी <i>g</i> सीधा नीचे की ओर है।</p>`,
    cam: cam('proj', 21, { az: 5 }), lit: 'pVel', look: {}, scene: 'proj',
    fig: "x और y में प्रक्षेप्य",
  },
  {
    kicker: '1.5', title: "अभिलंब और स्पर्शीय घटक", sub: "पथ के अनुदिश और उसके केंद्र की ओर",
    body: `
      <p class="lede">जब पथ ज्ञात हो (सड़क, ट्रैक), तो उसी के अनुदिश मापना अक्सर सबसे सरल होता है। मान लें <b>u</b><sub>t</sub> कण के चलने की दिशा में और <b>u</b><sub>n</sub> वक्रता केंद्र की ओर है। तब</p>
      <div class="eq">${tex(String.raw`\mathbf v = v\,\mathbf u_t \qquad \mathbf a = \dot v\,\mathbf u_t + \frac{v^2}{\rho}\,\mathbf u_n`)}</div>
      <p>जहाँ ρ उस बिंदु पर पथ की <b>वक्रता त्रिज्या</b> है। दोनों भाग अलग-अलग काम करते हैं: <i>a<sub>t</sub></i> = <i>dv</i>/<i>dt</i> चाल बदलता है, <i>a<sub>n</sub></i> = <i>v</i>²/ρ दिशा बदलता है। सीधी सड़क पर ρ अनंत है और <i>a<sub>n</sub></i> = 0; नियत चाल पर <i>a<sub>t</sub></i> = 0, पर मुड़ता हुआ कण फिर भी त्वरित होता है।</p>
      <p>${M.NT.rho} m त्रिज्या के मोड़ पर एक कार ${M.NT.v} m/s से चल रही है और ${M.NT.at} m/s² से चाल बढ़ा रही है:</p>
      <div class="eq">${tex(String.raw`a_n = \frac{v^2}{\rho} = \frac{${M.NT.v}^2}{${M.NT.rho}} = ${n(M.AN)}\text{ m/s}^2 \qquad a = \sqrt{${M.NT.at}^2 + ${n(M.AN)}^2} = ${n(M.A_NT, 2)}\text{ m/s}^2`)}</div>
      <p><i>y</i>(<i>x</i>) के रूप में दिए गए पथ के लिए, वक्रता त्रिज्या है</p>
      <div class="eq">${tex(String.raw`\rho = \frac{\left[1 + (dy/dx)^2\right]^{3/2}}{\left|d^2y/dx^2\right|}`)}</div>
      <p>आकृति में कार हर चक्कर के आधे भाग में तेज़ होती है और बाकी आधे में धीमी। देखें कि <i>a<sub>t</sub></i> दिशा बदलता है जबकि <i>a<sub>n</sub></i> हमेशा भीतर की ओर रहता है, और जहाँ कार सबसे तेज़ है वहाँ सबसे बड़ा होता है।</p>`,
    cam: cam('nt', 16.5, { az: -6 }), lit: 'nA', look: {}, scene: 'nt',
    fig: "aₜ चाल बदलता है; aₙ दिशा",
  },
  {
    kicker: '1.6', title: "ध्रुवीय निर्देशांक", sub: "केंद्र से बाहर की ओर, और उसके चारों ओर",
    body: `
      <p class="lede">जब कण की स्थिति किसी बिंदु से उसकी दूरी <i>r</i> और एक कोण θ से दी जाए (रडार, घूमती भुजा, ग्रह), तो बाहर की ओर <b>u</b><sub>r</sub> और उसके समकोण पर θ बढ़ने की दिशा में <b>u</b><sub>θ</sub> लें। दोनों θ के साथ घूमते हैं, और यह घूमना पद जोड़ता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v = \dot r\,\mathbf u_r + r\dot\theta\,\mathbf u_\theta \\ \mathbf a = (\ddot r - r\dot\theta^2)\,\mathbf u_r + (r\ddot\theta + 2\dot r\dot\theta)\,\mathbf u_\theta \end{gathered}`)}</div>
      <p>${tex.inline(String.raw`-r\dot\theta^2`)} अभिकेंद्र भाग है, जो भीतर की ओर रहता है। ${tex.inline(String.raw`2\dot r\dot\theta`)} <b>कोरिओलिस</b> भाग है: घूमती भुजा पर बाहर की ओर फिसलते कॉलर को बगल की ओर धकेलना पड़ता है, क्योंकि दूर जाने पर भुजा अधिक तेज़ चलती है।</p>
      <p>एक क्षण पर कॉलर <i>r</i> = ${M.PO.r} m पर है, ${M.PO.rd} m/s से बाहर फिसल रहा है और ${M.PO.rdd} m/s² से तेज़ हो रहा है, जबकि भुजा ${M.PO.thd} rad/s की नियत चाल से घूम रही है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_r = ${n(M.VR)},\ v_\theta = (${M.PO.r})(${M.PO.thd}) = ${n(M.VTH)} \text{ m/s} \\ a_r = ${M.PO.rdd} - (${M.PO.r})(${M.PO.thd})^2 = ${n(M.AR)}\text{ m/s}^2 \\ a_\theta = 0 + 2(${M.PO.rd})(${M.PO.thd}) = ${n(M.ATH)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>तो कॉलर ${g(M.V_PO, 2)} m/s से चलता है और ${g(M.A_PO, 2)} m/s² से त्वरित होता है, अधिकांशतः भीतर की ओर, भले ही वह भुजा के अनुदिश बाहर की ओर तेज़ हो रहा है।</p>`,
    cam: cam('polar', 15.5, { az: 5 }), lit: 'cAcc', look: {}, scene: 'polar',
    fig: "घूमती भुजा पर कॉलर",
  },
  {
    kicker: '1.7', title: "आश्रित गति", sub: "एक डोरी, दो गुटके",
    body: `
      <p class="lede">अविस्तारी डोरी से जुड़े कण स्वतंत्र रूप से नहीं चल सकते: डोरी की लंबाई तय करती है कि उनकी स्थितियाँ कैसे संबंधित हैं। हर स्थिति को किसी स्थिर आधार से मापें, डोरी के खंड जोड़ें, और कुल को एक अचर के बराबर रखें।</p>
      <p>यहाँ डोरी छत से बँधी है, नीचे आकर गुटका B ढोने वाली घिरनी के चारों ओर जाती है, एक स्थिर घिरनी के ऊपर से गुज़रती है और गुटका A तक नीचे आती है। <i>s<sub>A</sub></i> और <i>s<sub>B</sub></i> को छत से नीचे की ओर मापने पर, B से दो लड़ें और A से एक लटकती है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} 2s_B + s_A = L \\ 2v_B + v_A = 0 \qquad 2a_B + a_A = 0 \end{gathered}`)}</div>
      <p>घिरनियों पर लिपटी डोरी की लंबाइयाँ अचर हैं, इसलिए अवकलन करने पर वे हट जाती हैं। यदि A को ${M.PU.vA} m/s से नीचे खींचा जाए, ${tex.inline(String.raw`v_B = -v_A/2 = ${n(M.VB)}\text{ m/s}`)}: B ${g(-M.VB)} m/s से ऊपर उठता है। वह आधी दूरी चलता है क्योंकि उसके हर मीटर ऊपर उठने में दोनों लड़ों से डोरी खिंचती है।</p>
      <p>यह विधि किसी भी व्यवस्था के लिए काम करती है: हर डोरी के लिए एक समीकरण, जितनी डोरियाँ चाहिए उतनी। <i>n</i> लड़ों वाली घिरनी से लटका गुटका मुक्त सिरे की 1/<i>n</i> गुना चाल से चलता है, इसीलिए उत्तोलक यंत्र दूरी देकर बल पाता है।</p>`,
    cam: cam('pulley', 15, { az: -5 }), lit: 'dCord', look: {}, scene: 'pulley',
    fig: "2s_B + s_A = L",
  },
  {
    kicker: '1.8', title: "आपेक्षिक गति", sub: "गतिमान प्रेक्षक क्या देखता है",
    body: `
      <p class="lede">A से देखने पर B की स्थिति ${tex.inline(String.raw`\mathbf r_{B/A} = \mathbf r_B - \mathbf r_A`)} है। बिना घूमे चलने वाले प्रेक्षकों के लिए अवकलन करने पर,</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_B = \mathbf v_A + \mathbf v_{B/A} \\ \mathbf a_B = \mathbf a_A + \mathbf a_{B/A} \end{gathered}`)}</div>
      <p>कार A पूर्व की ओर ${M.REL.vA[0]} m/s से और कार B उत्तर की ओर ${M.REL.vB[1]} m/s से चलती है। A के यात्री को B का वेग दिखता है</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf v_{B/A} = \mathbf v_B - \mathbf v_A = \langle ${M.VBA[0]}, ${M.VBA[1]} \rangle\text{ m/s} \\ |\mathbf v_{B/A}| = \sqrt{${-M.VBA[0]}^2 + ${M.VBA[1]}^2} = ${n(M.VBA_MAG)}\text{ m/s} \end{gathered}`)}</div>
      <p>जो पश्चिम से ${tex.inline(String.raw`\tan^{-1}(${M.VBA[1]}/${-M.VBA[0]}) = ${n(M.VBA_DEG, 1)}^\circ`)} उत्तर की ओर निर्दिष्ट है। यात्री को B पीछे और बगल की ओर ${g(M.VBA_MAG)} m/s से सरकती दिखती है, जबकि कोई भी कार इतनी तेज़ नहीं चलती।</p>
      <p>दाईं ओर का सदिश त्रिभुज खींचा हुआ समीकरण है: <b>v</b><sub>A</sub> का शीर्ष <b>v</b><sub>B/A</sub> की पूँछ से जुड़कर <b>v</b><sub>B</sub> देता है। चलती कार की खिड़की पर बारिश, हवा में उड़ता विमान और धारा पार करती नाव, ये सब वही त्रिभुज हैं। जब प्रेक्षक भी <i>घूमता</i> हो (घूमता मंच), तो अतिरिक्त पद आते हैं; अध्याय 5 दृढ़ पिंडों के लिए उन्हें देखता है।</p>`,
    cam: cam('rel', 22, { az: 4, dx: 0.9 }), lit: 'lTri', look: {}, scene: 'rel',
    fig: "v_B = v_A + v_B/A",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  oPath: { text: "एक अंडाकार, x = 4 cos θ, y = 2.2 sin θ, जिसमें θ नियत दर से बढ़ता है।", facts: () => [['half-widths', `${M.OPEN.a} and ${M.OPEN.b}`]] },
  oParticle: { text: "कण। इसका स्थिति सदिश केंद्र से उस तक जाता है।", facts: s => { const [x, y] = M.opos(2 * Math.PI * P('open', s)); return [['x', g(x, 2)], ['y', g(y, 2)]]; } },
  oVel: { text: "वेग हर बिंदु पर पथ की स्पर्श रेखा के अनुदिश है: कण वहीं जाता है जिधर वह बढ़ रहा है।", facts: s => { const v = M.ovel(2 * Math.PI * P('open', s)); return [["चाल (प्रति इकाई θ̇)", g(Math.hypot(...v), 2)]]; } },
  oAcc: { text: "त्वरण केंद्र की ओर है। वेग के अनुदिश उसका भाग चाल बदलता है; उसके लंबवत भाग कण को मोड़ता है।", facts: s => { const th = 2 * Math.PI * P('open', s), v = M.ovel(th), a = M.oacc(th), along = (v[0] * a[0] + v[1] * a[1]) / Math.hypot(...v); return [["पथ के अनुदिश", g(along, 2)], [along > 1e-3 ? "तेज़ हो रही है" : along < -1e-3 ? "मंद हो रही है" : 'steady', '']]; } },
  rParticle: { text: "अपनी रेखा पर कण। नीला तीर उसका वेग है; वह t = 1 s और 5 s पर उलट जाता है।", facts: s => { const t = M.t1(P('rect', s)); return [['t', `${g(t, 2)} s`], ['s', `${g(M.s1(t), 2)} m`], ['v', `${g(M.v1(t), 2)} m/s`]]; } },
  rS: { text: "s(t) = t³ − 9t² + 15t। इसका उच्चतम बिंदु t = 1 s पर है, निम्नतम t = 5 s पर।", facts: () => [['s(1)', `${g(M.s1(1))} m`], ['s(5)', `${g(M.s1(5))} m`], ['s(6)', `${g(M.s1(6))} m`]] },
  rV: { text: "v(t) = 3t² − 18t + 15, s की ढाल। इसके शून्य वहाँ हैं जहाँ कण मुड़ता है।", facts: s => { const t = M.t1(P('rect', s)); return [['v', `${g(M.v1(t), 2)} m/s`], ["दूरी, 0 से 6 s", `${M.DIST1} m`]]; } },
  rA: { text: "a(t) = 6t − 18, v की ढाल। t = 3 s से पहले ऋणात्मक, बाद में धनात्मक।", facts: s => { const t = M.t1(P('rect', s)); return [['a', `${g(M.a1(t), 2)} m/s²`]]; } },
  bCar: { text: `${M.BRAKE.v0} m/s से ${-M.BRAKE.a} m/s² के नियत मंदन से ब्रेक लगाती कार।`, facts: s => { const t = M.tb(P('brake', s)); return [['t', `${g(Math.min(t, M.T_STOP), 2)} s`], ['v', `${g(M.bv(t), 2)} m/s`], ['s', `${g(M.bs(t), 1)} m`]]; } },
  bCurve: { text: "दूरी के विरुद्ध चाल: v = √(v₀² + 2as)। अंत में तीखा: आखिरी मीटरों में सबसे अधिक चाल घटती है।", facts: () => [["s = 31.25 m पर v", `${g(M.vOfS(M.S_STOP / 2), 2)} m/s`], ["v आधा होता है", `${g(M.S_HALF, 2)} m`]] },
  bStop: { text: "कार जहाँ रुकती है: v₀²/(2|a|)।", facts: () => [['distance', `${M.S_STOP} m`], ['time', `${M.T_STOP} s`]] },
  eV: { text: "तीन सरल खंडों में वेग। हर ढाल एक त्वरण है।", facts: () => [["0–10 s", "2 m/s²"], ["10–30 s", '0'], ["30–35 s", "−4 m/s²"]] },
  eArea: { text: "0 से t तक v के नीचे का क्षेत्रफल बताता है कि रेलगाड़ी कितनी दूर गई है।", facts: s => { const t = M.te(P('erratic', s)); return [['t', `${g(t, 1)} s`], ['area', `${g(M.se(t), 1)} m`]]; } },
  eS: { text: "क्षेत्रफल से बना s(t)। हर क्षण पर इसकी ढाल v है।", facts: () => [['total', `${M.S_ER} m`]] },
  pPath: { text: "वायु प्रतिरोध के बिना गेंद जिस परवलय पर चलती है।", facts: () => [["उड़ान काल", `${g(M.T_FLIGHT, 3)} s`], ['range', `${g(M.RANGE, 2)} m`], ['top', `${g(M.H_MAX, 3)} m`]] },
  pBall: { text: `समतल भूमि से ${M.PROJ.v0} m/s और ${M.PROJ.deg}° पर चली गेंद।`, facts: s => { const t = M.tp(P('proj', s)); return [['t', `${g(t, 2)} s`], ['x', `${g(M.px(t), 2)} m`], ['y', `${g(M.py(t), 2)} m`]]; } },
  pVel: { text: "वेग और उसके घटक। vₓ वही रहता है; v_y शीर्ष पर घटकर शून्य हो जाता है और उसके बाद नीचे की ओर बढ़ता है।", facts: s => { const t = M.tp(P('proj', s)); return [['vₓ', `${g(M.VX0, 2)} m/s`], ['v_y', `${g(M.pvy(t), 2)} m/s`]]; } },
  pAcc: { text: "गुरुत्व: एकमात्र त्वरण, उड़ान के हर बिंदु पर समान।", facts: () => [['g', `${M.G} m/s²`]] },
  nPath: { text: "वृत्ताकार सड़क: इसकी वक्रता त्रिज्या हर जगह समान है।", facts: () => [['ρ', `${M.NT_R} m`]] },
  nCar: { text: `कार, औसतन हर ${M.NT_LAP} s में एक चक्कर लगाती हुई, चक्कर के एक ओर दूसरी ओर से अधिक तेज़।`, facts: s => { const u = P('nt', s); return [['speed', `${g(M.ntV(u), 2)} m/s`]]; } },
  nVel: { text: "uₜ के अनुदिश वेग, यात्रा की दिशा।", facts: s => [['v', `${g(M.ntV(P('nt', s)), 2)} m/s`]] },
  nAt: { text: "aₜ = dv/dt, पथ के अनुदिश: कार के तेज़ होने पर आगे की ओर, धीमी होने पर पीछे की ओर।", facts: s => [['aₜ', `${g(M.ntAt(P('nt', s)), 2)} m/s²`]] },
  nAn: { text: "aₙ = v²/ρ, केंद्र की ओर। यह वक्र पर कभी शून्य नहीं होता, नियत चाल पर भी नहीं।", facts: s => [['aₙ', `${g(M.ntAn(P('nt', s)), 2)} m/s²`]] },
  nA: { text: "कुल त्वरण: दोनों भागों का योग। यह वक्र के भीतर की ओर, त्रिज्या के आगे या पीछे, रहता है।", facts: s => { const u = P('nt', s); return [['a', `${g(Math.hypot(M.ntAt(u), M.ntAn(u)), 2)} m/s²`]]; } },
  cArm: { text: `भुजा O के परितः नियत दर से घूमती है, हर ${M.PO_RUN} s में एक बार।`, facts: s => [['θ̇', `${g(M.poRates(P('polar', s)).thd, 3)} rad/s`]] },
  cCollar: { text: "घूमते समय कॉलर भुजा के अनुदिश भीतर-बाहर फिसलता है।", facts: s => { const q = M.poRates(P('polar', s)); return [['r', `${g(q.r, 2)} m`], ['ṙ', `${g(q.rd, 2)} m/s`]]; } },
  cVel: { text: "त्रिज्य भाग ṙ (भुजा के अनुदिश) और अनुप्रस्थ भाग rθ̇ (उसके लंबवत)।", facts: s => { const q = M.poRates(P('polar', s)); return [['v_r', `${g(q.vr, 2)} m/s`], ['v_θ', `${g(q.vth, 2)} m/s`]]; } },
  cAcc: { text: "a_r = r̈ − rθ̇² और a_θ = rθ̈ + 2ṙθ̇। 2ṙθ̇ पद कोरिओलिस त्वरण है।", facts: s => { const q = M.poRates(P('polar', s)); return [['a_r', `${g(q.ar, 2)} m/s²`], ['a_θ', `${g(q.ath, 2)} m/s²`]]; } },
  dFixed: { text: "स्थिर घिरनी डोरी को केवल कोने पर मोड़ती है।", facts: () => [] },
  dCord: { text: "डोरी। इसकी लंबाई स्थिर है, इसलिए A और B की स्थितियाँ बँधी हैं: 2s_B + s_A = L।", facts: () => [['v_B', "−v_A / 2"]] },
  dB: { text: "गुटका B दो लड़ों पर लटका है। वह A की आधी चाल से, विपरीत दिशा में चलता है।", facts: () => [["जब v_A = 2 m/s नीचे की ओर", `B ${g(-M.VB)} m/s से ऊपर उठता है`]] },
  dA: { text: "डोरी के मुक्त सिरे पर गुटका A।", facts: s => [["A खिसका", `${g(M.puA(P('pulley', s)), 2)} m नीचे`], ["B खिसका", `${g(-M.puB(P('pulley', s)), 2)} m नीचे`]] },
  lRoads: { text: "समकोण पर दो सड़कें। दोनों कारें एक ही क्षण चौराहे से गुज़रती हैं।", facts: () => [] },
  lA: { text: "कार A, पूर्व की ओर चलती हुई।", facts: () => [['v_A', `${M.REL.vA[0]} m/s पूर्व की ओर`]] },
  lB: { text: "कार B, उत्तर की ओर चलती हुई।", facts: () => [['v_B', `${M.REL.vB[1]} m/s उत्तर की ओर`]] },
  lTri: { text: "समीकरण v_B = v_A + v_B/A, शीर्ष से पूँछ जोड़कर खींचा गया।", facts: () => [['v_B/A', `⟨${g(M.VBA[0])}, ${g(M.VBA[1])}⟩ m/s`]] },
  lSeen: { text: "A के यात्री को दिखता B का वेग: पीछे (पश्चिम) और उत्तर की ओर।", facts: () => [['speed', `${M.VBA_MAG} m/s`], ['direction', `पश्चिम से ${g(M.VBA_DEG, 1)}° उत्तर की ओर`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particlemotion.mjs
